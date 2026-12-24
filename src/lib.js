// ---- theme builder (pure functions, screen units: 1280x720, centre 0,0, y up) ----
const BTN={LR:["Online","L_BtnLR","RdtBtnLR","nso"],Noti:["News","L_BtnNoti","RdtBtnNtf","news"],Shop:["eShop","L_BtnShop","RdtBtnShop","shop"],Pvr:["Gallery","L_BtnPvr","RdtBtnPvr","album"],Splay:["GameShare","L_BtnSplay","RdtBtnSplay","share"],Ctrl:["Controllers","L_BtnCtrl","RdtBtnCtrl","controller"],Vgc:["Game cards","L_BtnVgc","RdtBtnVgc","card"],Set:["Settings","L_BtnSet","RdtBtnSet","settings"],Pow:["Power","L_BtnPow","RdtBtnPow","power"]};
const PICT={LR:["P_LR_00","P_LR_01"],Noti:["P_PictNtf_00","P_PictNtf_01"],Shop:["P_Pict"],Pvr:["P_Pict_00","P_PictMask","P_Pict_01","P_Color"],Splay:["P_Pict_00","P_Pict_01","P_Pict_02","P_Pict_03"],Ctrl:["P_Form","P_Stick","P_Y","P_X","P_A","P_B"],Vgc:["P_Pict_00","P_00","P_01"],Set:["P_Pict"],Pow:["P_Pict_00","P_Pict_01"]};
const ALL=Object.keys(BTN);
const MENU={home:["Home","ResidentMenu.szs"],lock:["Lock screen","Entrance.szs"],apps:["All software","Flaunch.szs"],set:["Settings","Set.szs"],user:["User page","MyPage.szs"],psl:["Player select","Psl.szs"],news:["News","Notification.szs"]};
const MK=Object.keys(MENU);
const DEF={name:"My home theme",font:"none",fontN:"",base:"Carousel",menus:["home"],
  // home: games
  mode:"scroll",count:12,tile:148,grow:1.4,pitch:270,py:185,cols:7,rows:2,stagger:true,gx:0,gy:40,round:35,titles:true,
  // home: selected effect
  pop:false,spd:10,lift:0,oth:100,
  // home: buttons
  on:["Pvr","Ctrl","Set","Pow"],order:["Set","Pvr","Ctrl","Pow","LR","Noti","Shop","Splay","Vgc"],dir:"row",size:100,gap:108,sx:0,sy:-186,
  bst:"default",bc:"#1d474b",ba:100,icon:false,icc:"#ffffff",each:false,...Object.fromEntries(ALL.flatMap(b=>[["ic_"+b,"#ffffff"],["bc_"+b,"#1d474b"]])),pack:"system",lblB:true,fst:"circle",til:0,fpos:Array.from({length:13},(_,i)=>[i<12?-500+i*90:580,40,1]),bpos:ALL.map((_,i)=>[(i-4)*108,0]),bnd:120,bsp:900,op:"none",apOp:"none",apTl:0,apTa:100,pgO:false,pbO:false,ptO:false,pcol:"#000000",pal:45,prn:60,ppd:18,form:"grid",hbig:210,z:["g","s","u","c"],hT:true,hW:true,hB:true,hsz:100,hudC:false,hudK:"#ffffff",usz:100,ugap:72,udir:"row",tsz:100,tgap:0,bgr:100,bli:0,bpop:false,bani:"none",nx:-446,ny:36,ns:100,apHx:0,apHy:0,apE:true,apBx:true,apTc:false,apTb:"#123a3e",apTt:"#5ff0de",apTr:12,apNs:100,apTU:false,puC:false,puK:"#123a3e",puB:"#1f6f78",puR:10,bend:140,fcx:0,fcs:100,ani:"none",apA:"none",apP:false,apO:100,apC:100,apD:"mid",apF:"rows",apB2:80,apY:0,fls:100,flg:0,fci:false,fcc:"#ffffff",
  // home: top and bottom
  users:true,ux:-590,uy:290,lblU:true,clock:true,cx:575,cy:290,par:true,fl:true,fc:true,fh:true,
  // shared colours
  cur:false,c1:"#5ff0de",c2:"#0a9fb0",cw:5,curR:0,ttl:false,tc:"#18bdff",
  // wallpaper
  wall:"none",w1:"#0d2b2e",w2:"#ff6b4a",dim:20,b_lock:"same",b_apps:"same",b_set:"same",b_user:"same",b_psl:"same",b_news:"same",
  // other menus
  lks:"house",lkc:"#ffffff",lkN:true,lkC:true,lkH:true,lkB:true,lkT:true,lx:180,ly:14,ls:100,ltx:575,lty:296,lts:100,lrx:180,lry:-286,lrs:100,lkD:false,lds:100,lkP:"with",ldx:180,ldy:-286,lkA:false,
  apH:true,apL:true,apS:true,apB:true,apI:true,apT:true,apR:0,apZ:100,apG:100,
  stH:true,stL:true,stD:true,stB:true,stP:true,hl:false,hc:"#1d474b",hr:0,
  usH:true,usL:true,usD:true,usP:true,usR:0,
  psH:true,psL:true,psP:"default",nwH:true,nwL:true};
const HUD=19; // on the lock screen the clock text ends this far left of its anchor; on the home menu it is 9
const icol=(S,b)=>S.each?S["ic_"+b]:S.icc,bcol=(S,b)=>S.each?S["bc_"+b]:S.bc;
const v3z=a=>({X:0,Y:0,Z:a}),r4=x=>Math.round(x*1e4)/1e4, v3=(x,y)=>({X:r4(x),Y:r4(y),Z:0}), v2=(x,y=x)=>({X:r4(x),Y:r4(y)});
const bgr=(h,a=255)=>(Math.round(a).toString(16).padStart(2,"0")+h.slice(5,7)+h.slice(3,5)+h.slice(1,3)).toUpperCase(); // the menu stores colours as alpha, blue, green, red
const us=(PropName,type,...v)=>({PropName,PropValues:v.map(String),type}), CW0=us("C_W",1,0,0,0,0), CB0=us("C_B",1,0,0,0,0);
const tint=(h,a)=>{const c=bgr(h,a);return{ColorTL:c,ColorTR:c,ColorBL:c,ColorBR:c,UsdPatches:[CW0]}}, off={Visible:false};
const rad=v=>({UsdPatches:[us("S_RoundRadius",2,v)]});
class Files{constructor(){this.m=new Map()}
  f(n){if(!this.m.has(n))this.m.set(n,{FileName:"blyt/"+n+".bflyt",Patches:[]});return this.m.get(n)}
  put(n,pane,o){const l=this.f(n).Patches,p=l.find(p=>p.PaneName===pane);if(!p){l.push({PaneName:pane,...o});return}
    const u=[...(p.UsdPatches||[]).filter(a=>!(o.UsdPatches||[]).some(b=>b.PropName===a.PropName)),...(o.UsdPatches||[])];Object.assign(p,o);if(u.length)p.UsdPatches=u}
  hide(n,...p){for(const x of p)this.put(n,x,off)}
  list(){return[...this.m.values()]}}
// real spacing after limits: icons may not overlap, and a scrolling row may not exceed the system's own 270 step
// icons always draw in list order, so a selected one that reached its neighbour would slide under it: leave room for the growth and the outline
const oneRow=S=>S.mode==="scroll"&&S.count<12; // a shorter row stays still on one screen, because the system still scrolls as if all 12 were there
// squares leaning the same way need 1/cos of the lean between them, and reach cos+sin of it sideways
const lean=a=>{const r=Math.abs(a)*Math.PI/180;return{f:1/Math.cos(r),e:Math.cos(r)+Math.sin(r)}};
// a wiggling icon needs 5% more room for its corners
const tilt=k=>k==="wiggle"?1.05:1;
// Featured: a row of small games, and the selected one rises above it as a big cover. (A size set on one single game is ignored by the console; only the selected one can differ.)
const hero=S=>S.mode==="fixed"&&S.form==="hero";
// the design with the growth and lift that Featured works out for itself
const real=S=>{if(!hero(S))return S;const t=fit(S).tile,g=S.hbig/100;return{...S,grow:g,lift:t*lean(S.til).e*(1+g)/2+20}};
// shapes other than rows. Spacing is one step between neighbours along the shape.
const shaped=S=>S.mode==="fixed"&&S.form!=="grid";
// n points evenly round an oval a times as wide as tall, clockwise from the top, neighbours at least 1 apart.
// Two neighbours lying exactly on a diagonal give the Switch no clear direction from one to the other, so the start is turned a little to keep every pair off it
const RINGS={};
function ringPts(n,a){const id=n+"|"+a;if(RINGS[id])return RINGS[id];const M=1440,len=[0],P=i=>{const t=2*Math.PI*i/M;return[a*Math.sin(t),Math.cos(t)]};
  for(let i=1;i<=M;i++){const p=P(i-1),q=P(i);len.push(len[i-1]+Math.hypot(q[0]-p[0],q[1]-p[1]))}
  const L=len[M],on=d=>{d=(d%L+L)%L;let i=len.findIndex(v=>v>=d);i=Math.max(1,i);return P(i-1+(d-len[i-1])/(len[i]-len[i-1]))};let best=null;
  for(let s=-12;s<=12;s++){let pts=Array.from({length:n},(_,i)=>on(L*(i+s/25)/n)),m=1e9,tan=0;
    pts.forEach((p,i)=>{const q=pts[(i+1)%n],x=Math.abs(q[0]-p[0]),y=Math.abs(q[1]-p[1]);m=Math.min(m,Math.hypot(x,y));tan=Math.max(tan,Math.min(x,y)/Math.max(x,y))});
    if(n===2)tan=0;const score=tan+Math.abs(s)*.0005;if(!best||score<best.score)best={score,tan,pts:pts.map(p=>[p[0]/m,p[1]/m])}}
  return RINGS[id]=best}
