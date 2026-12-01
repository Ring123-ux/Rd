"""Finalize baked art with opaque hit bounds and versioned URLs; no AI calls."""
from pathlib import Path
import hashlib,json
from PIL import Image

ROOT=Path(__file__).resolve().parent.parent
ASSETS=ROOT/'dollfit/assets/mosslight'

def finalize():
    path=ASSETS/'manifest.json'
    m=json.loads(path.read_text(encoding='utf-8'))
    if not m.get('contact_shadow_cleanup'):
        for name in list(m['atlases'].values())+[m['sceneryAtlas']]:
            file=ROOT/'dollfit'/name.split('?')[0].lstrip('/')
            with Image.open(file) as image:
                image=image.convert('RGBA');image.putalpha(image.getchannel('A').point(lambda a:0 if a<=65 else a))
                temporary=file.with_suffix('.webp.partial')
                image.save(temporary,'WEBP',quality=96,method=4)
                temporary.replace(file)
        m['contact_shadow_cleanup']=True
    with Image.open(ASSETS/'furniture-cream.webp') as atlas:
        for frames in m['frames'].values():
            for f in frames:
                crop=atlas.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])).convert('RGBA')
                bounds=crop.getchannel('A').point(lambda value:255 if value>=150 else 0).getbbox()
                if not bounds:raise ValueError('Empty furniture frame')
                f['bounds']={'x':bounds[0],'y':bounds[1],'w':bounds[2]-bounds[0],'h':bounds[3]-bounds[1]}
    with Image.open(ASSETS/'scenery.webp') as atlas:
        for f in m['sceneryFrames'].values():
            crop=atlas.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])).convert('RGBA')
            b=crop.getchannel('A').point(lambda value:255 if value>=150 else 0).getbbox()
            if b:f['bounds']={'x':b[0],'y':b[1],'w':b[2]-b[0],'h':b[3]-b[1]}
    def versioned(url):
        base=url.split('?')[0];data=(ROOT/'dollfit'/base.lstrip('/')).read_bytes()
        return base+'?v='+hashlib.sha256(data).hexdigest()[:10]
    m['atlases']={key:versioned(value) for key,value in m['atlases'].items()}
    m['sceneryAtlas']=versioned(m['sceneryAtlas'])
    for value in m['room_shells'].values():value['url']=versioned(value['url'])
    path.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    code='/* Generated from user-provided MOSS & LIGHT models. See assets/mosslight/ASSET_ORIGIN.md. */\n'
    code+='(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.MosslightArt=factory();})(typeof window==="object"?window:this,function(){return '+json.dumps(m,ensure_ascii=False,separators=(',',':'))+';});\n'
    (ROOT/'dollfit/mosslight-art.js').write_text(code,encoding='utf-8')
    for name in ('mosslight-art.js','world-art.js','world-room.js','world-map.js','world-camera.js','world-motion.js','world-joystick.js','world-town-data.js','world-terrain.js','world-landscape.js','world-collision.js','world-pets.js'):
        (ROOT/'mobile/wechat/services'/name).write_bytes((ROOT/'dollfit'/name).read_bytes())
    print('Finalized',len(m['frames']),'furniture types,',len(m['room_shells']),'room finishes with exact hit bounds.')

if __name__=='__main__':finalize()
