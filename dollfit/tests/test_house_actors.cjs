const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const library=process.env.COTTAGE_THREE_PATH||'E:/game/mosslight-cottage/node_modules/three/build/three.cjs';
const available=fs.existsSync(library);
const T=available?require(library):null;
const code=fs.readFileSync(path.join(__dirname,'../house-actors.js'),'utf8');
const actorsModule=import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const own='a'.repeat(32),peer='b'.repeat(32),job='c'.repeat(32);
const player=(id=own,x=1,extra={})=>({user:{id,display_name:'棉花糖'},outfit:'sage',hair:'brown',skin:'peach',house_position:{x,y:0,z:2,level:0,direction:'down',moving:false},...extra});
const get=(api,id)=>api.group.children.find(a=>a.userData.actorId===id);
const fixture=async(namespace=T)=>{const{createActors}=await actorsModule,scene=new T.Scene(),api=createActors(namespace,scene);return{scene,api};};
const options={skip:!available?'Existing local Three.js dependency is required; set COTTAGE_THREE_PATH.':false};

test('house actors have cozy real-world proportions and independently animated arms and legs',options,async()=>{
 const{scene,api}=await fixture();api.update([player()],own,1/60,0);
 const actor=get(api,own),rig=actor.getObjectByName('resident-geometry');
 assert.equal(scene.getObjectByName('dollfit-house-actors'),api.group);
 const bounds=new T.Box3().setFromObject(rig);assert.ok(bounds.max.y>=1.1&&bounds.max.y<=1.3);assert.ok(bounds.min.y>=0);
 assert.equal(rig.children.length,5,'single merged torso/head plus four articulated limb meshes');
 api.update([player(own,1,{house_position:{x:1,y:0,z:2,level:0,direction:'right',moving:true}})],own,.1,0);
 assert.notEqual(rig.children[1].rotation.x,0);assert.notEqual(rig.children[3].rotation.x,0);
 assert.equal(actor.userData.displayName,'棉花糖');api.dispose();assert.equal(scene.children.length,0);
});

test('self follows the predicted target directly while remote residents interpolate and floor filters hide other levels',options,async()=>{
 const{api}=await fixture();api.update([player(own),player(peer)],own,.016,0);
 api.update([player(own,3),player(peer,3)],own,.016,0);
 assert.equal(get(api,own).position.x,3);assert.ok(get(api,peer).position.x>1&&get(api,peer).position.x<3);
 api.update([player(own,3),player(peer,3,{house_position:{x:3,y:3.15,z:2,level:1,direction:'up',moving:false}})],own,.016,0);
 assert.equal(get(api,peer).visible,false);assert.equal(get(api,peer).position.y,3.15);
 api.update([player(peer,3,{house_position:{x:3,y:3.15,z:2,level:1,direction:'up',moving:false}})],own,.016,null);
 assert.equal(get(api,peer).visible,true);assert.equal(get(api,own),undefined);
 api.dispose();
});

function fakeLoader(){
 const calls=[];
 class Loader{setCrossOrigin(){return this;}load(url,onLoad,progress,onError){const texture=new T.Texture({width:512,height:640});calls.push({url,texture,onLoad,onError});return texture;}}
 return{calls,namespace:{...T,TextureLoader:Loader}};
}

test('published four-direction identity images replace the fallback without third-party URLs or generation calls',options,async()=>{
 const fake=fakeLoader(),{api}=await fixture(fake.namespace);
 const urls=Object.fromEntries(['front','left','back','right'].map(v=>[v,'/api/social/world/avatar-media/'+own+'/'+job+'/'+v]));
 api.update([player(own,1,{avatar_images:urls})],own,.016,0);assert.equal(fake.calls.length,1);assert.equal(fake.calls[0].url,urls.front);
 fake.calls[0].onLoad(fake.calls[0].texture);api.update([player(own,1,{avatar_images:urls})],own,.016,0);
 const actor=get(api,own),sprite=actor.getObjectByName('resident-ai-view');
 assert.equal(sprite.visible,true);assert.equal(actor.getObjectByName('resident-geometry').visible,false);
 assert.equal(sprite.material.map,fake.calls[0].texture);assert.equal(sprite.material.depthTest,true);assert.equal(sprite.material.depthWrite,false);
 api.update([player(own,1,{avatar_images:urls,house_position:{x:1,y:0,z:2,level:0,direction:'left',moving:true}})],own,.016,0);
 assert.equal(fake.calls.length,2);assert.equal(fake.calls[1].url,urls.left);
 api.update([player(peer,1,{avatar_images:{front:'https://example.com/identity.png'}})],own,.016,0);
 assert.equal(fake.calls.length,2);api.dispose();
});

test('clear and identity switches dispose pending private textures and ignore stale image callbacks',options,async()=>{
 const fake=fakeLoader(),{api}=await fixture(fake.namespace);
 const image='/api/social/world/avatar-media/'+own+'/'+job+'/front';
 api.update([player(own,1,{avatar_images:{front:image}})],own,.016,0);
 let count=0;fake.calls[0].texture.addEventListener('dispose',()=>count++);
 api.clear();assert.equal(api.group.children.length,0);assert.equal(count,1);
 fake.calls[0].onLoad(fake.calls[0].texture);assert.equal(count,1,'stale completion cannot rebind or repeatedly dispose the texture');
 api.update([player(peer)],peer,.016,0);assert.equal(api.group.children.length,1);assert.equal(get(api,own),undefined);
 api.dispose();api.update([player()],own,.016,0);assert.equal(api.group.children.length,0);
});

test('texture IO is bounded and invisible-floor residents do not start downloads',options,async()=>{
 const fake=fakeLoader(),{api}=await fixture(fake.namespace);
 const players=Array.from({length:18},(_,i)=>{const id=(i+1).toString(16).padStart(32,'0');return player(id,1,{avatar_images:{front:'/api/social/world/avatar-media/'+id+'/'+job+'/front'}});});
 api.update(players,own,.016,1);assert.equal(fake.calls.length,0);
 api.update(players,own,.016,0);assert.equal(fake.calls.length,4);
 fake.calls[0].onLoad(fake.calls[0].texture);assert.equal(fake.calls.length,5);
 api.clear();api.dispose();
});

test('a full image cache still changes the local actors direction and keeps priority on the local identity',options,async()=>{
 const fake=fakeLoader(),{api}=await fixture(fake.namespace);
 const players=Array.from({length:48},(_,i)=>{const id=(i+1).toString(16).padStart(32,'0');return player(id,1,{avatar_images:{front:'/api/social/world/avatar-media/'+id+'/'+job+'/front',left:'/api/social/world/avatar-media/'+id+'/'+job+'/left'}});});
 const localId=players.at(-1).user.id;
 api.update(players,localId,.016,0);assert.equal(fake.calls[0].url,players.at(-1).avatar_images.front);
 for(let i=0;i<fake.calls.length;i++)fake.calls[i].onLoad(fake.calls[i].texture);
 api.update(players,localId,.016,0);assert.equal(fake.calls.length,48);
 players.at(-1).house_position.direction='left';
 api.update(players,localId,.016,0);assert.equal(fake.calls.length,49);assert.equal(fake.calls.at(-1).url,players.at(-1).avatar_images.left);
 api.dispose();
});