function shapePts(S,f){const n=S.count+1,c=f.pitch;if(S.form==="free")return[...S.fpos.slice(0,S.count).map(p=>[p[0],p[1],1]),[...S.fpos[12]]];if(S.form==="hero")return Array.from({length:n},(_,i)=>[(i-(n-1)/2)*c,0]);if(S.form==="circle"||S.form==="oval")return ringPts(n,S.form==="oval"?1.8:1).pts.map(p=>[p[0]*c,p[1]*c]);
  const u=Array.from({length:n},(_,i)=>i/(n-1)-.5),h={arc:v=>1-8*v*v,wave:v=>Math.sin(2*Math.PI*v*1.5),stairs:v=>2*v}[S.form],y=u.map(h);let step=0;for(let i=1;i<n;i++)step=Math.max(step,Math.abs(y[i]-y[i-1]));
  const top=y.reduce((a,b)=>Math.max(a,b)),low=y.reduce((a,b)=>Math.min(a,b)),k=Math.sign(S.bend)*Math.min(Math.abs(S.bend)/2,.6*c/Math.max(step,1e-9));return u.map((v,i)=>[v*(n-1)*c,(y[i]-(top+low)/2)*k])}
// the invisible box around each game decides what is next to what: neighbours must not overlap
function hitBox(S,f){const b=f.tile*264/256;if(!shaped(S))return b;const p=slots(S);let m=b;for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)m=Math.min(m,.98*Math.max(Math.abs(p[i][0]-p[j][0]),Math.abs(p[i][1]-p[j][1])));return Math.max(24,m)}
function fit(S){const scroll=S.mode==="scroll",ln=lean(S.til),half=(1+S.grow*tilt(S.ani))/2*ln.f,need=t=>Math.max(t*1.05*ln.f,t*half+S.cw),wide=S.grow*ln.e;
  if(S.mode==="fixed"&&S.form==="free")return{tile:S.tile,pitch:S.pitch,py:S.py};
  if(hero(S)){const g=S.hbig/100,n=S.count;let t=S.tile,c;for(;t>40;t--){const low=t*1.05*ln.f;c=Math.max(low,Math.min(S.pitch,(1268-t*g*ln.e*tilt(S.ani))/n));if(n*c/2+t*g*ln.e*tilt(S.ani)/2<=636&&t*ln.e*(1+g)+20<=470)break}return{tile:t,pitch:c,py:c}}
  if(oneRow(S)){const n=S.count,tile=Math.min(S.tile,256,(1240-n*S.cw)/(n*Math.max(half,1.05*ln.f)+wide));return{tile,pitch:Math.max(need(tile),Math.min(S.pitch,(1240-tile*wide)/n)),py:S.py}}
  if(shaped(S)){const n=S.count,ring=S.form==="circle"||S.form==="oval",at=t=>Math.min(Math.max(need(t),1.4*t),Math.max(need(t),S.pitch));let t=S.tile,c;
    for(;t>40;t-=1){c=at(t);if(ring){const P=ringPts(n+1,S.form==="oval"?1.8:1).pts,w=k=>{const v=P.map(p=>p[k]*c);return Math.max(...v)-Math.min(...v)+t*wide};if(w(0)<=1240&&w(1)<=590)break}
      else{if(n*need(t)+t*wide>1240)continue;c=Math.min(c,(1240-t*wide)/n);break}}
    return{tile:t,pitch:c,py:S.py}}
  if(!scroll&&S.til){const an=S.til*Math.PI/180,far=(x,y)=>Math.max(Math.abs(x*Math.cos(an)+y*Math.sin(an)),Math.abs(y*Math.cos(an)-x*Math.sin(an)));const nc=Math.min(S.cols,S.count+1),nr=Math.min(S.rows,Math.ceil((S.count+1)/nc)),cap=(v,n,t,m)=>n>1?Math.min(v,(m-t*wide)/(n-1)):v;let t=S.tile,x,y;for(;t>40;t--){x=cap(Math.max(S.pitch,need(t)),nc,t,1240);y=cap(Math.max(S.py,need(t)),nr,t,560);if(x>=need(t)&&y>=need(t)&&(!S.stagger||nr<2||[-1,1].every(s=>far(x/2*s,y)>=t*(1+S.grow*tilt(S.ani))/2+S.cw)))break}return{tile:t,pitch:x,py:y}}
  const tile=scroll?Math.min(S.tile,256,(270-S.cw)/half):S.tile,min=need(tile);
  return {tile,pitch:scroll?Math.min(270,Math.max(S.pitch,min)):Math.max(S.pitch,min),py:Math.max(S.py,min)}}
// how far the games may move sideways before the first or last one leaves the screen; a scrolling row starts and stops 412 (times its scale) from its middle
const room=S=>{if(S.mode==="fixed")return 400;const f=fit(S),w=(oneRow(S)?S.count*f.pitch/2:412*f.pitch/270)+f.tile*S.grow/2;return Math.max(2,2*Math.floor((630-w)/2))};
const gX=S=>{const r=room(S);return Math.min(r,Math.max(-r,S.gx))};
// the all games button at its own size: a circle 160 across, with a symbol 60 across inside. Drawn at 85% of a game.
// The gap is measured to what you can see (circle, or just the symbol), and never lets an outline reach the neighbour
const FLC=160,ALLG=.85;
function flc(S,f){if(hero(S))S={...S,grow:1};const k=ALLG*f.tile/FLC*(shaped(S)?Math.min(100,S.fls):S.fls)/100,c=S.fst==="circle",w=(c?FLC:60)*k,ring=(c?FLC:100)*k,
  g=oneRow(S)||shaped(S)?Math.min(S.flg,Math.max(0,1240-S.count*f.pitch-f.tile*S.grow)):S.flg,
  e=lean(S.til).e,d=Math.max(f.pitch-f.tile/2+w/2+g,f.tile*e/2+ring/2+S.cw,f.tile*e*S.grow*tilt(S.ani)/2+w/2+S.cw);return{k,w,ring,tuck:f.pitch-d}}
// fixed layouts: list of [x,y]; the last one is the all games button
function slots(S){const f=fit(S),rows=[];if(oneRow(S))S={...S,cols:S.count+1,rows:1,stagger:false,gx:gX(S)};let left=S.count+1;
  if(shaped(S)){const own=S.form==="free",out=shapePts(S,f).map(p=>[p[0]+(own?0:S.gx),p[1]+(own?0:S.gy),p[2]||1]),a=flc(S,f);if(["arc","wave","stairs","hero"].includes(S.form)){out[out.length-1][0]-=a.tuck;for(const p of out)p[0]+=(a.tuck+(f.tile-a.w)/2)/2}return out}
  for(let r=0;r<S.rows&&left>0;r++){const n=Math.min(left,Math.max(1,S.cols-(S.stagger&&r%2?1:0)));rows.push(n);left-=n}
  const out=[];rows.forEach((n,r)=>{for(let c=0;c<n;c++)out.push([S.gx+(c-(n-1)/2)*f.pitch,S.gy+((rows.length-1)/2-r)*f.py])});
  const a=flc(S,f);if(rows[rows.length-1]>1)out[out.length-1][0]-=a.tuck;if(rows.length===1)for(const p of out)p[0]+=(a.tuck+(f.tile-a.w)/2)/2;return out}
