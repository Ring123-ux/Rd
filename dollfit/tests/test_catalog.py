import os

from fastapi.testclient import TestClient

from test_cloud import account, client, cloud, picture, profile, send


def admin(client):
    result = send(client, 'auth/login', {
        'username': os.environ['ADMIN_USERNAME'], 'password': os.environ['ADMIN_PASSWORD'],
    })
    assert result.status_code == 200


def grant(client, username, active=True):
    assert send(client, 'catalog/merchant-access', {'username': username, 'active': active}).status_code == 200


def listing(client, **filters):
    return client.get('/api/catalog/products', params=filters)


def save(client, **fields):
    result = send(client, 'catalog/save', fields, 'catalog-create-key')
    assert result.status_code == 200, result.text
    return result.json()


def status(client, item, value):
    result = send(client, 'catalog/status', {'id': item['id'], 'revision': item['revision'], 'status': value})
    assert result.status_code == 200, result.text
    return result.json()


def variant(label, price, count, model='小圆体', version=''):
    return {'label': label, 'price_fen': price, 'stock': count, 'fits': [
        {'family': '棉花娃娃', 'brand': '小店', 'model': model, 'version': version},
    ]}


def edit_fields(item):
    return {**item, 'images': [{'id': image['id']} for image in item['images']]}


def test_draft_and_images_are_private_and_unlisting_revokes_public_access(client):
    admin(client)
    with TestClient(cloud.app) as seller, TestClient(cloud.app) as other, TestClient(cloud.app) as guest:
        owner, stranger = account(seller), account(other)
        assert send(seller, 'catalog/merchant-access', {'username': owner['name'], 'active': True}).status_code == 403
        assert send(seller, 'catalog/save', {'title': '草稿'}).status_code == 403
        grant(client, owner['name'])
        grant(client, stranger['name'])
        data = dict(title='粉色试衣裙', size_guide='请核对裙长', variants=[variant('粉色', 9900, 2)],
                    images=[{'data': picture()}])
        draft = save(seller, **data)
        assert save(seller, **data)['id'] == draft['id']
        assert len(seller.get('/api/catalog/own').json()['products']) == 1
        assert listing(guest).json()['products'] == []
        product = '/api/catalog/product/' + draft['id']
        image = draft['images'][0]['url']
        assert seller.get(image).status_code == 200
        assert seller.get('/api/catalog/own/' + draft['id']).status_code == 200
        for visitor in (other, guest):
            assert visitor.get(image).status_code == 404
            assert visitor.get(product).status_code == 404
        assert other.get('/api/catalog/own/' + draft['id']).status_code == 404
        assert send(other, 'catalog/save', edit_fields(draft)).status_code == 404
        assert send(other, 'catalog/save', data | {'images': [{'id': draft['images'][0]['id']}]}).status_code == 400

        item = status(seller, draft, 'listed')
        assert guest.get(product).status_code == 200
        assert guest.get(image).headers['cache-control'] == 'no-store'
        assert listing(guest).json()['products'][0]['id'] == item['id']
        status(seller, item, 'unlisted')
        assert listing(guest).json()['products'] == []
        assert guest.get(product).status_code == guest.get(image).status_code == 404
        assert seller.get(image).status_code == 200


def test_variants_filters_and_inventory_update_share_the_same_specification(client):
    admin(client)
    with TestClient(cloud.app) as seller, TestClient(cloud.app) as guest:
        grant(client, account(seller)['name'])
        draft = save(seller, title='花边裙', size_guide='腰围约 12 cm',
                     variants=[variant('粉色 · 小圆体', 8990, 0), variant('杏色 · 长腿体', 12000, 5, '长腿体')],
                     images=[{'data': picture()}])
        assert send(seller, 'catalog/status', {'id': draft['id'], 'status': 'listed', 'revision': draft['revision']}).status_code == 200
        item = seller.get('/api/catalog/own/' + draft['id']).json()
        assert listing(guest, body='小圆体', in_stock='1').json()['products'] == []
        assert listing(guest, body='小圆体', min_price=10000).json()['products'] == []
        sold_out = listing(guest, body='小圆体').json()['products'][0]
        assert sold_out['min_price_fen'] == 8990 and not sold_out['available']
        in_stock = listing(guest, min_price=10000, in_stock='1').json()['products'][0]
        assert in_stock['variant_id'] == item['variants'][1]['id'] and in_stock['min_price_fen'] == 12000
        updated = edit_fields(item)
        updated['variants'][0]['stock'] = 3
        from_store = send(seller, 'catalog/save', updated)
        assert from_store.status_code == 200
        assert send(seller, 'catalog/save', updated).status_code == 409
        assert listing(guest, body='小圆体', in_stock='1').json()['products'][0]['available']
        changed = edit_fields(from_store.json())
        changed['variants'][0]['price_fen'] = 1.5
        assert send(seller, 'catalog/save', changed).status_code == 400
        changed['variants'][0]['price_fen'] = 8990
        changed['variants'][0]['stock'] = -1
        assert send(seller, 'catalog/save', changed).status_code == 400
        assert guest.get('/api/catalog/product/' + item['id']).json()['variants'][0]['stock'] == 3
        grant(client, seller.get('/api/bootstrap').json()['user']['name'], False)
        assert guest.get('/api/catalog/product/' + item['id']).status_code == 404
        grant(client, seller.get('/api/bootstrap').json()['user']['name'])
        assert seller.get('/api/catalog/own/' + item['id']).json()['status'] == 'unlisted'


def test_personal_matching_uses_owned_model_not_height_and_exposes_no_measurements(client):
    admin(client)
    with TestClient(cloud.app) as seller, TestClient(cloud.app) as buyer, TestClient(cloud.app) as guest:
        grant(client, account(seller)['name'])
        account(buyer)
        item = save(seller, title='小圆体娃衣', size_guide='对照尺码',
                    variants=[variant('一代', 8800, 2, version='一代'), variant('二代', 9500, 4, version='二代')],
                    images=[{'data': picture()}])
        item = status(seller, item, 'listed')
        doll = profile(buyer)
        assert listing(guest, profile=doll['id']).status_code == 401
        assert listing(seller, profile=doll['id']).status_code == 404
        assert listing(buyer, profile=doll['id']).json()['match_mode'] == 'unknown'
        card = {'profile_id': doll['id'], 'name': '试用娃娃', 'brand': '小店', 'model': '小圆体', 'visible': False}
        assert send(buyer, 'social/studio/doll-save', card).status_code == 200
        possible = listing(buyer, profile=doll['id']).json()['products'][0]
        assert possible['fit'] == 'check'
        assert send(buyer, 'social/studio/doll-save', card | {'body_version': '二代'}).status_code == 200
        matched = listing(buyer, profile=doll['id']).json()['products'][0]
        assert matched['variant_id'] == item['variants'][1]['id'] and matched['fit'] == 'match'
        assert 'profiles' not in matched and doll['id'] not in str(matched)
        assert listing(buyer, profile=doll['id'], max_price=9000).json()['products'] == []
