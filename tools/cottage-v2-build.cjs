/* Build-only account adaptation; preserves the user-provided Cottage 2.0 source. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),Module=require('node:module');
const args=process.argv.slice(2),at=args.indexOf('--source');
const original=path.resolve(at<0?'E:/game/mosslight-cottage':args[at+1]),root=path.resolve(__dirname,'..');
const output=path.join(root,'dollfit/assets/cottage-v2'),source=path.join(output,'source');
const esbuild=require(path.join(original,'node_modules/esbuild'));
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
fs.mkdirSync(path.join(source,'src'),{recursive:true});
function copy(relative){const from=path.join(original,relative),to=path.join(source,relative);fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to);const bytes=fs.readFileSync(to);return{path:relative,bytes:bytes.length,sha256:hash(bytes)};}
const js=fs.readdirSync(path.join(original,'src')).filter(n=>n.endsWith('.js')).sort();
if(js.length!==11)throw Error('Expected the 11-file Cottage 2.0 source; inspect the upstream version.');
const originals=[...js.map(n=>copy('src/'+n)),...['index.html','style.css','README.md','THIRD_PARTY_NOTICES.txt'].map(copy)];
if(fs.existsSync(path.join(original,'icon.svg')))originals.push(copy('icon.svg'));
fs.copyFileSync(path.join(original,'THIRD_PARTY_NOTICES.txt'),path.join(output,'THIRD_PARTY_NOTICES.txt'));
const sourceDigest=hash(Buffer.from(originals.map(f=>f.path+':'+f.sha256).join('\n')));
fs.writeFileSync(path.join(output,'source-manifest.json'),JSON.stringify({source_project:'mosslight-cottage',source_version:'2.0.0',source_sha256:sourceDigest,files:originals},null,2)+'\n');
const escapeHelper=`const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
`;
const notes=[];
function replaceExact(code,needle,replacement,label){if(!code.includes(needle))throw Error('Source adaptation marker missing: '+label);notes.push(label);return code.replace(needle,replacement);}
function adaptMain(raw){
 let code=raw.replace(/\r\n/g,'\n');
 code='import * as T from \'three\';\nimport {mountHouseWalk} from '+JSON.stringify(path.join(root,'dollfit/house-walk.js').replaceAll('\\','/'))+';\nlet walkLife=null;\n'+code;
 const begin=code.indexOf("try{const stored=localStorage.getItem(STORAGE);"),end=code.indexOf('\nfunction persist()',begin);
 if(begin<0||end<0)throw Error('Cottage initial-state marker changed');
 code=code.slice(0,begin)+`try{
 if(!window.DollCottage)throw Error('小屋账号连接尚未准备好，请重新打开。');
 state=window.DollCottage.initial?parseDesign(clone(window.DollCottage.initial)):defaultState();
}catch(e){show('loading',false);show('fatal');$('fatal-message').textContent='小屋设计未能读取：'+e.message;throw e;}`+code.slice(end);
 notes.push('Initial design comes from the account bridge, not shared browser localStorage.');
 const start=code.indexOf('function persist(){'),finish=code.indexOf('\nfunction saveSoon()',start);
 if(start<0||finish<0)throw Error('Cottage persist marker changed');
 code=code.slice(0,start)+`async function persist(){
 clearTimeout(saveTimer);
 if(window.DollCottage.readonly){dirty=false;return;}
 const design=clone(state),signature=JSON.stringify(design);
 try{await window.DollCottage.save(design);if(JSON.stringify(clone(state))===signature)dirty=false;}
 catch(e){dirty=true;$('save-status').textContent='云端保存未完成';toast(e.message||'连接中断，请稍后保存或导出备份。',true);}
}`+code.slice(finish);
 code=replaceExact(code,"function saveSoon(){dirty=true;","function saveSoon(){if(window.DollCottage.readonly)return;dirty=true;",'Readonly visits do not autosave.');
 const p=code.indexOf(" if(location.protocol.startsWith('http')){const r=await fetch('/api/photo'"),q=code.indexOf('state.photos++;saveSoon();',p);
 if(p<0||q<0)throw Error('Cottage photo marker changed');
 code=code.slice(0,p)+" await window.DollCottage.photo(data,state.name);toast('照片已保存到你的账号相册。');"+code.slice(q);
 notes.push('Private account photo callback replaces the original local /api/photo endpoint.');
  const readonlyFunctions=['commit','beginPlacement','applyBrush','newHome','claim','place','deleteSelected','rotateSelected','duplicate','moveSelectedToLevel','undo','pointerStart'];
  for(const name of readonlyFunctions){
    const marker=new RegExp('function '+name+'\\([^)]*\\)\\{');
    if(!marker.test(code))throw Error('Readonly function marker changed: '+name);
    code=code.replace(marker,match=>match+'if(window.DollCottage.readonly)return;');
  }
  for(const name of ['pointerStart','pointerMove','releasePointer']){const re=new RegExp('function '+name+'\\([^)]*\\)\\{');if(!re.test(code))throw Error('Missing input hook '+name);code=code.replace(re,m=>m+'if(walkLife&&!walkLife.editing())return;');}
  code=replaceExact(code,"document.addEventListener('keydown',e=>{","document.addEventListener('keydown',e=>{if(walkLife&&!walkLife.editing())return;if(window.DollCottage.readonly&&!['PageUp','PageDown','KeyQ','KeyE','Escape'].includes(e.code))return;",'Readonly keyboard keeps only camera, floor viewing and Escape.');
  const petBegin=code.indexOf('function pet(feed=false){'),petEnd=code.indexOf('\n',petBegin);
  if(petBegin<0||petEnd<0)throw Error('Pet interaction marker changed');
  code=code.slice(0,petBegin)+`function pet(feed=false){
 if(window.DollCottage.pet?.enabled===false){toast('猫咪正在休息，打开“我的猫咪”可以让它回来。');return;}
 if(performance.now()<catCooldown){toast('猫咪正在享受这份喜欢，等一小会儿吧。');return;}
 catCooldown=performance.now()+1800;
 if(!window.DollCottage.readonly){state.pets++;window.DollCottage.interact?.(!!feed);}
 scene.pet(feed);audio.play('pet');saveSoon();
 const name=window.DollCottage.pet?.name||'奶糖';
 toast(feed?'给'+name+'添了饭，它正朝饭碗跑过来。':name+'眯起了眼睛：呼噜呼噜 ♡');
}`+code.slice(petEnd);
  const appearance=`
function applyAccountPet(pet=window.DollCottage.pet||{}){
 window.DollCottage.pet=pet;const cat=scene?.cat;if(!cat)return;
 cat.visible=pet.enabled!==false;cat.userData.accountName=String(pet.name||'奶糖');
 const coats={honey:['#d5af7d','#f1dec0'],cream:['#eee3cf','#fff4e3'],gray:['#9fa9aa','#e5e6df']},coat=coats[pet.coat]||coats.honey;
 cat.traverse(object=>{
  if(!object.isMesh)return;
  if(object.userData.accountFurRole===undefined){
   const base=object.material?.color?.getHexString();
   object.userData.accountFurRole=base==='d5af7d'?0:base==='f1dec0'?1:-1;
   if(object.userData.accountFurRole>=0)object.material=object.material.clone();
  }
  if(object.userData.accountFurRole>=0)object.material.color.set(coat[object.userData.accountFurRole]);
 });
}
`;
  code=appearance+code;
  code=code.replaceAll("'♧ 奶糖'+scene.catMode","'♧ '+(window.DollCottage.pet?.name||'奶糖')+scene.catMode");
  code=replaceExact(code,'function frame(now){const dt=',"function frame(now){if(document.hidden||window.DollCottage.active===false){last=0;requestAnimationFrame(frame);return;}const dt=",'Background and nested-window frame guard avoids unnecessary house rendering.');
 code=code.replace('scene.update(dt);uiTimer+=dt;','walkLife?.tick(dt,now);scene.update(dt);uiTimer+=dt;');
 const t=code.indexOf(" if(new URLSearchParams(location.search).has('test'))api.test="),u=code.indexOf(' window.__cottage=api;',t);
 if(t<0||u<0)throw Error('Cottage debug marker changed');
 code=code.slice(0,t)+code.slice(u);
 code=replaceExact(code,' window.__cottage=api;',` window.__cottage=Object.freeze(api);
 applyAccountPet();
 walkLife=mountHouseWalk({T,scene,getState:()=>state,showFloor:(level,reset=false)=>{state.activeLevel=level;state.viewMode='edit';scene.load(state,reset);houseUI.refresh();refreshSummary();},toast,interactItem:item=>{
 const action={wardrobe:'wardrobe',desk:'design',sewing:'design',mailbox:'mail',bookshelf:'album',catfood:'pet'}[item.type];
 if(action){window.DollCottage.action?.(action);return;}if(!window.DollCottage.readonly){select(item.id);interact();}
 }});
 window.DollCottage.ready({getState:()=>clone(state),deselect:()=>select(null),pet:feed=>pet(!!feed),applyPet:applyAccountPet,walk:walkLife,applyDesign:design=>{state=attachAliases(parseDesign(clone(design)));scene.load(state,false);houseUI.refresh();refreshSummary();}});`,'Readonly debug remains; mutable test controls are removed; host receives canonical state access and account cat controls.');
 code=code.replaceAll('${l.name}','${escapeHTML(l.name)}');
 code=code.replaceAll('当前小屋会自动保存在本浏览器。','当前小屋会自动保存到你的账号。');
 code=code.replaceAll('照片保存在游戏目录的 album 文件夹；直接打开离线 HTML 时，会由浏览器下载保存。','照片保存在你的账号相册，也可下载到当前设备。');
 code=code.replaceAll('自动存档保存在当前浏览器。切换浏览器或访问地址会使用独立存档，建议定期导出设计备份。','自动存档与收藏位置保存在你的账号中，建议定期导出设计备份。');
 if(code.includes('localStorage')||code.includes('api.test='))throw Error('Shared browser save or mutable debug surface remains.');
 return escapeHelper+code;
}
function adaptHouseUI(raw){
 let code=raw.replace(/\r\n/g,'\n');
 code=replaceExact(code,"${level.name.replace(/^\\dF\\s*[·・]?\\s*/,'')}","${escapeHTML(level.name.replace(/^\\dF\\s*[·・]?\\s*/,''))}",'Escape custom floor names in the floor rail.');
 code=code.replace(/\$\{l\.name\.replace\([^}]*?\)\}/g,'${escapeHTML(l.name)}');
 code=replaceExact(code,'${s.levels.at(-1).name}','${escapeHTML(s.levels.at(-1).name)}','Escape custom floor names in deletion confirmation.');
 code=replaceExact(code,"s.name.replace(/[&<>]/g,'')","escapeHTML(s.name)",'Escape account slot names without stripping characters.');
 code=code.replaceAll('6 个本地位置','6 个账号收藏位置').replaceAll('本地存储空间不足，请使用导出备份。','账号收藏暂时未能保存，请稍后重试或导出备份。');
 code=code.replaceAll('localStorage.getItem','window.DollCottage.storage.getItem').replaceAll('localStorage.setItem','window.DollCottage.storage.setItem');
  for(const name of ['addLevel','terrace','removeLevel','applyStyle','presets','wireSlots']){
    const marker=new RegExp(' '+name+'\\([^)]*\\)\\{');
    if(!marker.test(code))throw Error('Readonly house action marker changed: '+name);
    code=code.replace(marker,match=>match+'if(window.DollCottage.readonly)return;');
  }
 if(code.includes('localStorage'))throw Error('Shared browser slot storage remains.');
 return escapeHelper+code;
}
const plugin={name:'account-cottage-v2',setup(build){build.onLoad({filter:/\.js$/},args=>{
 if(!args.path.startsWith(path.join(source,'src')+path.sep))return;
 const raw=fs.readFileSync(args.path,'utf8'),name=path.basename(args.path);
 return{contents:name==='main.js'?adaptMain(raw):name==='house-ui.js'?adaptHouseUI(raw):name==='house.js'?raw.replace('fern.x=2.75;fern.z=6.5;','fern.x=6.5;fern.z=6.5;'):raw,loader:'js',resolveDir:path.dirname(args.path)};
});}};
(async()=>{
const result=await esbuild.build({entryPoints:[path.join(source,'src/main.js')],bundle:true,format:'iife',platform:'browser',write:false,minify:true,target:['chrome110','edge110'],legalComments:'eof',nodePaths:[path.join(original,'node_modules')],plugins:[plugin]});
const game=result.outputFiles[0].contents,gameHash=hash(game),gameName='game.'+gameHash.slice(0,16)+'.js';
fs.writeFileSync(path.join(output,gameName),game);
const css=Buffer.from(esbuild.transformSync(fs.readFileSync(path.join(source,'style.css'),'utf8'),{loader:'css',minify:true,target:'chrome110'}).code),cssHash=hash(css),cssName='style.'+cssHash.slice(0,16)+'.css';
fs.writeFileSync(path.join(output,cssName),css);fs.writeFileSync(path.join(output,'style.css'),css);
if(fs.existsSync(path.join(source,'icon.svg')))fs.copyFileSync(path.join(source,'icon.svg'),path.join(output,'icon.svg'));
let template=fs.readFileSync(path.join(source,'index.html'),'utf8');
template=template.replace('href="style.css"','href="assets/cottage-v2/'+cssName+'"').replace('src="dist/game.js"','src="assets/cottage-v2/'+gameName+'"').replace('href="icon.svg"','href="assets/cottage-v2/icon.svg"');
template=template.replace('<script defer src="assets/cottage-v2/'+gameName+'"></script>','<!-- Install window.DollCottage before loading the account-scoped editor. --><script defer src="assets/cottage-v2/'+gameName+'"></script>');
fs.writeFileSync(path.join(output,'index.template.html'),template);
const dataResult=esbuild.buildSync({stdin:{contents:"export {CATALOG,CATEGORIES,FLOOR_TYPES,QUESTS} from './data.js';export {STYLES,PRESETS,MAX_LEVELS,defaultState} from './house.js';",resolveDir:path.join(source,'src'),sourcefile:'cottage-data-entry.js'},bundle:true,format:'cjs',platform:'node',write:false,target:'node18'});
const dataModule=new Module(path.join(output,'data-build.cjs'),module);dataModule.filename=path.join(output,'data-build.cjs');dataModule.paths=module.paths;dataModule._compile(Buffer.from(dataResult.outputFiles[0].contents).toString('utf8'),dataModule.filename);
const data=dataModule.exports,roofMatch=fs.readFileSync(path.join(source,'src/house-ui.js'),'utf8').match(/const ROOFS=(\[\[.*?\]\]);/);
if(!roofMatch)throw Error('Cottage roof definitions changed');
const roofs=Array.from(roofMatch[1].matchAll(/\['([^']+)','([^']+)'\]/g),m=>({id:m[1],name:m[2]}));
const defaults=Object.fromEntries(data.PRESETS.map(p=>[p.id,JSON.parse(JSON.stringify(data.defaultState(p.id)))]));
const japaneseFern=defaults.japanese.levels[0].items.find(i=>i.type==='fern');if(japaneseFern){japaneseFern.x=6.5;japaneseFern.z=6.5;}
if(data.CATALOG.length!==74||data.PRESETS.length!==8||roofs.length!==5)throw Error('Unexpected Cottage 2.0 catalogue counts');
const catalog={version:2,source_version:'2.0.0',source_sha256:sourceDigest,max_levels:data.MAX_LEVELS,limits:{max_floors_per_level:400,max_items_per_level:220,max_items_per_house:600,floor_coordinate_min:-8,floor_coordinate_max:17,item_coordinate_min:-9,item_coordinate_max:19},furniture:data.CATALOG,categories:data.CATEGORIES,styles:data.STYLES,presets:data.PRESETS,floor_material_ids:data.FLOOR_TYPES.map(f=>f.id),floor_materials:data.FLOOR_TYPES,roof_ids:roofs.map(r=>r.id),roofs,quest_ids:data.QUESTS.map(q=>q.id),defaults};
fs.writeFileSync(path.join(root,'dollfit/cottage-catalog.json'),JSON.stringify(catalog,null,2)+'\n');
for(const[id,design]of Object.entries(defaults)){const folder=path.join(output,'presets');fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,id+'.json'),JSON.stringify(design,null,2)+'\n');}
const manifest={version:'20261202-decor-strip',upstream:'mosslight-cottage 2.0.0',source_sha256:sourceDigest,game:{url:'/assets/cottage-v2/'+gameName,bytes:game.length,sha256:gameHash},style:{url:'/assets/cottage-v2/'+cssName,bytes:css.length,sha256:cssHash},template:'/assets/cottage-v2/index.template.html',catalog:'cottage-catalog.json',catalogue_count:data.CATALOG.length,preset_count:data.PRESETS.length,max_levels:data.MAX_LEVELS,adaptations:notes,bridge:{initial:'Canonical v2 account design or null, set before the bundle executes.',readonly:'Boolean. Autosave is suppressed on readonly visits.',save:'async save(canonicalDesign). Callback owns save-status; rejected saves display a retry/export notice.',storage:'Synchronous getItem/setItem for mosslight.slots.v2, backed by the host account store, not browser localStorage.',photo:'async photo(pngDataURL,designName). Host handles private account persistence and optional browser download.',ready:'ready({getState:()=>canonicalDesignClone,pet:feed=>void}) is called after scene, HouseUI and event wiring exist.'}};
manifest.bridge.house='Live home context with viewerId, players and authoritative world-space position; this is the original home, not a second room.';
manifest.bridge.syncHouse='async syncHouse({sequence,trail,direction,moving}); local movement and stair climbing do not wait for this call.';
manifest.bridge.active='Optional boolean. false pauses scene rendering and resets the frame delta clock; document.hidden also pauses.';
manifest.bridge.pet='Account cat settings: enabled, name and coat (honey/cream/gray). Applied immediately on ready and by applyPet.';
manifest.bridge.interact='Optional async interact(feedBoolean), called after an accepted source cat-interaction cooldown. The host owns account counters.';
manifest.bridge.ready='ready({getState:()=>canonicalDesignClone,pet:feed=>void,applyPet:settings=>void}) after scene, HouseUI and event wiring exist.';
fs.writeFileSync(path.join(output,'build-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
fs.writeFileSync(path.join(output,'manifest.json'),JSON.stringify({...manifest,game:manifest.game.url,bundle:manifest.game.url,style:manifest.style.url},null,2)+'\n');
let shippedGames=null;try{shippedGames=new Set(require('node:child_process').execFileSync('git',['ls-files','dollfit/assets/cottage-v2/game.*.js'],{cwd:root,encoding:'utf8'}).trim().split('\n').map(n=>path.basename(n)));}catch{}
for(const name of fs.readdirSync(output)){
 if(!shippedGames||shippedGames.has(name))continue;
 if(!/^game\.[a-f0-9]{16}\.js$/.test(name)||name===gameName)continue;
 const obsolete=path.resolve(output,name);if(path.dirname(obsolete)!==output)throw Error('Generated asset path escaped the output folder');
 fs.unlinkSync(obsolete);
}
fs.writeFileSync(path.join(output,'ADAPTATION.md'),['# 森间小筑 2.0 账号适配','','source/ 内的 11 个 JavaScript 文件、原始 HTML/CSS/README 和第三方声明为逐字节原样保留；哈希见 source-manifest.json。原始项目保持不变。','','构建：node tools/cottage-v2-build.cjs --source E:/game/mosslight-cottage。使用该项目已经安装的 esbuild 与 Three.js，无需额外安装。构建仅在内存适配 src/main.js 与 src/house-ui.js。','','主站先提供 window.DollCottage 再加载 build-manifest.json 中的指纹脚本。账号初始设计、异步自动保存、同步账号收藏位置与私有相册均由主站桥接实现；编辑器不读取或写入跨账号共享的浏览器 localStorage。','','保留原来的 74 类家具、八套起点、六种建筑风格、五种屋顶、四层布局、楼梯与奶糖猫咪语义。去除 ?test 写入接口，只保留只读 window.__cottage 调试观察。楼层和账号收藏名称在插入 HTML 时转义。','','整栋房屋现在是小镇原来的家的主场景；house-walk.js / world-house-physics.js / house-actors.js 负责角色行走、楼梯与同一布局装修。新日式预设的蕨类移到右侧，给一楼楼梯留出通道。原始源码不变。','','生成器不启动浏览器或服务器。WebGL 和浏览器交互检查由主站集成后进行。游戏源中的模型、自然音和场景均在本地打包，运行时不请求 CDN。','','桥接协议细节和最终文件名见 build-manifest.json。第三方许可证见 THIRD_PARTY_NOTICES.txt。',''].join('\n'));
console.log(JSON.stringify({output,game:manifest.game,style:manifest.style,catalogue:data.CATALOG.length,presets:Object.keys(defaults),floors:catalog.floor_material_ids,roofs:catalog.roof_ids,source_sha256:sourceDigest},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