// the all games button's own box. Left as the console ships it (160), pressing right on it goes round to the first game: checked on a real Switch.
// Only where that would run into a neighbour (and get a game skipped) is it cut down, and no further than needed
function flcBox(S,f){const P=slots(S),n=P.length-1,a=P[n],b=hitBox(S,f),far=(x,y)=>1.96*Math.max(Math.abs(x-a[0]),Math.abs(y-a[1]));let m=FLC;for(let i=0;i<n;i++){const d=far(P[i][0],P[i][1]);m=Math.min(m,d/.98-b)}for(const q of buttons(S))m=Math.min(m,far(S.sx+q.x,S.sy+q.y)-80);return Math.max(24,Math.floor(m))}
// the profile icons (three in the preview, up to eight on the console) and the status bar as boxes: left, bottom, right, top
const uBox=S=>{const k=S.usz/100,long=(2*S.ugap+56)*k,col=S.udir==="col";return[S.ux,S.uy+28*k-(col?long:56*k),S.ux+(col?56*k:long),S.uy+28*k]};
// with one hidden, how far the Wi-Fi and the time slide over, and how wide the whole thing is
const hudGap=S=>{const w=S.hB?0:122;return{w,t:w+(S.hW?0:39)}},hudW=S=>{const g=hudGap(S);return S.hT?270-g.t:S.hW?151-g.w:S.hB?103:20};
const cBox=S=>{const k=S.hsz/100;return[S.cx-hudW(S)*k,S.cy-14*k,S.cx,S.cy+14*k]};
function buttons(S){const a=S.order.filter(b=>S.on.includes(b));
  const n=a.length,put=P=>a.map((b,i)=>({b,x:P[i][0],y:P[i][1]}));
  if(S.dir==="free")return put(a.map(b=>S.bpos[ALL.indexOf(b)]));
  if(S.dir==="ring"&&n>2)return put(ringPts(n,1).pts.map(p=>[p[0]*S.gap,p[1]*S.gap]));
  if(S.dir==="arc"&&n>2)return put(a.map((_,i)=>{const u=i/(n-1)-.5;return[(i-(n-1)/2)*S.gap,(.5-4*u*u)*S.bnd]}));
  if(S.dir==="split"&&n>1){const l=Math.ceil(n/2),r=n-l;return put(a.map((_,i)=>[i<l?-S.bsp/2+(i-(l-1)/2)*S.gap:S.bsp/2+(i-l-(r-1)/2)*S.gap,0]))}
  return a.map((b,i)=>{const d=(i-(a.length-1)/2)*S.gap;return {b,x:S.dir==="col"?0:d,y:S.dir==="col"?-d:0}})}
// rounded bars. Each is a spare part of the menu, stretched: the parental controls badge can sit behind the games, a hidden News or Online button behind the rest
function panels(S){const out=[],r=43*S.size/100,add=(id,x0,y0,x1,y1,pane)=>out.push({id,pane,x:(x0+x1)/2,y:(y0+y1)/2,w:x1-x0+2*S.ppd,h:y1-y0+2*S.ppd});
  if(S.pgO){const f=fit(S);if(hero(S))S={...S,grow:1,lift:0};const g=f.tile*S.grow*lean(S.til).e/2;if(S.mode==="scroll"&&!oneRow(S))add("g",-700,S.gy-g,700,S.gy+g+S.lift,"lock");else{const P=slots(S),e=i=>[Math.min(...P.map(p=>p[i]-g*(p[2]||1))),Math.max(...P.map(p=>p[i]+g*(p[2]||1)))],x=e(0),y=e(1);add("g",x[0],y[0],x[1],y[1]+S.lift,"lock")}}
  const spare=["Noti","LR"].filter(b=>!S.on.includes(b)),B=buttons(S);
  if(S.pbO&&B.length&&spare.length)add("b",S.sx+Math.min(...B.map(b=>b.x))-r,S.sy+Math.min(...B.map(b=>b.y))-r,S.sx+Math.max(...B.map(b=>b.x))+r,S.sy+Math.max(...B.map(b=>b.y))+r,spare.shift());
  const T=[];if(S.users)T.push(uBox(S));if(S.clock)T.push(cBox(S));
  if(S.ptO&&T.length&&spare.length)add("t",Math.min(...T.map(a=>a[0])),Math.min(...T.map(a=>a[1])),Math.max(...T.map(a=>a[2])),Math.max(...T.map(a=>a[3])),spare.shift());
  return out.map(p=>({...p,r:Math.min(p.w,p.h)/2*S.prn/100}))}
const key=k=>({Index:0,KeyFrames:k.map(([Frame,Value,Blend])=>({Frame,Value,Blend})),DataType:2,FLEUUnknownInt:0,FLEUEntryName:""});
const ease=(a,b,f,pop)=>pop?[[0,a,2.6*(b-a)/f],[Math.round(f*.55),b+(b-a)*.28,0],[f,b,0]]:[[0,a,2*(b-a)/f],[f,b,0]];
// motion while an icon stays selected, after the f frames it takes to grow. Runs for a minute, then rests; not looped, so the growing part never repeats
const IDLE=3600;
function idle(kind,scale,b,f,z=0){const each=(n,fn)=>Array.from({length:Math.floor((IDLE-f-n)/n)},(_,i)=>fn(f+i*n,i)).flat();
  if(kind==="pulse"){const k=[...scale,...each(100,t=>[[t+50,b*.94,0],[t+100,b,0]])];return[[6,k],[7,k]]}
  const s=[[6,scale],[7,scale]];
  if(kind==="wiggle")s.push([5,[[0,z,0],[f,z,0],...each(120,t=>[[t+8,z+3,0],[t+20,z-3,0],[t+32,z+3,0],[t+40,z,0],[t+120,z,0]])]]);
  if(kind==="flip")s.push([4,[[0,0,0],[f,0,0],...each(200,(t,i)=>[[t+60,360*i,0],[t+140,360*(i+1),0],[t+200,360*(i+1),0]])]]);
  return s}
const calm=(kind,z=0)=>kind==="wiggle"?[[5,[[0,z,0]]]]:kind==="flip"?[[4,[[0,0,0]]]]:[];
function anim(file,name,order,frames,tail,tags,group="Creator_Focus",bind=0){return {FileName:`anim/${file}_${name}.bflan`,AnimJson:JSON.stringify({LittleEndian:true,Version:150994944,
  pat1:{AnimationOrder:order,Name:name,ChildBinding:bind,Groups:[group],Unk_StartOfFile:0,Unk_EndOfFile:0,Unk_EndOfHeader:tail},
  pai1:{FrameSize:frames,Flags:0,Textures:[],Entries:tags.map(([Name,...t])=>({Name,Target:0,Tags:t.map(([TagType,e])=>({Unknown:0,TagType,Entries:e.map(([t,k])=>({...key(k),...(TagType==="FLVI"?{DataType:1}:{}),AnimationTarget:t}))})),UnkwnownData:""}))}})}}
// the button for downloading games again. An animation switches it (and T_Empty) back on, so that has to be replaced; this one follows a published theme key for key
const NOSHOP=anim("FlcCntMain","Type",6,1,"AAEAAAAAAA==",[["L_ReDL",["FLPA",[[1,[[0,-108,0],[1,-108,0],[1,-320,0]]]]],["FLVI",[[0,[[0,0,0]]]]]],["T_Empty",["FLVI",[[0,[[0,0,0],[1,0,0]]]]]]],"G_Type");
// how the home menu comes in: first time, back from a game, back from a system page. Timings follow a published theme
const OPEN=[["Enter",0,"/wAAAAAAAA==",206,6,3,17,24,1],["GameOut",10,"AOgAAAAAAA==",220,0,1.5,10,14,.6],["SystemAppletOut",8,"AVsBAAAAAA==",64,0,2,13,18,.7]];
function opening(S,F,yGames,lock){if(S.op==="none")return[];const parts=[];if(S.users)parts.push(["N_MyPage",S.uy]);if(S.clock)parts.push(["L_Hud",S.cy]);parts.push(["N_GameRoot",yGames]);if(lock!=null)parts.push(["L_ChildLock",lock]);if(S.on.length)parts.push(["N_System",S.sy]);
  const each=S.op==="rise"||S.op==="drop",by=S.op==="rise"?-44:44;F.f("RdtBase").AddGroups=[{GroupName:"Creator_Open",Panes:["N_Root","L_BgNml",...parts.map(p=>p[0])]}];
  return OPEN.map(([name,order,tail,bind,st,step,fa,mo,k])=>{const lin=(a,t,d,b)=>[[t,a,1.4*(b-a)/d],[t+d,b,0]],alpha=(t,d)=>["FLVC",[[16,lin(0,t,d,255)]]],root=[];let end=st+mo;
    if(S.op==="pop"){const s=[[st,1-.16*k,.02],[st+mo*.6,1+.02*k,0],[st+mo,1,0]];root.push([6,s],[7,s])}else{const one=[[0,1,0]];root.push([6,one],[7,one])}
    if(S.op==="slide")root.push([0,lin(320*k,st,mo,0)]);
    const e=[["N_Root",["FLPA",root],alpha(st,fa*.7)],["L_BgNml",["FLVC",[[16,[[0,255,0]]]]]]];
    if(each)parts.forEach(([p,y],i)=>{const t=st+step*i,m=y+by*k;end=Math.max(end,t+mo);e.push([p,alpha(t,fa),["FLPA",[[1,[[t,m,1.6*(y-m)/mo],[t+mo*.75,y-(m-y)*.05,0],[t+mo,y,0]]]]]])});
    return anim("RdtBase",name,order,Math.ceil(end)+4,tail,e,"Creator_Open",bind)})}
