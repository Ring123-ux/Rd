"""Four-view doll -> reviewed chibi directional sprites, using the existing image API."""
import io
import json
import time
import uuid
import threading
from functools import wraps
from collections import deque
from pathlib import Path
from PIL import Image,ImageOps
from . import auth, wardrobe_jobs as wardrobe
from .wardrobe_settings import ROOT,load_key,redact
from .wardrobe_api import edit_images

JOBS=ROOT/'world-avatars'
VIEWS=('front','left','back','right')
_create_lock=threading.RLock()

def serialized(fn):
    @wraps(fn)
    def wrapped(*args,**kwargs):
        with _create_lock:return fn(*args,**kwargs)
    return wrapped


def record(value):
    if not isinstance(value,str) or len(value)!=32 or any(c not in '0123456789abcdef' for c in value):raise ValueError('角色编号无效。')
    return value


def read(jid,user):
    data=wardrobe.read_json(JOBS/record(jid)/'job.json')
    if data['owner_id']!=user['id']:raise FileNotFoundError()
    return data


def view(job):
    return {k:job.get(k) for k in ('id','status','error','profile_name','profile_id','created_at','notes')}|{
        'images':{v:f'/api/social/world/avatar-media/{job["owner_id"]}/{job["id"]}/{v}' for v in VIEWS} if job['status']=='review' else {}}


@serialized
def create(user,body,request_id):
    previous=auth.receipt(user['id'],'avatar',request_id)
    if previous:return read(previous,user)
    from .cloud_app import read_profile
    profile=read_profile(record(body.get('profile_id')),user)
    paths=[wardrobe.PROJECTS/profile['project_id']/(v+'.png') for v in VIEWS]
    if not all(p.is_file() for p in paths):raise ValueError('生成Q版人物需要完整的正面、左侧、背面、右侧四张图，请先补齐娃娃档案。')
    load_key()
    jid=uuid.uuid4().hex
    auth.reserve(user['id'],'avatar',request_id,jid)
    job={'id':jid,'owner_id':user['id'],'profile_id':body['profile_id'],'profile_name':profile['name'],'created_at':time.time(),'status':'queued','error':'',
         'notes':'请确认四方向、五官、发型和服饰；确认使用前不会公开。一次调用生成四方向，精细画质。'}
    path=JOBS/jid;path.mkdir(parents=True)
    for source,v in zip(paths,VIEWS):
        with Image.open(source) as im:im.convert('RGB').save(path/('source_'+v+'.png'))
    wardrobe.write_json(path/'job.json',job)
    return job


PROMPT='''Use case: one consistent chibi game character from four BJD reference views.
The inputs in order are FRONT, LEFT, BACK, RIGHT of the SAME doll. Preserve identifiable face, eye colour, hairstyle, hair accessories and clothing design. Stylize into a soft, rounded 2.5-head-tall cozy illustrated doll. This is a stylized avatar, not a body measurement or 3D reconstruction.
Output ONE 2-column x 2-row character sheet on pure white (#ffffff). Four equally sized cells, no borders, no labels, no shadows, no props or scenery. Exactly ONE complete doll per cell, identical character, hairstyle, clothing, scale, height and lighting across cells. Leave wide white gaps at all cell edges; feet and head must never be cropped.
TOP LEFT: front, facing viewer. TOP RIGHT: doll's left-side profile facing image LEFT. BOTTOM LEFT: strict back. BOTTOM RIGHT: doll's right-side profile facing image RIGHT. No mirrored garment details. Same standing neutral relaxed pose in all four cells, arms slightly clear of torso, two arms and two legs only, correct hands, no intersecting limbs. Full body and shoes visible. Gentle warm lighting, smooth painted volumes, pastel colours, no pixel art. Not a copy of any game character.
If references are blank resin bodies, preserve a blank-doll identity and add a modest cream romper; do not invent a celebrity face, elaborate hairstyle or exposed intimate anatomy. If a feature is hidden in all inputs, keep it simple. No text, watermark or UI.'''


def sprites(payload,path):
    """Remove only edge-connected white background; preserve white clothes inside the silhouette."""
    with Image.open(io.BytesIO(payload)) as source:
        source.load()
        if source.width*source.height>16_000_000:raise ValueError('角色图片过大。')
        source=source.convert('RGB')
        source.save(path/'sheet.png')
        for index,v in enumerate(VIEWS):
            x=index%2;y=index//2
            im=source.crop((x*source.width//2,y*source.height//2,(x+1)*source.width//2,(y+1)*source.height//2)).convert('RGBA')
            im.thumbnail((512,768));pixels=im.load();w,h=im.size;seen=set();queue=deque()
            for a in range(w):queue.append((a,0));queue.append((a,h-1))
            for b in range(h):queue.append((0,b));queue.append((w-1,b))
            while queue:
                a,b=queue.popleft()
                if (a,b) in seen or not (0<=a<w and 0<=b<h):continue
                seen.add((a,b));r,g,blue,alpha=pixels[a,b]
                if min(r,g,blue)<238 or max(r,g,blue)-min(r,g,blue)>16:continue
                pixels[a,b]=(r,g,blue,0);queue.extend(((a+1,b),(a-1,b),(a,b+1),(a,b-1)))
            bbox=im.getbbox()
            if not bbox or (bbox[2]-bbox[0])*(bbox[3]-bbox[1])<w*h*.03:raise ValueError('四方向分格不清晰，请查看供应商图片后重新生成。')
            cropped=im.crop(bbox);cropped.thumbnail((400,568));canvas=Image.new('RGBA',(512,640))
            canvas.alpha_composite(cropped,((512-cropped.width)//2,620-cropped.height));canvas.save(path/(v+'.png'))


def run(jid):
    path=JOBS/record(jid);job=wardrobe.read_json(path/'job.json')
    if job['status']!='queued':return
    try:
        job['status']='running';wardrobe.write_json(path/'job.json',job)
        payload,meta=edit_images([path/('source_'+v+'.png') for v in VIEWS],PROMPT,'high','1024x1536')
        sprites(payload,path);job.update(status='review',meta=meta,error='')
    except Exception as e:job.update(status='failed',error=redact(e)[:600])
    wardrobe.write_json(path/'job.json',job)


def public_images(owner,jid):
    return {v:f'/api/social/world/avatar-media/{owner}/{jid}/{v}' for v in VIEWS} if jid else {}


def media(conn,user,parts):
    if len(parts)!=3:raise FileNotFoundError()
    owner,jid,v=parts;record(owner);record(jid)
    if v not in VIEWS:raise FileNotFoundError()
    job=wardrobe.read_json(JOBS/jid/'job.json')
    if job['owner_id']!=owner or job['status']!='review':raise FileNotFoundError()
    if user['id']!=owner:
        from .community import require_contact
        require_contact(conn,user['id'],owner)
        row=conn.execute('SELECT avatar_job_id FROM world_homes WHERE owner_id=?',(owner,)).fetchone()
        if not row or row['avatar_job_id']!=jid:raise FileNotFoundError()
    return (JOBS/jid/(v+'.png')).read_bytes()


def recover():
    for path in JOBS.glob('*/job.json'):
        job=wardrobe.read_json(path)
        if job['status'] in ('queued','running'):
            job.update(status='failed',error='服务曾重启，未自动重复调用生图。请核对供应商记录后再决定是否重新生成。');wardrobe.write_json(path,job)
