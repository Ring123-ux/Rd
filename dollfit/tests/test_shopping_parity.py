from fastapi.testclient import TestClient

from test_catalog import admin, edit_fields, grant, save, status, variant
from test_cloud import account, client, cloud, picture, send


def listing(seller, title):
    product = save(seller, title=title, description='', size_guide='请核对尺寸',
                   images=[{'data': picture()}], variants=[variant('20cm', 1590, 2)])
    return status(seller, product, 'listed')


def test_shopping_is_scoped_by_buyer_and_seller_and_cart_is_idempotent(client):
    admin(client)
    with (TestClient(cloud.app) as seller, TestClient(cloud.app) as second_seller,
          TestClient(cloud.app) as buyer, TestClient(cloud.app) as second_buyer,
          TestClient(cloud.app) as other_device):
        seller_user, second_seller_user = account(seller), account(second_seller)
        buyer_user, _ = account(buyer), account(second_buyer)
        assert send(other_device, 'auth/login', {'username': buyer_user['name'], 'password': 'test-password-long'}).status_code == 200
        grant(client, seller_user['name'])
        grant(client, second_seller_user['name'])
        product = listing(seller, '花边裙')
        other_product = listing(second_seller, '圆领衫')
        spec = product['variants'][0]
        pair = {'product': product['id'], 'variant': spec['id']}
        for _ in range(2):
            added = send(buyer, 'catalog/cart-add', pair, 'same-cart-attempt')
            assert added.status_code == 200, added.text
            assert added.json()['rows'][0]['quantity'] == 1
        assert other_device.get('/api/catalog/cart').json()['rows'][0]['quantity'] == 1
        assert second_buyer.get('/api/catalog/cart').json() == {'rows': []}
        assert send(other_device, 'catalog/cart-set', {**pair, 'quantity': 4}).status_code == 400
        assert send(other_device, 'catalog/cart-set', {**pair, 'quantity': 2}).status_code == 200
        assert buyer.get('/api/catalog/cart').json()['rows'][0]['quantity'] == 2

        thread = send(buyer, 'catalog/shopping-open', {'product': product['id']})
        assert thread.status_code == 200, thread.text
        thread = thread.json()
        assert send(other_device, 'catalog/shopping-open', {'product': product['id']}).json() == thread
        record = thread['id']
        wrong_card = {'product': other_product['id'], 'variant': other_product['variants'][0]['id']}
        assert send(buyer, 'catalog/shopping-send', {'id': record, **wrong_card}).status_code == 403
        for _ in range(2):
            sent = send(buyer, 'catalog/shopping-send', {'id': record, 'text': '有现货吗', **pair}, 'same-message-attempt')
            assert sent.status_code == 200, sent.text
        url = '/api/catalog/shopping-thread/' + record
        assert second_seller.get(url).status_code == 404
        assert second_buyer.get(url).status_code == 404
        assert send(second_seller, 'catalog/shopping-send', {'id': record, 'text': 'no'}).status_code == 404
        assert send(second_buyer, 'catalog/shopping-read', {'id': record, 'through': sent.json()['id']}).status_code == 404
        assert seller.get('/api/catalog/shopping-inbox').json()['unread'] == 1
        assert len(seller.get(url).json()['rows']) == 1
        assert send(seller, 'catalog/shopping-read', {'id': record, 'through': sent.json()['id']}).status_code == 200
        assert seller.get('/api/catalog/shopping-inbox').json()['unread'] == 0
        assert send(seller, 'catalog/shopping-send', {'id': record, 'text': '还有库存'}).status_code == 200
        assert other_device.get('/api/catalog/shopping-inbox').json()['unread'] == 1
        assert other_device.get(url).json()['rows'][-1]['text'] == '还有库存'
        assert not buyer.get('/api/social/conversations').json()['conversations']

        fields = edit_fields(product)
        fields['variants'][0].update(stock=1, price_fen=1790)
        product = save(seller, **fields)
        line = buyer.get('/api/catalog/cart').json()['rows'][0]
        assert line['status'] == 'short' and line['price_changed'] and line['price_fen'] == 1790
        status(seller, product, 'unlisted')
        assert buyer.get('/api/catalog/cart').json()['rows'][0]['status'] == 'unavailable'
        assert buyer.get(url).json()['rows'][0]['card']['unavailable']
        assert send(buyer, 'catalog/cart-set', {**pair, 'quantity': 0}).json() == {'rows': []}
        grant(client, seller_user['name'], False)
        assert seller.get(url).status_code == 404
        assert buyer.get(url).status_code == 200


def test_two_dimensional_return_restores_previous_door_area(client):
    account(client)
    credentials = {'client_id': '9' * 32}
    joined = send(client, 'social/world/join', {**credentials, 'room': 'city'}).json()
    assert joined['room'] == 'city'
    home = 'home:' + joined['home']['owner']['id']
    entered = send(client, 'social/world/enter', {**credentials, 'room': home}).json()
    assert entered['room'] == home
    assert entered['visiting']['room_layout']['items']
    returned = send(client, 'social/world/enter', {**credentials, 'room': 'city'}).json()
    assert returned['room'] == 'city'
    assert (returned['x'], returned['y']) == (joined['x'], joined['y'])
    assert any(player['user']['id'] == joined['home']['owner']['id'] for player in returned['players'])