// lock screen transitions: [pane, target, [tag, what it animates, data type, keyframes]...]
function lockAnim(name,order,frames,tail,ents){return {FileName:`anim/EntMain_${name}.bflan`,AnimJson:JSON.stringify({LittleEndian:true,Version:150994944,
  pat1:{AnimationOrder:order,Name:name,ChildBinding:0,Groups:["Creator_Lock"],Unk_StartOfFile:0,Unk_EndOfFile:0,Unk_EndOfHeader:tail},
  pai1:{FrameSize:frames,Flags:0,Textures:[],Entries:ents.map(([Name,Target,...t])=>({Name,Target,Tags:t.map(([TagType,at,dt,k])=>({Unknown:0,TagType,Entries:[{...key(k),AnimationTarget:at,DataType:dt}]})),UnkwnownData:""}))}})}}
const RING={in:["P_InnerCursor",["FLVC",[[16,[[0,0,255],[1,255,0]]]]]],out:["P_InnerCursor",["FLVC",[[16,[[0,255,-85],[3,0,0]]]]]]};
// selected-item outline, shared by every menu
function cursor(F,S,r){
  if(r!=null)for(const p of ["P_Main","P_Grow"])F.put("Cursor3",p,rad(r));
  if(S.cw!==5)for(const p of ["P_Main","P_Grow"])F.put("Cursor3",p,{UsdPatches:[us("S_BorderSize",2,S.cw)]});
  if(S.cur){const f=F.f("Cursor3");for(const p of ["P_Main","P_Grow"])F.put("Cursor3",p,{UsdPatches:[us("S_BorderColorSelect0",1,0),us("S_BorderColor0",2,0,0,0,0),CB0,CW0]});
    f.Materials=[{MaterialName:"P_Main",ForegroundColor:bgr(S.c2,0),BackgroundColor:bgr(S.c1)},{MaterialName:"P_Grow",ForegroundColor:bgr(S.c2,0),BackgroundColor:bgr(S.c1)}]}}
