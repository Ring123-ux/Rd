/* Joint attachments for one fixed cotton doll. All layers including
   hands, shoes and the photo-derived colour mask share its atlas cell. */
(function(root,make){
  if(typeof module==="object"&&module.exports)module.exports=make(require("./doll-rig"));
  else root.DollSkins=make(root.DollRig);
})(typeof window==="object"?window:this,function(Rig){
  "use strict";
  const n=Rig.unit, paths=new Map(), cache=new Map();
  function path(d){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    return paths.get(d);
  }
  function paint(c,layer,mask){
    const {sheet,sx,sy,cell}=layer;
    if(mask){c.save();c.clip(path(mask))}
    c.drawImage(sheet,sx,sy,cell,cell,0,0,n,n);
    if(mask)c.restore();
  }
  const hair=[
    "M0 70H68L53 96Q38 108 42 132L38 149Q44 164 66 157V176H0Z M176 70H115L127 96Q142 110 142 132L146 149Q138 164 115 157V176H176Z",
    "",
    "M0 75H63Q42 103 43 125L38 153Q42 162 48 157V176H0Z M176 75H114Q134 103 134 125L140 153Q132 162 128 160V176H176Z",""
  ];
  const neck=[
    "M0 0H176V88L117 88Q89 95 62 88H0Z",
    "M0 0H176V84L119 84Q89 99 58 84H0Z",
    "M0 0H176V87L117 87Q90 98 59 87H0Z",
    "M0 0H176V86L120 86Q90 99 60 86H0Z"
  ];
  function front(frame,col){
    const wave=frame.key.startsWith("wink"),hands=frame.key.startsWith("wonder");
    const raised=wave&&frame.key!=="wink1";
    const reach=raised?"L108 86L127 65L147 72L142 96L114 113":wave?"L113 92L144 102L142 120L118 119":"";
    if(col===1||col===3)return "M58 91Q88 81 113 91"+reach+"L170 117V176H8V116Z";
    const top=hands?"M53 103L62 79L113 79L126 108":("M56 101L75 86H104"+(reach||"L121 101"));
    const boots=frame.key.startsWith("front")?"L117 157L127 176H54L60 157":"Q126 158 109 159L109 176H70L70 159Q55 158 47 152";
    if(col===0)return top+"Q145 127 124 128L139 149"+boots+"L45 151L57 128Q36 133 53 105Z";
    return top+"Q142 133 117 124L134 151"+boots+"L43 150L60 123Q37 131 55 105Z";
  }
  function masks(frame,col){
    const brown=col===0, braid=col===2, long=brown||braid;
    const key=frame.key,row=frame.restRow;
    if(row===4)return {
      head:"M0 0H103L100 79L79 109L72 140H0Z",
      tail:brown?"M65 0H176V90L122 85L98 94L89 80Z":braid?"M65 0H176V86L113 88L98 99Z":null,
      suit:"M76 107L99 89L149 83L176 104V176H74Z"
    };
    if(row===0||row===1||row===2){
      const edge=[[64,52,65,55],[77,54,80,55],[96,55,91,52]][row][col];
      const start=row===0?94:row===1?99:101;
      return {
        head:"M0 0H176V"+(start-2)+"Q108 "+(start+9)+" 60 "+start+"H0Z",
        tail:long?"M0 75H"+(edge+12)+"L"+edge+" 110L"+(edge-14)+" 176H0Z":null,
        suit:"M"+edge+" "+(start-7)+"H137L163 129L176 176H"+(long?edge-21:0)+"Z"
      };
    }
    if(row===5||key==="back"||key==="away"){
      const seated=row===5;
      return {
        head:brown?(seated?"M0 0H176V171H145L121 119L60 116L36 176H0Z":"M0 0H176V121L133 124Q91 144 40 126H0Z"):
          braid?"M0 0H176V141H123L111 96L68 96L53 143H0Z":seated?"M0 0H176V96H0Z":"M0 0H176V86H0Z",
        suit:long?(seated?"M63 90H113L141 176H35Z":"M68 79H108L120 120L137 139L122 153L115 176H59L56 154L40 140L60 121Z"):
          seated?"M58 88H117L176 127V176H0V127Z":"M52 81H121L176 117V176H0V120Z"
      };
    }
    if(["stepA","stepB","passing","side"].includes(key)){
      const edge=brown?83:80;
      return {
        tail:long?"M0 48H96L"+edge+" 88L68 121L65 149L42 161H0Z":null,
        head:"M0 0H176V78H125Q107 88 78 84L68 82H0Z",
        suit:long?"M91 80H125L161 105L167 176H39L44 148L73 141L82 121L78 106Z":
          "M77 80H119L164 111L176 176H17L22 124Z"
      };
    }
    if(key==="sit")return {
      head:"M0 0H176V89L122 87Q94 101 52 87L0 90Z",
      tail:long?"M0 56H60L50 125L30 150L62 166V176H0Z M176 55H116L128 124L151 153L120 166V176H176Z":null,
      suit:long?"M56 94L99 88L121 97L125 127L145 151L120 161L115 176H59L54 160L35 150L53 127Z":
        "M48 93L115 90L176 123V176H0V127Z"
    };
    return {head:neck[col],tail:hair[col],suit:front(frame,col)};
  }

  // A bone is a parent-space rotation about its bind pivot. Clip edges
  // overlap slightly so a sleeve stays attached through a bent elbow.
  function bind(c,bone,render){
    c.save();
    if(bone){
      c.translate(bone.x,bone.y);c.rotate(bone.angle);
      c.translate(-bone.bindX,-bone.bindY);
    }
    render();c.restore();
  }
  function articulate(c,bones,body){
    function attach(joint,d){bind(c,bones[joint],()=>paint(c,body,d))}
    attach("spine","M0 0H176V94H110L114 116L124 132H176V143H0V132H52L62 116L66 94H0Z");
    attach("pelvis","M0 139H176V151H0Z");
    for(const right of [false,true]){
      const s=right?"R":"L";
      const x=u=>right?176-u:u;
      attach("arm"+s,"M"+x(0)+" 94H"+x(68)+"L"+x(63)+" 114H"+x(0)+"Z");
      attach("elbow"+s,"M"+x(0)+" 110H"+x(64)+"L"+x(59)+" 121H"+x(0)+"Z");
      attach("hand"+s,"M"+x(0)+" 118H"+x(61)+"L"+x(53)+" 132H"+x(0)+"Z");
      const leg=(a,b)=>"M"+x(0)+" "+a+"H"+x(89)+"V"+b+"H"+x(0)+"Z";
      attach("thigh"+s,leg(150,154));
      attach("knee"+s,leg(153,159));
      attach("boot"+s,leg(158,176));
    }
  }
  function compose(c,frame,look,H,B){
    const face=masks(frame,look.body);
    const bones=frame.bones;
    if(face.tail)bind(c,bones?.spine,()=>paint(c,H,face.tail));
    if(!bones)paint(c,B);
    else articulate(c,bones,B);
    bind(c,bones?.head,()=>paint(c,H,face.head));
  }
  function garment(c,frame,look,B){
    const mask=masks(frame,look.body).suit;
    paint(c,B,mask);
    if(!/^#[\da-f]{6}$/i.test(look.color))return;
    const side=frame.restRow===4;
    const gradient=side?c.createLinearGradient(76,0,160,0):c.createLinearGradient(0,84,0,157);
    for(const [t,w] of [[0,"00"],[.18,"ab"],[.78,"ac"],[1,"00"]])gradient.addColorStop(t,look.color+w);
    c.save();c.globalCompositeOperation="source-atop";c.fillStyle=gradient;
    c.fillRect(0,0,n,n);c.restore();
  }
  function draw(ctx,frame,look,B,size){
    ctx.save();
    ctx.translate(-size/2,-size);
    ctx.scale(size/n,size/n);
    const id=[look.body,frame.key,frame.restRow,frame.step,look.color].join("/");
    const render=c=>{
      const suit=tile("suit/"+id,B,g=>garment(g,frame,look,B));
      compose(c,frame,look,B,{sheet:suit,cell:suit.width,sx:0,sy:0});
    };
    if(frame.bones)render(ctx);
    else{
      const image=tile(id,B,render);
      ctx.drawImage(image,0,0,n,n);
    }
    ctx.restore();
  }
  function tile(id,B,render){
    const old=cache.get(id);
    if(old&&old.b===B.sheet)return old.tile;
    const tile=document.createElement("canvas");
    tile.width=tile.height=Math.min(320,B.cell);
    const c=tile.getContext("2d");c.scale(tile.width/n,tile.height/n);
    render(c);
    if(cache.size>=64)cache.delete(cache.keys().next().value);
    cache.set(id,{tile,b:B.sheet});
    return tile;
  }
  return {draw,masks};
});
