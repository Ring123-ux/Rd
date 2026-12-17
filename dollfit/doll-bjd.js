/* Resin dolls share DollRig's timing, tracks, root and world contacts.
   The taller body uses independent socket positions and painted corrections
   for foreshortened limbs, wide sleeves, long skirts and seated poses. */
(function(root,make){
  if(typeof module==="object"&&module.exports)module.exports=make(require("./doll-rig"));
  else root.DollBJD=make(root.DollRig);
})(typeof window==="object"?window:this,function(Rig){
  "use strict";
  const url=name=>"/assets/town-bjd/"+name+".webp",front=url("front");
  const required=(rest,acting)=>{
    const files=["front","turns","step","opposite","stride","passing"];
    if(rest)files.push("seat","rest","angles");
    if(acting)files.push("acts","between");
    return files.map(url);
  };
  // Source landmarks measured at native resolution: column boundaries,
  // neck x, hairline extent, collar, belt, calf opening and sole y.
  // The layered skirt on the second outfit has a separate stocking landmark.
  const sheets={
    front:["front",[0,449,927,1281,1774],[249,677,1104,1531],[6,30,16,15],[159,177,157,163],[325,314,358,329],725,885],
    side:["turns",[0,307,645,893,1254],[169,470,770,1087],[1,17,14,14],[115,128,119,121],[224,230,241,228],502,608],
    back:["turns",[0,314,646,891,1254],[174,475,773,1081],[626,637,635,635],[742,750,744,747],[853,853,869,851],1131,1238],
    frontA:["step",[0,321,629,926,1254],[171,476,781,1094],[7,22,16,12],[119,126,119,125],[230,226,253,236],503,615],
    frontB:["opposite",[0,315,633,934,1254],[167,474,783,1091],[6,16,17,12],[117,125,120,118],[229,225,250,232],504,617],
    away:["step",[0,311,641,923,1254],[169,466,778,1085],[640,643,643,636],[742,749,748,747],[862,856,873,863],1123,1241],
    awayB:["opposite",[0,312,638,933,1254],[168,469,780,1084],[636,643,643,637],[743,749,748,749],[863,856,873,863],1123,1246],
    passing:["passing",[0,316,639,928,1254],[172,479,783,1094],[8,22,28,18],[122,134,124,129],[227,232,244,229],503,619],
    stepA:["stride",[0,326,629,944,1254],[171,482,789,1097],[16,29,37,27],[122,138,131,134],[224,239,247,231],502,597],
    stepB:["stride",[0,315,629,930,1254],[173,485,789,1097],[642,655,659,651],[754,766,758,755],[860,861,882,857],1128,1225],
    sit:["seat",[0,327,639,929,1254],[176,475,782,1096],[27,47,40,35],[150,168,162,156],[278,276,294,278],552,610],
    chair:["seat",[0,332,624,921,1254],[123,415,700,1005],[646,668,670,658],[774,783,784,774],[899,899,904,905],1149,1236],
    diagonal:["angles",[0,326,633,932,1254],[143,438,743,1040],[10,28,28,25],[141,152,150,149],[270,270,282,268],533,613],
    reverse:["angles",[0,310,632,904,1254],[156,471,773,1070],[631,648,646,641],[756,762,755,755],[888,873,890,880],1134,1243],
    sleep:["rest",[0,317,636,923,1254],[165,469,781,1099],[8,18,15,12],[126,137,128,129],[233,236,250,232],534,628],
    recline:["rest",[0,315,640,926,1254],[116,432,742,1040],[651,673,673,668],[773,787,783,782],[890,890,890,890],1108,1173]
  };
  for(const [i,name] of ["laugh","wink","wonder"].entries()){
    for(const file of ["acts","between"]){
      const y=i*467;
      sheets[name+(file==="acts"?"":"Mid")]=[file,[0,290,588,819,1122],[158,431,700,965],
        [y+2,y+9,y+6,y+4],[y+97,y+105,y+98,y+97],
        [y+185,y+182,y+200,y+186],y+404,y+466];
    }
  }
  const seated=new Set(["sit","diagonal","chair","recline","reverse"]);
  const poses=["diagonal","chair","recline","sleep","sleep","reverse"];
  const effects=/^(laugh|wink|wonder)/;
  // Follow the transparent gutter between figures when a toe or a long
  // train crosses the rectangular cell edge. [source y, boundary x].
  const gutters={
    front:{1:[[780,449],[816,474]]},
    back:{1:[[1140,314],[1180,333]]},
    stepB:{3:[[1125,930],[1156,916],[1176,916],[1186,942],[1214,942]]},
    sit:{1:[[500,321],[542,338]],3:[[490,938],[535,913]]},
    sleep:{1:[[505,310],[588,323]]},
    recline:{1:[[1070,320],[1095,312]],2:[[1115,632]],3:[[1097,935],[1117,911]]}
  };
  function key(frame){
    if(frame.restRow!=null)return poses[frame.restRow];
    const id=frame.key;
    const act=id.match(effects);
    if(act)return act[0]+(/[12]$/.test(id)?"Mid":"");
    return id||"front";
  }
  function heightFor(id){
    if(!seated.has(id))return 1000;
    return id==="recline"||id==="reverse"?750:806;
  }
  // All standing expressions have the exact same hip, ankle and shoe
  // contacts. A seated thigh projects towards the camera, not downwards.
  function metrics(id,col){
    const seatedPose=seated.has(id),angle=id==="recline"||id==="reverse";
    const [file,xs,x,top,neck,waist,calf,feet]=sheets[id];
    const height=heightFor(id);
    const src=[top[col],neck[col],waist[col]],dest=[0,173,345];
    if(col===1){
      // Stocking and shoe are separate, so lengthening the shin does not
      // elongate the Mary Janes. Do not compress the shin on a long stride.
      const base=seatedPose?(angle?615:645):760;
      src.push(calf,calf+(feet-calf)*.38);
      dest.push(base,base+(height-base)*.57);
    }
    src.push(feet);dest.push(height);
    // Match gesture plates to the width of the neutral costume rather than
    // inheriting the illustrator's per-cell framing.
    const scale=height/(feet-top[col])*(effects.test(id)?[.89,.89,.83,.91][col]:1);
    const boundary=i=>{
      const pts=gutters[id]?.[i]||[];
      return [[src[0],xs[i]],...pts,[feet,pts.at(-1)?.[1]??xs[i]]];
    };
    const edges=[boundary(col),boundary(col+1)];
    const left=Math.min(...edges[0].map(p=>p[1]));
    const width=Math.max(...edges[1].map(p=>p[1]))-left;
    return {file,left,width,edges,cx:x[col],src,dest,scale,height};
  }
  const pool=new Map(),W=840,H=1000;
  function make(){
    const tile=document.createElement("canvas");tile.width=420;tile.height=500;
    const g=tile.getContext("2d");g.scale(.5,.5);g.translate(W/2,0);
    g.imageSmoothingQuality="high";return [tile,g];
  }
  function part(g,img,id,col,from,to){
    const {left,width,cx,src,dest,scale,edges}=metrics(id,col);
    g.save();
    g.beginPath();g.rect(-420,from,840,to-from);g.clip();
    if(gutters[id]){
      g.beginPath();
      for(const [y,x] of [...edges[0],...edges[1].reverse()]){
        const i=Math.max(1,src.findIndex(n=>n>=y));
        const t=(y-src[i-1])/(src[i]-src[i-1]);
        g.lineTo((x-cx)*scale,dest[i-1]+t*(dest[i]-dest[i-1]));
      }
      g.closePath();g.clip();
    }
    for(let i=1;i<src.length;i++){
      if(dest[i]<from||dest[i-1]>to)continue;
      const dh=dest[i]-dest[i-1],sh=src[i]-src[i-1];
      g.drawImage(img,left,src[i-1],width,sh,(left-cx)*scale,dest[i-1],width*scale,dh+.9);
    }
    g.restore();
  }
  const portraits={frontA:"front",frontB:"front",away:"back",awayB:"back",
    stepA:"side",stepB:"side",passing:"side"};
  // Side-view alignment of the nape and collar at the chin, in tile pixels.
  // Fade these offsets to zero above the upper arm. The shoulders, feet
  // and hem keep their painted trajectories.
  const sideOffsets={
    stepA:[[-6,1],[-9,-2],[2,4],[7,16]],
    passing:[[-7,1],[-11,-3],[3,4],[5,13]],
    stepB:[[-9,1],[-8,1],[5,4],[10,15]]
  };
  function registerStride(g,tile,standing,id,col){
    const view=portraits[id];
    const {width:w,height:h}=tile;
    const frame=g.getImageData(0,0,w,h);
    const ref=standing.getContext("2d").getImageData(0,0,w,h);
    Rig.matchGait(frame,ref,.22,.84);
    const dst=frame.data,src=ref.data;
    // The same directional face, crown and hairline through the entire cycle.
    // Feather below the chin, following the collar further down in the centre
    // than at the moving shoulders. Work in premultiplied alpha at the edges.
    const depth=view==="side"?0:view==="back"?[.32,.20,.22,.26][col]:[.13,.16,.13,.12][col];
    const neck=Math.ceil(.166*h);
    const shoulder=view==="back" ? .062 : .08;
    const offsets=sideOffsets[id]?.[col];
    dst.set(src.subarray(0,4*w*neck));
    const line=new Uint8ClampedArray(4*w);
    for(let y=neck;y<neck+(depth+.065)*h;y++){
      const row=4*w*y;
      const align=offsets&&Math.max(0,1-(y-neck)/(.068*h));
      if(align)line.set(dst.subarray(row,row+4*w));
      for(let x=0;x<w;x++){
        const mid=Math.max(0,1-Math.abs(x-w/2)/(shoulder*h));
        const reach=mid*mid*(3-2*mid);
        const y0=neck+depth*reach*h;
        const span=h*(offsets ? .045 : .016+.046*reach);
        const i=4*(y*w+x);
        if(align){
          const q=Math.min(1,Math.max(0,(x-w/2+37)/54));
          const shift=align*(offsets[0]+(offsets[1]-offsets[0])*q);
          const p=Math.max(0,Math.min(w-2,x+shift)),t=p%1,d=4*Math.floor(p);
          for(let j=0;j<4;j++)dst[i+j]=line[d+j]*(1-t)+line[d+j+4]*t;
        }
        if(y>=y0+span)continue;
        const t=Math.max(0,(y-y0)/span),m=t*t*(3-2*t);
        const a=src[i+3]*(1-m),b=dst[i+3]*m;
        if(a+b)for(let j=i;j<i+3;j++)dst[j]=(src[j]*a+dst[j]*b)/(a+b);
        dst[i+3]=a+b;
      }
    }
    g.putImageData(frame,0,0);
  }
  function sprite(images,id,look){
    const {body}=look;
    const pose=images.get(url(sheets[id][0])),idle=images.get(front);
    if(!pose||!idle)return;
    const tag=id+"/"+body;
    if(pool.has(tag))return pool.get(tag);
    const view=portraits[id],standing=view&&sprite(images,view,look);
    if(view&&!standing)return;
    const [tile,g]=make(),gesture=effects.test(id),mid=id.endsWith("Mid");
    // A raised hand replaces the relaxed one all the way past the wrist.
    // Keep the neutral doll's legs, skirt hem and footwear for the whole clip.
    const join=gesture?[895,761,682,895][body]:1000;
    const draped=gesture&&(body===0||body===3);
    // Each contact is a complete drawing. In particular, the opposite foot
    // has its own arm swing and hem, with the sword and braid on their original side.
    part(g,pose,id,body,0,draped?1000:join);
    if(standing)registerStride(g,tile,standing,id,body);
    if(mid){
      // Suppress the semitransparent studio shadow in this transition plate.
      g.save();g.globalCompositeOperation="destination-in";
      for(let i=0;i<3;i++)g.drawImage(tile,-420,0,W,H);
      g.restore();
    }
    if(join<1000){
      if(body===1)part(g,idle,"front",body,join-2,1000);
      else{
        // Feather in the boot layer well below the fingertips. Both halves
        // share the same world scale; raised sleeves cannot leave extra hands.
        const fade=g.createLinearGradient(0,join-73,0,join);
        fade.addColorStop(0,"transparent");fade.addColorStop(1,"#000");
        const [mask,m]=make();
        m.fillStyle=fade;m.fillRect(-420,0,W,H);
        if(draped){
          // Keep the full sleeves and the outer hem from this gesture.
          const edges=m.createLinearGradient(-88,0,88,0);
          for(const [at,color] of [[0,"transparent"],[.16,"#000"],[.84,"#000"],[1,"transparent"]])
            edges.addColorStop(at,color);
          m.globalCompositeOperation="destination-in";m.fillStyle=edges;m.fillRect(-420,0,W,H);
        }
        g.save();g.globalCompositeOperation="destination-out";
        g.drawImage(mask,-420,0,W,H);g.restore();
        const [bottom,c]=make();
        part(c,idle,"front",body,join-73,H);
        c.globalCompositeOperation="destination-in";c.drawImage(mask,-420,0,W,H);
        g.save();g.globalCompositeOperation="lighter";g.drawImage(bottom,-420,0,W,H);g.restore();
      }
    }
    if(pool.size>=32)pool.delete(pool.keys().next().value);
    pool.set(tag,tile);return tile;
  }
  function draw(ctx,frame,look,state,size,images){
    const id=key(frame);
    // On a slow connection, hold the loaded view until the new contact
    // arrives. Don't turn towards the camera between two profile steps.
    const tile=sprite(images,id,look)||(portraits[id]&&sprite(images,portraits[id],look));
    if(!tile&&id!=="front"){
      const idle=sprite(images,"front",look);
      if(idle)ctx.drawImage(idle,-.42*size,-size,.84*size,size);
      return;
    }
    if(!tile)return;
    ctx.save();
    if(frame.flip)ctx.scale(-1,1);
    const height=heightFor(id);
    if(state.sleeping&&frame.restRow===4){
      ctx.translate(.66*size,-.465*size);ctx.rotate(-Math.PI/2);
    }else if(seated.has(id)){
      const depth=frame.restRow===5?.044:frame.restRow===2?.069:.11;
      const dx=frame.restRow===1?-.08:frame.restRow===0?-.04:0;
      ctx.translate(dx*size,(height/H-.527-depth)*size);
    }else if(state.sleeping)ctx.translate(0,.13*size);
    ctx.scale(size/H,size/H);ctx.translate(0,-height);
    if(!frame.bones)ctx.drawImage(tile,-W/2,0,W,H);
    else{
      // The sleeves are sewn to these full-length robes. Keep them on the
      // torso attachment instead of separating the skirt with an arm cut.
      const layer=(joint,d)=>{
        const b=frame.bones[joint],k=H/Rig.unit;
        ctx.save();ctx.translate((b.x-88)*k,b.y*k);ctx.rotate(b.angle);
        ctx.translate((88-b.bindX)*k,-b.bindY*k);ctx.clip(new Path2D(d));
        ctx.drawImage(tile,-420,0,W,H);ctx.restore();
      };
      layer("pelvis","M-420 338H420V1000H-420Z");
      layer("spine","M-420 145Q0 164 420 145V353H-420Z");
      layer("head","M-420 0H420V144Q0 198 -420 144Z");
    }
    ctx.restore();
  }
  return {draw,required,front,key,metrics,sheets};
});