const pct=(v,k)=>v>=100?99999:Math.round(k*v);
const wrap=(S,target,F,anims,id,extra)=>({PatchName:S.name,AuthorName:"Custom",TargetName:target,ID:"custom_creator_"+id,...extra,TargetFirmware:2000,Files:F.list(),Anims:anims});
function makeHome(S,id){S=real(S);
  const pn=panels(S),lp=pn.find(p=>p.pane==="lock"),f=fit(S),scroll=S.mode==="scroll"&&!oneRow(S),F=new Files(),B="RdtBase",I="RdtBtnIconGame";let small,big,unit;
  if(scroll){ // the system's own scrolling is kept: the icon slots stay untouched, and the window shrinks by the same factor as the row so both keep the proportions the system expects
    const s=f.pitch/270,X=gX(S); unit=s; small=f.tile/(256*s); big=small*S.grow;
    if(s!==1||S.gy!==40||X){F.put(B,"N_GameRoot",{Position:v3(X,S.gy),Scale:v2(s)});for(const w of["N_ScrollArea","N_ScrollWindow"])F.put(B,w,{Position:v3(X,S.gy),...(s!==1?{Scale:v2(s)}:{})})}
    F.put(I,"N_Tip",{Position:v3(0,128*big*lean(S.til).e+28+(S.lift+S.tgap+14*(S.tsz/100-1))/s),Scale:v2(Math.min(1.4,1/s)*S.tsz/100)}); F.put(B,"L_BtnFlc",{Scale:v2(flc(S,f).k/s)});F.put(B,"N_Icon_12",{Position:v3(2830-flc(S,f).tuck/s,0)});
  }else{ // fixed icons: the community recipe for firmware 8 and later
    const p=f.tile/256,sl=slots(S),n=sl.length-1,ys=sl.map(a=>a[1]),h=Math.max(322,Math.max(...ys)-Math.min(...ys)+f.tile*(hero(S)?1:S.grow)),my=S.form==="free"&&shaped(S)?(Math.max(...ys)+Math.min(...ys))/2:S.gy; unit=p; small=1; big=S.grow;
    F.put(I,"RootPane",{Scale:v2(p)}); F.put(I,"B_Hit",{Scale:{X:+(1/p).toFixed(6),Y:+(1/p).toFixed(6)},Size:v2(shaped(S)?hitBox(S,f):264*p)});
    F.put(I,"N_Tip",{Position:v3(0,128*big*lean(S.til).e+(26+S.lift+S.tgap+14*(S.tsz/100-1))/p),Scale:v2(Math.min(2.4,.9/p)*S.tsz/100)});
    F.put(B,"N_ScrollArea",{Position:v3(0,my),Scale:v2(1),Size:v2(1300,h)}); F.put(B,"N_ScrollWindow",{Position:v3(0,my),Scale:v2(1),Size:v2(100000,h)});
    F.put(B,"N_GameRoot",{Position:v3(...sl[0]),Scale:{X:.00001,Y:1}}); F.put(B,"N_Game",{Position:v3(0,0),Scale:{X:100000,Y:1}});
    for(let i=0;i<13;i++){const a=i===12?sl[n]:i<n?sl[i]:null;F.put(B,"N_Icon_"+String(i).padStart(2,"0"),{Position:a?v3(a[0]-sl[0][0],a[1]-sl[0][1]):v3(1,99999),...(a?{}:{Visible:false}),...(i===12&&(a[2]||1)!==1?{Scale:v2(a[2])}:{})})}
    F.put(B,"L_BtnFlc",{Scale:v2(flc(S,f).k)});
  }
  F.put(I,"N_Root",{Scale:v2(small),...(S.til?{Rotation:v3z(S.til)}:{})}); F.hide(I,"P_InnerCursor"); if(!S.titles)F.hide(I,"L_Balloon");
  const r=pct(S.round,1.28),cur=S.round<=0?-100:r;
  for(const n of ["P_BtnBase","P_Blank","P_BtnDecideKey","P_BtnTouch","P_InnerCursor","P_EffectDecide"])F.put(I,n,rad(r));
  F.put(I,"P_IconGame",rad(S.round>=100?r:Math.max(0,r-2))); F.put(I,"N_BtnFocusKey",rad(cur));
  F.f(I).AddGroups=[{GroupName:"Creator_Focus",Panes:["N_Root","P_InnerCursor",...(S.oth<100?["P_IconGame"]:[])]}];
  F.hide(B,"L_BtnChangeUser");
  const k=S.size/100; F.put(B,"N_System",{Position:v3(S.sx,S.sy),Scale:v2(k)});
  for(const b of ALL)if(!S.on.includes(b))F.put(B,BTN[b][1],{Position:v3(0,5000),Visible:false}); // some buttons ignore Visible, so they also leave the screen
  for(const b of buttons(S))F.put(B,BTN[b.b][1],{Position:v3(b.x/k,b.y/k),Visible:true});
  for(const b of S.on){const n=BTN[b][2];if(S.bst==="none")F.hide(n,"P_PictBase");if(S.bst==="color")F.put(n,"P_PictBase",tint(bcol(S,b),S.ba*2.55));
    if(!S.lblB)F.hide(n,"L_Balloon");if(S.icon){for(const p of PICT[b])F.put(n,p,tint(icol(S,b)));F.f(n).Materials=PICT[b].map(MaterialName=>({MaterialName,BackgroundColor:"FFFFFFFF"}))}} // without the white material colour the tint comes out black
  const front=[];
  for(const p of pn){const col={...tint(S.pcol,S.pal*2.55)},look=(q,x,y)=>({Position:v3(x,y),Size:v2(p.w/q,p.h/q),Visible:true,...col,UsdPatches:[CW0,us("S_RoundRadius",2,r4(p.r/q))]});
    if(p.pane==="lock"){const L="RdtBtnChildLock",no=bgr("#ffffff",0);front.push("L_ChildLock");F.put(B,"L_ChildLock",{Position:v3(p.x,p.y),Visible:true});F.put(L,"P_BaseOn",look(1,0,0));for(const q of["P_BaseIco","P_BaseIcoOutline","P_IcoPclOn"])F.put(L,q,{ColorTL:no,ColorTR:no,ColorBL:no,ColorBR:no});F.hide(L,"N_CntR","L_Balloon");F.put(L,"B_Hit",{Size:v2(0)});F.f(L).Materials=[{MaterialName:"P_BaseOn",BackgroundColor:"FFFFFFFF"}]}
    else{const n=BTN[p.pane][2];front.push(BTN[p.pane][1]);F.put(B,BTN[p.pane][1],{Position:v3(0,5000),Visible:true});F.put(n,"P_PictBase",look(k,(p.x-S.sx)/k,(p.y-S.sy)/k-5000));F.hide(n,...PICT[p.pane],"P_BtnDecideKey","P_BtnTouch","P_Effect","N_BtnFocusKey","N_Tip","L_New");F.put(n,"B_Hit",{Size:v2(4)});F.f(n).Materials=[{MaterialName:"P_PictBase",BackgroundColor:"FFFFFFFF"}]}}
  // each name goes to the very back in turn, so the list runs from the front layer to the back one. Only written when the order was changed
  if(S.z.join()!==DEF.z.join())front.unshift(...[...S.z].reverse().map(g=>({g:"N_GameRoot",s:"N_System",u:"N_MyPage",c:"L_Hud"})[g]));
  // the console spaces the time, Wi-Fi and battery itself. Seen on a real Switch: moving N_Signal up hides the Wi-Fi but keeps its space, changing its width does nothing,
  // and moving the RootPane inside each part is ignored. So hidden parts go up off the screen, and what's inside the others (L_Time, L_Signal) slides over the space
  if(S.clock&&!(S.hT&&S.hW&&S.hB)){const g=hudGap(S),up=v3(0,2000);if(!S.hT)F.put("Hud","L_Time",{Position:up});else if(g.t)F.put("Hud","L_Time",{Position:v3(g.t,0)});
    if(!S.hW)F.put("Hud","N_Signal",{Position:up});else if(g.w)F.put("Hud","L_Signal",{Position:v3(g.w,0)});if(!S.hB)for(const p of["L_BatteryConsole","N_BatteryNum"])F.put("Hud",p,{Position:up})}
  if(front.length)F.f(B).PullFrontPanes=front; // drawn first, so behind everything
  const A="RdtBtnFullLauncher",dots=[0,1,2,3].map(i=>"P_Pict_0"+i);
  if(S.fst!=="circle"){F.hide(A,"P_PictBase");for(const p of["N_BtnFocusKey","P_Effect","P_BtnDecideKey","P_BtnTouch"])F.put(A,p,{Size:v2(100),...rad(50)})}
  {const a=flc(S,f),q=scroll?f.pitch/270:1; // same rule as the all software boxes: its own size has to match what is on screen
    if(!scroll){const z=flcBox(S,f);if(z<FLC)F.put(A,"B_Hit",{Scale:v2(+(1/a.k).toFixed(6)),Size:v2(z)})}
    else if(S.fst!=="circle")F.put(A,"B_Hit",{Scale:v2(+(q/a.k).toFixed(6)),Size:v2(a.ring/q)})}
  if(S.fst==="dots"){dots.slice(0,3).forEach((p,i)=>F.put(A,p,{Position:v3(22*(i-1),0),Size:v2(16),...rad(20)}));F.hide(A,"P_Pict_03",...dots.map(p=>p.replace("Pict_","PictBase_")))}
  if(S.fci){for(const p of dots)F.put(A,p,tint(S.fcc));F.f(A).Materials=dots.map(MaterialName=>({MaterialName,BackgroundColor:"FFFFFFFF"}))}
  if(!S.lblB)F.hide("RdtBtnFullLauncher","L_Balloon"); if(!S.lblU)F.hide("RdtBtnMyPage","L_Balloon"); if(!S.par&&!lp)F.hide(B,"L_ChildLock");
  if(S.ttl)F.put("RdtBalloon","P_Color",tint(S.tc));
  if(!S.users)F.hide(B,"N_MyPage"); else{const k=S.usz/100,col=S.udir==="col",own=k!==1||S.ugap!==72||col;if(own||S.ux!==DEF.ux||S.uy!==DEF.uy)F.put(B,"N_MyPage",{Position:v3(S.ux+247*k,S.uy),...(k!==1?{Scale:v2(k)}:{})});
    if(own){for(let i=0;i<8;i++)F.put(B,"L_BtnAccount_0"+i,{Position:v3(-219+(col?0:S.ugap*i),col?-S.ugap*i:0)}); // as with the games, moving goes by the box's own size, so it has to be the size on screen
      F.put("RdtBtnMyPage","B_Hit",{Scale:v2(+(1/k).toFixed(6)),Size:v2(r4(k*Math.min(70,col?70:S.ugap*.97)),r4(k*Math.min(80,col?S.ugap*.97:80)))})}}
  if(!S.clock)F.put(B,"L_Hud",{Position:v3(575,5000)}); else{const k=S.hsz/100;if(k!==1||S.cx!==DEF.cx||S.cy!==DEF.cy)F.put(B,"L_Hud",{Position:v3(S.cx+9*k,S.cy),...(k!==1?{Scale:v2(k)}:{})});hudTint(F,S)}
  cursor(F,S,cur);
  const L=S.lift/unit,o=S.oth*2.55,back=Math.max(4,Math.round(S.spd*.8)),mk=(a,b,fr,ring,pop,up)=>{
    const t=up?idle(S.ani,ease(a,b,fr,pop),b,fr,S.til):[[6,ease(a,b,fr)],[7,ease(a,b,fr)],...calm(S.ani,S.til)];if(L)t.push([1,up?ease(0,L,fr,pop):ease(L,0,fr)]);const e=[["N_Root",["FLPA",t]],ring];
    if(S.oth<100)e.push(["P_IconGame",["FLVC",[3,7,11,15].map(c=>[c,up?ease(o,255,fr):ease(255,o,fr)])]]);return e};
  if(S.oth<100){const c=bgr("#ffffff",o);F.put(I,"P_IconGame",{ColorTL:c,ColorTR:c,ColorBL:c,ColorBR:c})}
  const ba=[];if(S.bgr!==100||S.bli||S.bani!=="none"){
    // N_Root only moves on Settings (seen on a real Switch); the console probably drives it itself on the others. So, like the published themes that animate all nine buttons,
    // N_DecideKey does the lift and turning, and the circle, outline and icon parts are each scaled. Every name here has to exist, or the installer skips the whole file
    const g=S.bgr/100,li=S.bli/k,sp=S.spd,bk=Math.max(4,Math.round(sp*.8)),long=S.bani==="none"?sp:IDLE,only=(l,...t)=>l.filter(q=>t.includes(q[0]));
    for(const b of S.on){const n=BTN[b][2],grow=["P_PictBase","N_BtnFocusKey",...PICT[b]],f=F.f(n);f.AddGroups=[...(f.AddGroups||[]),{GroupName:"Creator_Focus",Panes:["N_DecideKey","N_ScaleDecide",...grow]}];
      const up=idle(S.bani,ease(1,g,sp,S.bpop),g,sp,0),dn=[[6,ease(g,1,bk)],[7,ease(g,1,bk)],...calm(S.bani,0)],mv=[[1,ease(0,li,sp,S.bpop)],...only(up,4,5)],mb=[[1,ease(li,0,bk)],...only(dn,4,5)],press=(x,y)=>["N_ScaleDecide",["FLPA",[[6,[[0,x,0],[3,y,0]]],[7,[[0,x,0],[3,y,0]]]]]];
      ba.push(anim(n,"Active",6,long,"AS0BAAAAAA==",[["N_DecideKey",["FLPA",mv]],press(1,1.116*g),...grow.map(p=>[p,["FLPA",only(up,6,7)]])]),anim(n,"Inactive",7,bk,"AWEBAAAAAA==",[["N_DecideKey",["FLPA",mb]],press(1.116*g,1),...grow.map(p=>[p,["FLPA",only(dn,6,7)]])]))}}
  return wrap(S,MENU.home[1],F,[...ba,anim(I,"Active",12,S.ani==="none"?S.spd:IDLE,"ALUA",mk(small,big,S.spd,RING.in,S.pop,true)),anim(I,"Inactive",13,back,"AWEB",mk(big,small,back,RING.out,false,false)),...opening(S,F,scroll?S.gy:slots(S)[0][1],lp?.y)],id,{HideOnlineBtn:!S.on.includes("LR")&&!pn.some(p=>p.pane==="LR")})}
// time, Wi-Fi and battery in one color. The charging and low battery fill keeps its own, so it still tells you something. Parts a menu doesn't have are skipped by the installer
function hudTint(F,S){if(!S.hudC)return;const t=()=>tint(S.hudK),c=bgr(S.hudK),W=(n,l,x=[])=>{F.f(n).Materials=[...l.map(MaterialName=>({MaterialName,BackgroundColor:"FFFFFFFF"})),...x];for(const p of l)F.put(n,p,t())};
  W("HudTime",["P_A","P_M","P_P","P_Colon","P_Dot","P_Comma"]);W("GTNumL",["P_GTNum_00"]);W("GTNumM",["P_GTNum_00"]);W("HudSignal",["P_Plane","P_Wifi","P_Local","P_WireLine"]);W("BatteryConsole",["P_Ico00","P_Charge","P_Error","P_GaugeNml"]);
  W("HudBatteryNum",["P_Per"],[0,1,2].map(()=>({MaterialName:"P_GTNum_00",BackgroundColor:c})));for(const i of[0,1,2])F.put("HudBatteryNum","L_GTNum_0"+i,{UsdPatches:[CW0]})}
