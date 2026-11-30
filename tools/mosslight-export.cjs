/* Build-only loopback baker. Does not install dependencies or run a browser. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const crypto = require('node:crypto');
const args = process.argv.slice(2);
const option = (name, fallback) => { const i = args.indexOf(name); return i < 0 ? fallback : args[i + 1]; };
const root = path.resolve(__dirname, '..');
const source = path.resolve(option('--source', 'E:/game/mosslight-cottage'));
const port = Number(option('--port', '8874'));
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw Error('Invalid local port');
const esbuild = require(path.join(source, 'node_modules/esbuild'));
const output = path.join(root, 'dollfit/assets/mosslight');
fs.mkdirSync(output, { recursive: true });
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'dollfit-mosslight-bake-'));
const bundle = path.join(temp, 'exporter.js');
esbuild.buildSync({ entryPoints: [path.join(__dirname, 'mosslight-export.js')], bundle: true,
  format: 'iife', target: ['chrome110', 'edge110'], outfile: bundle,
  nodePaths: [path.join(source, 'node_modules')], minify: true, legalComments: 'eof' });
const token = crypto.randomBytes(24).toString('hex');
const tones = ['cream','sage','rose','sky','honey'];
const walls = ['cream','sage','rose','sky'];
const floors = ['oak','walnut','ivory','honey','tile','terracotta'];
const names = new Set(['scenery.webp', ...tones.map(t=>'furniture-'+t+'.webp'), ...walls.flatMap(w=>floors.map(f=>'room-'+w+'-'+f+'.webp'))]);
const html = `<!doctype html><meta charset="utf-8"><title>Mosslight 素材烘焙</title><style>body{font:16px system-ui;background:#f3f1e6;color:#4a5e44;margin:40px}button{padding:14px 24px;border:0;border-radius:16px;background:#718661;color:white;font:inherit}canvas{max-width:500px;max-height:380px;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0/20px 20px;display:block;margin:22px 0}pre{white-space:pre-wrap}progress{width:min(600px,90vw)}</style><h1>森间小筑素材复用</h1><p>复用原模型、光照和木纹，输出供网页和微信共用的静态绘图素材。</p><button id="generate">生成全部素材</button><p id="status">准备就绪，尚未写入素材。</p><progress id="progress" value="0" max="1"></progress><canvas id="preview" width="192" height="192"></canvas><pre id="result"></pre><script>window.EXPORT_TOKEN=${JSON.stringify(token)}</script><script src="/exporter.js"></script>`;
function json(res, code, value) { res.writeHead(code, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value)); }
function validFrame(f) { return f && ['x','y','w','h','originX','originY','unit'].every(k=>typeof f[k]==='number'&&Number.isFinite(f[k]))&&f.w>0&&f.h>0&&f.unit>0; }
function dimensions(image) {
  for(let i=12;i+8<=image.length;){
    const kind=image.toString('ascii',i,i+4),length=image.readUInt32LE(i+4),at=i+8;
    if(at+length>image.length)throw Error('Truncated WebP chunk');
    if(kind==='VP8X'&&length>=10)return[1+image.readUIntLE(at+4,3),1+image.readUIntLE(at+7,3)];
    if(kind==='VP8 '&&length>=10&&image.toString('hex',at+3,at+6)==='9d012a')return[image.readUInt16LE(at+6)&0x3fff,image.readUInt16LE(at+8)&0x3fff];
    if(kind==='VP8L'&&length>=5&&image[at]===0x2f)return[1+image[at+1]+((image[at+2]&63)<<8),1+(image[at+2]>>6)+(image[at+3]<<2)+((image[at+4]&15)<<10)];
    i=at+length+(length%2);
  }
  throw Error('WebP dimensions not found');
}
const server = http.createServer(async (req,res) => {
  try {
    req.url=new URL(req.url,'http://127.0.0.1:'+port).pathname;
    if(req.method==='GET'&&req.url==='/manifest'){json(res,200,JSON.parse(fs.readFileSync(path.join(output,'manifest.json'),'utf8')));return;}
    if (req.method==='GET' && req.url==='/') { res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);return; }
    if (req.method==='GET' && req.url==='/exporter.js') { res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'});fs.createReadStream(bundle).pipe(res);return; }
    if (req.method==='GET' && req.url==='/config') {
      const filename=path.join(root,'dollfit/world-room.js');delete require.cache[require.resolve(filename)];
      json(res,200,{catalog:require(filename).catalog});return;
    }
    if (req.method!=='POST' || !['/asset','/manifest'].includes(req.url) || req.headers['x-export-token']!==token) {json(res,403,{error:'Unsupported local export request'});return;}
    let bytes=0, chunks=[];
    for await (const chunk of req) { bytes+=chunk.length;if(bytes>35*1024*1024)throw Error('Export payload exceeds limit');chunks.push(chunk); }
    const body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if(req.url==='/asset') {
      if(!names.has(body.name) || typeof body.data!=='string' || !/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(body.data))throw Error('Unexpected asset name or format');
      const image=Buffer.from(body.data.split(',')[1],'base64');
      if(image.length<20 || image.length>25*1024*1024 || image.toString('ascii',0,4)!=='RIFF' || image.toString('ascii',8,12)!=='WEBP')throw Error('Invalid WebP image');
      const [width,height]=dimensions(image),catalog=require(path.join(root,'dollfit/world-room.js')).catalog;
      const expected=body.name.startsWith('room-')?[1120,840]:body.name==='scenery.webp'?[1536,384]:[1536,Math.ceil(Object.keys(catalog).length*4/8)*192];
      if(width!==expected[0]||height!==expected[1])throw Error('Unexpected rendered dimensions');
      const target=path.resolve(output,body.name);if(path.dirname(target)!==output)throw Error('Output path is outside the asset folder');
      fs.writeFileSync(target+'.partial',image);fs.renameSync(target+'.partial',target);json(res,200,{ok:true,bytes:image.length});return;
    }
    if(!body || body.version!=='20261130-mosslight1' || !body.frames || !body.room_shells || !body.sceneryFrames)throw Error('Invalid manifest');
    if(!Object.values(body.frames).every(a=>Array.isArray(a)&&a.length===4&&a.every(validFrame)) || !Object.values(body.room_shells).every(validFrame) || !Object.values(body.sceneryFrames).every(validFrame))throw Error('Invalid export geometry');
    for(const name of names)if(!fs.existsSync(path.join(output,name)))throw Error('A rendered asset is missing: '+name);
    fs.writeFileSync(path.join(output,'manifest.json'),JSON.stringify(body,null,2)+'\n');
    json(res,200,{ok:true,files:names.size,frames:Object.keys(body.frames).length});
    console.log('Mosslight export complete:',names.size,'assets,',Object.keys(body.frames).length,'furniture types');
  } catch(error) { json(res,400,{error:error.message}); }
});
server.keepAliveTimeout=60000;server.headersTimeout=65000;
server.listen(port,'127.0.0.1',()=>console.log('Mosslight baker: http://127.0.0.1:'+port+'/'));
process.on('SIGINT',()=>server.close(()=>process.exit(0)));