// shared parts that sit under every menu; ships inside the home theme
function makeCommon(S,id){const F=new Files();
  if(S.puC){const c=(h,a)=>{const v=bgr(h,a);return{ColorTL:v,ColorTR:v,ColorBL:v,ColorBR:v}},w=us("C_W",1,4,0,0,0); // 4 is plain white in both system themes, so the color comes out as picked
    F.put("DBaseNml","P_Base",{...c(S.puK),UsdPatches:[us("S_BorderSize",2,0),us("S_RoundRadius",2,S.puR),w,us("S_DropShadowSize",2,10)]});
    for(const p of["P_DummyBgMask","P_Base"])F.put("DBtmBaseNml",p,{...c(S.puK),UsdPatches:[w]});F.put("BtnDialogNml","P_BtnBase",{...c(S.puB),UsdPatches:[w]})}
  if(!S.fl){for(const p of["L_Line_00","L_Line_01","L_Line_02"])F.put("FooterAll",p,{Position:v3(5128,2000),Visible:false});F.hide("LineFooter","RootPane","P_Line")}
  if(!S.fc)F.hide("FooterCtrl","RootPane","N_Root","P_CtrlDummy","L_Indi_00"); else if(S.fcx||S.fcs!==100)F.put("FooterCtrl","N_Root",{Position:v3(S.fcx,0),Scale:v2(S.fcs/100)});if(!S.fh)F.hide("FooterBtn","N_Root");
  cursor(F,S,S.curR?pct(S.curR,.4):null);return F.list().length?wrap(S,"common.szs",F,[],id):null}
const highlight=(F,S)=>{const n="BtnNav_Root";if(S.hl)F.put(n,"P_BtnBase",tint(S.hc));if(S.hr)for(const p of ["P_BtnBase","P_BtnDecideKey","P_BtnTouch","N_BtnFocusKey"])F.put(n,p,rad(S.hr))};
const line=(F,on)=>{if(!on)F.hide("LineHeader_Root","N_Line","P_Line")};
// all software: cells are 184 apart and icons 174 wide; shrink the icons just enough that the selected one and its outline stay clear of the next game
const apFit=S=>{const g=(1+S.apG/100*tilt(S.apA))*lean(S.apTl).f/2,h=1.74*S.apTa;return Math.min(S.apZ/100,(181-S.cw)/(174*g),(h+7-S.cw)/(h*g))};
// where the six columns sit, how far apart, and the middle of the first row (screen px from the top)
// every row is the same six places, so a shape is a height for each column. The console goes to whatever is most directly sideways among the boxes level with you (seen on a real Switch: row 2's first game went to row 1's last), so no box may be level with another row's,
// and nothing rises more than 60 px (the most a published theme lifts this grid)
function apGrid(S){const k=S.apC/100,p=184*k,q=(1.74*S.apTa+10)*k,e=615-87*k,x=[0,1,2,3,4,5].map(c=>S.apD==="left"?-e+p*c:S.apD==="right"?e-p*(5-c):S.apD==="split"?(c<3?-e+p*c:e-p*(5-c)):p*(c-2.5)),
  // stairs follow the real x, so each row is one exact straight line even with the gap in Split
  h={rows:()=>0,arc:c=>1-((c-2.5)/2.5)**2,wave:c=>Math.sin(2*Math.PI*c/5),stairs:c=>(x[c]-x[0])/(x[5]-x[0]),zigzag:c=>c%2}[S.apF],v=[0,1,2,3,4,5].map(h);
  const lo=Math.min(...v),hi=Math.max(...v),step=Math.max(1e-9,...v.slice(1).map((a,i)=>Math.abs(a-v[i]))),
    // stairs line up with the far end of the next row, so they also stay gentle enough that the next game is clearly the more direct one
    want=Math.abs(S.apB2)/((hi-lo)||1),most=Math.min(.4*Math.min(p,q)/step,(q-20)/((hi-lo||1)+step),S.apF==="stairs"?q/2.25:1e9),A=Math.sign(S.apB2)*Math.min(want,most);
  let d=v.map(a=>(a-(lo+hi)/2)*A);const over=Math.max(0,S.apY+Math.max(...d)-60);d=d.map(a=>S.apF==="stairs"?+(a-over).toFixed(4):Math.round(a-over));
  // the console puts a title above its game only if there is room: with the first row at 167 px it goes below (newer systems), at 187 px above (older ones)
  if(S.apT&&S.apTU){const low=Math.max(0,190+Math.max(0,S.apNs-100)*.5-(162+q/2-S.apY-Math.max(...d)-.87*S.apTa*k));d=d.map(a=>+(a-low).toFixed(4))}
  // so a box is only as tall as the gap the shape leaves between rows
  const rise=Math.max(...d)-Math.min(...d),full=174*k*S.apTa/100;
  return{k,p,q,d,x,capped:want>most+.5,box:rise?Math.min(full,Math.floor(q-rise-4)):full,y:162+q/2-S.apY}}
// where the unlock dots sit: in Continue's place, tied to the symbol, or wherever they were put
const dotPos=S=>{if(S.lkP==="with")return[S.lrx,S.lry];if(S.lkP==="own")return[S.ldx,S.ldy];const d=.86*S.ls+.2*S.lds+18;return[S.lx,Math.min(330,Math.max(-330,Math.round(S.ly+(S.lkP==="under"?-d:d))))]};
// can every item be reached with the D-pad? Two readings of "next": something level with you, or the nearest within 45 degrees. Items are [x, y, box]
function reach(P,cone){const seen=new Set([0]),q=[0];while(q.length){const i=q.pop(),A=P[i];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let best=-1,d=1e9;P.forEach((p,j)=>{if(j===i)return;const x=p[0]-A[0],y=p[1]-A[1],a=x*dx+y*dy,s=Math.abs(x*dy)+Math.abs(y*dx),b=(p[2]+A[2])/2;if(cone?a>1&&s<=a:a>=b*.9&&s<b){const m=Math.hypot(x,y);if(m<d){d=m;best=j}}});if(best>=0&&!seen.has(best)){seen.add(best);q.push(best)}}}return P.map((_,i)=>i).filter(i=>!seen.has(i))}
const MAKE={
  lock(S,F){const M="EntMain";if(!S.lkN){F.hide(M,"N_CntL","N_News","L_BtnNtf","P_BgL");for(const p of ["P_BgR","P_LocBgRMask","P_LockBgR"])F.put(M,p,{Size:v2(1280,720)})}
    const gone0={Position:v3(10000,0),Visible:false}; // the system can switch these back on, so they also leave the screen
    if(!S.lkC)F.put(M,"L_BtnResume",gone0);if(!S.lkH)for(const p of["L_BtnSystemApplet","L_BtnSystemAppletLock"])F.put(M,p,gone0);if(!S.lkT)F.hide("Hud","RootPane","N_Root");else hudTint(F,S);
    if(S.lkN&&(S.nx!==DEF.nx||S.ny!==DEF.ny||S.ns!==100)){const k=S.ns/100;F.put(M,"N_News",{Position:v3(S.nx+446,S.ny),Scale:v2(k)});F.put(M,"L_BtnNtf",{Position:v3(S.nx+446,r4(S.ny-321*k)),Scale:v2(k)})} // the column they sit in is centred on -446
    if(!S.lkB){const n="EntBtnResumeSystemApplet";for(const p of ["P_Circle_00","P_Circle_01"])F.put(n,p,{Position:v3(999999,999999)});F.hide(n,"P_BtnDecideKey","P_BtnTouch","P_ImageEffect","P_CircleEffect_00","P_CircleEffect_01")}
    // the right side hangs off a parent at 180,14; the clock's anchor sits 19 px right of its text; Continue moves with its parent because an animation resets its own height
    if(S.lx!==180||S.ly!==14||S.ls!==100)F.put(M,"N_CntRMain",{Position:v3(S.lx-180,S.ly-14),Scale:v2(S.ls/100)});
    if(S.lkT&&(S.ltx!==575||S.lty!==296||S.lts!==100))F.put(M,"L_Hud",{Position:v3(S.ltx+HUD*S.lts/100,S.lty),Scale:v2(S.lts/100)});
    if(S.lkC&&(S.lrx!==180||S.lry!==-286||S.lrs!==100))F.put(M,"N_AlarmCtrlResume",{Position:v3(S.lrx-180,S.lry-14),Scale:v2(S.lrs/100)});
    const late=S.lkH&&S.lkA&&S.lkD,PARK=200000/S.ls; // park the symbol off screen; pressing A (LockMain) brings it back. LockHome is HOME with a game open, and has its own copy
    if(late)F.put(M,"L_BtnSystemApplet",{Position:v3(PARK,0)});
    if(S.lkH&&S.lkD)F.put(M,"L_BtnSystemAppletLock",{Position:v3(S.lx-180,S.ly-14),Scale:v2(S.ls/100)});
    if(!S.lkD)return[];
    // unlock dots on the same screen: the four transitions keep everything in place and only swap Continue for the dots
    F.put(M,"N_Lock",{Position:v3(0,0)});F.put(M,"L_Lock",{Position:v3(...dotPos(S)),Scale:v2(S.lds/100)});F.hide(M,"L_BtnBack");
    F.hide("EntBtnLock","T_00");[-60,0,60].forEach((x,i)=>F.put("EntBtnLock","L_KeyA_0"+i,{Position:v3(x,0)}));
    F.f(M).AddGroups=[{GroupName:"Creator_Lock",Panes:["N_Lock","N_CntL","N_CntHud","L_BtnSystemAppletLock","N_LockSub","L_BtnResume","L_BtnHome","N_CntRMain","P_BgL","P_LockBgR","P_LocBgRMask",...(late?["L_BtnSystemApplet"]:[])]}];
    const a=v=>["FLVC",16,2,v],sh=[[5,0,0],[5,0,51],[10,255,0]],gone=[[0,255,-255],[1,0,0]],here=[[0,0,255],[1,255,0]],fade=[[0,0,25.5],[10,255,0]],full=[[0,255,0]],none=[[0,0,0]],
      still=[["N_CntL",0,["FLPA",0,2,[[0,-446,0]]],a(full)],["N_CntHud",0,a(full)],["N_LockSub",0,a(none)],["P_BgL",1,["FLTS",0,2,[[0,-390,0]]]]],
      dots=v=>["N_Lock",0,["FLPA",0,2,[[0,0,0]]],a(v)],back=[[0,0,0],[6,0,42.5],[12,255,0]],flip=n=>[n,0,["FLVI",0,1,[[0,0,0],[30,1,0]]]];
    return[lockAnim("LockMainIn",1,10,"ADwA",[dots(sh),["L_BtnResume",0,a([[0,255,-51],[5,0,0]])],["L_BtnHome",0,a(gone)],...(late?[["L_BtnSystemApplet",0,["FLPA",0,2,[[0,0,0]]],a(fade)]]:[]),...still]),
      lockAnim("LockMainOut",2,12,"AFIA",[dots(gone),["L_BtnResume",0,a(back)],["L_BtnHome",0,a(back)],...(late?[["L_BtnSystemApplet",0,["FLPA",0,2,[[0,PARK,0]]]]]:[]),...still]),
      lockAnim("LockHomeIn",3,10,"AG4A",[dots(sh),["L_BtnResume",0,a([[0,255,-51],[5,0,0]])],["L_BtnSystemAppletLock",0,a(late?fade:here)],["N_CntRMain",0,a(gone)],...still]),
      lockAnim("LockHomeOut",4,12,"AIQA",[dots(gone),["L_BtnResume",0,a(back)],["L_BtnSystemAppletLock",0,a(gone)],["N_CntRMain",0,a(here)],flip("P_LockBgR"),flip("P_LocBgRMask"),...still])]},
  apps(S,F){const M="FlcCntMain",I="FlcBtnIconGame",z=apFit(S),g=z*S.apG/100;if(S.apHx||S.apHy)F.put(M,"N_Header",{Position:v3(S.apHx,360+S.apHy)});if(!S.apE){for(const p of["L_ReDL","L_Shop"])F.put(M,p,{Position:v3(5000,-108),Visible:false});F.put(M,"N_Btm",{Size:{X:10,Y:100}})}if(S.apTc){F.hide("FlcBalloon","P_Tip","P_TipShdw");const t=tint(S.apTb);F.put("FlcBalloon","P_Line",{...t,UsdPatches:[CW0,us("S_RoundRadius",2,S.apTr)]});F.put("FlcBalloon","P_Color",tint(S.apTt));F.f("FlcBalloon").Materials=[{MaterialName:"P_Line",ForegroundColor:"FFFFFFFF",BackgroundColor:"FFFFFFFF"}]}if(!S.apBx)F.hide("FlcBalloon","P_Line","P_Tip","P_TipShdw");if(S.apNs!==100)F.put("FlcBalloon","N_Root",{Scale:v2(S.apNs/100)});if(!S.apB)F.put(M,"L_BtnGrp",{Position:v3(0,5000),Visible:false});if(!S.apH)F.hide(M,"L_Header");line(F,S.apL);if(!S.apS)F.hide(M,"L_BtnSort");if(!S.apI)F.hide(M,"N_Sort");if(!S.apT)F.hide(I,"N_Tip");
    if(S.apR){const r=pct(S.apR,.9);for(const p of ["P_BtnBase","P_IconGame","P_Blank","P_BtnDecideKey","P_BtnTouch","P_InnerCursor","N_BtnFocusKey"])F.put(I,p,rad(r))}
    if(S.apC!==100||S.apD!=="mid"||S.apY||S.apF!=="rows"||S.apTa!==100||S.apT&&S.apTU){const G=apGrid(S),K="FlcBtnIconGameBlock"; // rows stack by the height of their parts
      const ta=S.apTa/100;if(G.k!==1||ta!==1)F.put(I,"RootPane",{Scale:v2(G.k)});if(G.k!==1||ta!==1||G.box<174){F.put(I,"B_Hit",{Scale:v2(+(1/G.k).toFixed(6)),Size:v2(174*G.k,G.box)})}
      if(ta!==1){for(const p of["P_BtnBase","P_IconGame","P_Blank","P_BtnDecideKey","P_BtnTouch","P_InnerCursor","N_BtnFocusKey"])F.put(I,p,{Size:v2(174,174*ta)});F.put(I,"N_Suspend",{Position:v3(0,-65-87*(ta-1))});F.put(I,"N_DL",{Position:v3(0,-64-87*(ta-1))})} // moving between games goes by this box's own size and ignores its scale: left at 174 the boxes overlap and a game gets skipped
      for(let r=0;r<8;r++)F.put(M,"L_BtnIconGame_0"+r,{Size:v2(1094,G.q)});
      F.put(K,"N_00",{Position:v3(0,S.apY),Size:v2(10,G.q)});G.x.forEach((x,c)=>F.put(K,"N_BtnIconGame_0"+c,{Position:v3(x,G.d[c]),Size:v2(174*G.k,174*G.k*ta)}))}
    const dim=S.apO<100,o=S.apO*2.55,fr=S.apP?13:8;
    if(dim){const c=bgr("#ffffff",o);F.put(I,"P_IconGame",{ColorTL:c,ColorTR:c,ColorBL:c,ColorBR:c})}
    if(z!==1||g!==z||S.apTl)F.put(I,"N_Delete",{Scale:v2(z),...(S.apTl?{Rotation:v3z(S.apTl)}:{})});
    const come=[],GR=[];if(S.apOp==="pop"){GR.push({GroupName:"Creator_In",Panes:["N_Root"]});const s=[[0,.72,.045],[9,1.03,0],[14,1,0]];come.push(anim(I,"In",0,15,"/8//AAAAAA==",[["N_Root",["FLPA",[[6,s],[7,s]]],["FLVC",[[16,[[0,0,30],[9,255,0]]]]]]],"Creator_In"))}
    else if(S.apOp!=="none"){const a=S.apOp==="rise"?-40:S.apOp==="drop"?40:0;F.f(M).AddGroups=[{GroupName:"Creator_Open",Panes:["N_Root"]}];come.push(anim(M,"In",1,15,"/wAAAAAAAA==",[["N_Root",["FLVC",[[16,[[0,0,40],[9,255,0]]]]],...(a?[["FLPA",[[1,[[0,360+a,-a*.14],[10,360-a*.06,0],[14,360,0]]]]]]:[])]],"Creator_Open",250))}
    if(!S.apE)come.push(NOSHOP);
    if(GR.length)F.f(I).AddGroups=GR;if(g===z&&!dim&&S.apA==="none")return come;
    F.f(I).AddGroups=[...GR,{GroupName:"Creator_Focus",Panes:["N_Delete","P_InnerCursor",...(dim?["P_IconGame"]:[])]}];const li=(a,b,f)=>dim?[["P_IconGame",["FLVC",[3,7,11,15].map(c=>[c,ease(a,b,f)])]]]:[];
    return[...come,anim(I,"Active",11,S.apA==="none"?fr:IDLE,"AS0BAAAAAA==",[RING.in,["N_Delete",["FLPA",idle(S.apA,ease(z,g,fr,S.apP),g,fr,S.apTl)]],...li(o,255,8)]),anim(I,"Inactive",12,8,"AWEBAAAAAA==",[RING.out,["N_Delete",["FLPA",[[6,ease(g,z,8)],[7,ease(g,z,8)],...calm(S.apA,S.apTl)]]],...li(255,o,8)])]},
  set(S,F){if(!S.stH)F.hide("SetBaseHeader","L_Header");line(F,S.stL);if(!S.stD)F.hide("Line_Root","P_Line");if(!S.stB)F.hide("BtnNav_Root","P_BtnBase");
    if(!S.stP)F.put("BgNav_Root","P_NavBg",{ColorTL:"00000000",ColorTR:"00000000",ColorBL:"00000000",ColorBR:"00000000",UsdPatches:[us("C_B",1,9,1,4,2),us("C_W",1,9,1,4,2)]});highlight(F,S)},
  user(S,F){if(!S.usH)F.hide("MypHeader","L_Header");line(F,S.usL);if(!S.usD)F.hide("Line_Root","P_Line");
    if(!S.usP)F.hide("MypMyStatus",...Array.from({length:21},(_,i)=>"L_LineBLL_"+String(i).padStart(2,"0")),"L_Line_03","L_Line_04","L_Line_05");
    if(S.usR)for(const p of ["P_Image","P_BtnDecideKey","P_BtnTouch","N_BtnFocusKey","P_BtnShdw","P_InnerCursor"])F.put("MypBtnUserIcon",p,rad(pct(S.usR,1.1)));highlight(F,S)},
  psl(S,F){if(!S.psH)F.hide("DBtmHeaderNml","T_00","P_Line");if(!S.psL){F.hide("Line_Root","N_Root","P_Line");F.hide("TextH1","L_Line");F.hide("PslTextH1Edit","L_Line");line(F,false)}
    if(S.psP!=="default")F.hide("PslSelectSinglePlayer","P_Bg");if(S.psP==="centre"){F.put("PslSelectSinglePlayer","RootPane",{Scale:v2(.9)});F.put("PslSelectSinglePlayer","N_Cnt",{Position:v3(0,0)})}},
  news(S,F){if(!S.nwH)F.hide("NtfBase","L_Header");line(F,S.nwL)}};
function makeMenu(S,m,id){if(m==="home")return makeHome(S,id);const F=new Files(),r=m==="apps"&&S.apR?pct(S.apR,.9):S.curR?pct(S.curR,.4):null,a=MAKE[m](S,F)||[];cursor(F,S,r);return F.list().length?wrap(S,MENU[m][1],F,a,id):null}
const enc=new TextEncoder();
function sarc(files){
  const hash=n=>{let h=0;for(const c of enc.encode(n))h=(Math.imul(h,0x65)+c)>>>0;return h};
  const list=Object.entries(files).map(([n,b])=>({n,b,h:hash(n)})).sort((a,b)=>a.h-b.h);
  const up=(x,a)=>Math.ceil(x/a)*a; let nl=0,dl=0;
  for(const f of list){f.no=nl;nl+=up(f.n.length+1,4);dl=up(dl,256);f.s=dl;dl+=f.b.length;f.e=dl}
  const nt=20+12+16*list.length, start=up(nt+8+nl,256), out=new Uint8Array(start+dl), v=new DataView(out.buffer);
  const s=(o,t)=>out.set(enc.encode(t),o);
  s(0,"SARC");v.setUint16(4,20,true);v.setUint16(6,0xFEFF,true);v.setUint32(8,out.length,true);v.setUint32(12,start,true);v.setUint32(16,0x100,true);
  s(20,"SFAT");v.setUint16(24,12,true);v.setUint16(26,list.length,true);v.setUint32(28,0x65,true);
  list.forEach((f,i)=>{const o=32+16*i;v.setUint32(o,f.h,true);v.setUint32(o+4,0x01000000|f.no/4,true);v.setUint32(o+8,f.s,true);v.setUint32(o+12,f.e,true);s(nt+8+f.no,f.n);out.set(f.b,start+f.s)});
  s(nt,"SFNT");v.setUint16(nt+4,8,true); return out;
}
function yaz0(d){
  const out=new Uint8Array(16+d.length+Math.ceil(d.length/8)); out.set(enc.encode("Yaz0")); new DataView(out.buffer).setUint32(4,d.length);
  for(let i=0,o=16;i<d.length;i+=8){out[o++]=255;const c=d.subarray(i,i+8);out.set(c,o);o+=c.length} return out;
}
function zip(files){
  const crc=b=>{let c=-1;for(const x of b){c^=x;for(let k=0;k<8;k++)c=c>>>1^(c&1?0xEDB88320:0)}return ~c>>>0};
  const parts=[],cen=[];let off=0;
  for(const [n,b] of Object.entries(files)){
    const nm=enc.encode(n),h=new DataView(new ArrayBuffer(26)),c=crc(b);
    h.setUint16(0,20,true);h.setUint16(8,0x5C21,true);h.setUint32(10,c,true);h.setUint32(14,b.length,true);h.setUint32(18,b.length,true);h.setUint16(22,nm.length,true);
    const H=new Uint8Array(h.buffer),C=new Uint8Array(46+nm.length),v=new DataView(C.buffer);
    parts.push(new Uint8Array([80,75,3,4]),H,nm,b);
    C.set([80,75,1,2,20,0]);C.set(H,6);v.setUint32(42,off,true);C.set(nm,46);cen.push(C);off+=30+nm.length+b.length;
  }
  const cl=cen.reduce((a,c)=>a+c.length,0),e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054B50,true);e.setUint16(8,cen.length,true);e.setUint16(10,cen.length,true);e.setUint32(12,cl,true);e.setUint32(16,off,true);
  const all=[...parts,...cen,new Uint8Array(e.buffer)],out=new Uint8Array(all.reduce((a,p)=>a+p.length,0));let o=0;
  for(const p of all){out.set(p,o);o+=p.length} return out;
}
function cleanName(n){return n.normalize("NFC").replace(/[^\p{L}\p{N} _-]+/gu,"").replace(/\s+/g," ").trim().slice(0,60)||"My home theme"}
// img: {menu: jpg bytes}, icons: {part: png bytes} for home, lockIcon: png bytes
// the console's own font format: a marker and the length, then the font, all scrambled with one fixed number. Copying this folder to the SD card worked on a real Switch
function bfttf(b){const o=new Uint8Array(b.length+8),i=new DataView(b.buffer,b.byteOffset,b.length),v=new DataView(o.buffer),K=0x06186249;v.setUint32(0,(0x18029a7f^K)>>>0,true);v.setUint32(4,b.length,false);v.setUint32(4,(v.getUint32(4,true)^K)>>>0,true);for(let p=0;p<b.length;p+=4)v.setUint32(8+p,(i.getUint32(p,true)^K)>>>0,true);return o}
function buildTheme(S,img={},icons={},lockIcon=null,font=null){
  const name=cleanName(S.name),T={...S,name},J=o=>enc.encode(JSON.stringify(o,null,1));let h=2166136261;for(const c of enc.encode(JSON.stringify(T)))h=Math.imul(h^c,16777619)>>>0;
  const out={},made=[];MK.forEach((m,i)=>{if(!S.menus.includes(m))return;
    const id=((h+i)>>>0).toString(16).padStart(8,"0"),title=name+" - "+MENU[m][0],l=makeMenu(T,m,id),files={"info.json":J({Version:17,Target:m,Author:"Custom",ThemeName:title,LayoutInfo:title,Id:id})};
    if(l)files["layout.json"]=J(l);if(img[m])files["image.jpg"]=img[m];
    if(m==="home"){const c=makeCommon(T,id);if(c)files["common.json"]=J(c);for(const k in icons)files[k+".png"]=icons[k]}
    if(m==="lock"&&lockIcon&&S.lkH&&S.lks!=="house")files["lock.png"]=lockIcon;
    if(Object.keys(files).length<2)return;made.push(m);out[name+"/"+title+".nxtheme"]=yaz0(sarc(files));if(l)out["extras/"+title+" layout.json"]=files["layout.json"];if(files["common.json"])out["extras/"+title+" common.json"]=files["common.json"]});
  if(font){const b=new Uint8Array(Math.ceil(font.data.length/4)*4);b.set(font.data);out[name+"/"+cleanName(font.name)+".ttf"]=b;out["font folder/0100000000000811/romfs/nintendo_udsg-r_std_003.bfttf"]=bfttf(b)} // the installer works in steps of 4 bytes and would drop the last few
  out["extras/"+name+" design.json"]=J(T);return {name,made,zip:zip(out)}}
