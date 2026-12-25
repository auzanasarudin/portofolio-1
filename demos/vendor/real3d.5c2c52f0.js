/* R3D · modul render realistis bersama untuk semua demo 3D (three r149 dan r160).
   Isi: manajemen warna, pantulan studio (PMREM), tekstur prosedural, bahan cat/baja/karet, panggung studio, hall pabrik.
   Semua tekstur dibuat di browser (tanpa unduhan). */
(function(){
const R={};const X={};
R.cm=T=>{const C=T.ColorManagement;if(!C)return;if('enabled' in C)C.enabled=true;else C.legacyMode=false};
/* r155+ memakai satuan cahaya fisik: kalikan PI supaya terang sama di dua versi */
R.k=T=>parseInt(T.REVISION)>=155?Math.PI:1;
let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+rn()*(b-a);
function cv(T,w,h,fn,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
/* noda lembut yang menyambung di tepi ubin */
function stain(x,w,h,n,r0,r1,cols,a){for(let i=0;i<n;i++){const cx=rr(0,w),cy=rr(0,h),r=rr(r0,r1),c=cols[Math.floor(rn()*cols.length)],al=a*rr(.4,1);for(const ox of[-w,0,w])for(const oy of[-h,0,h]){const X0=cx+ox,Y0=cy+oy;if(X0+r<0||X0-r>w||Y0+r<0||Y0-r>h)continue;const g=x.createRadialGradient(X0,Y0,0,X0,Y0,r);g.addColorStop(0,`rgba(${c},${al})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X0-r,Y0-r,r*2,r*2)}}}
function noise(x,w,h,amp){const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const n=(rn()-.5)*amp;p[i]+=n;p[i+1]+=n;p[i+2]+=n}x.putImageData(d,0,0)}
const TX={
 conc:T=>cv(T,1024,1024,(x,w,h)=>{x.fillStyle='#a9aaa7';x.fillRect(0,0,w,h);stain(x,w,h,60,80,300,['190,190,185','140,141,140','175,172,164'],.45);stain(x,w,h,40,15,70,['96,94,90','200,200,196'],.18);noise(x,w,h,16);
  for(let i=0;i<26;i++){x.strokeStyle=`rgba(60,60,60,${rr(.05,.16)})`;x.lineWidth=rr(.6,1.6);x.beginPath();let a=rr(0,w),b=rr(0,h);x.moveTo(a,b);for(let k=0;k<4;k++){a+=rr(-60,60);b+=rr(-30,30);x.lineTo(a,b)}x.stroke()}
  x.fillStyle='rgba(58,58,58,.75)';x.fillRect(0,0,w,4);x.fillRect(0,0,4,h);x.fillStyle='rgba(230,230,228,.35)';x.fillRect(0,4,w,2);x.fillRect(4,0,2,h)}),
 concR:T=>cv(T,512,512,(x,w,h)=>{x.fillStyle='#9c9c9c';x.fillRect(0,0,w,h);stain(x,w,h,50,30,150,['80,80,80','215,215,215'],.5);noise(x,w,h,26);x.fillStyle='#fff';x.fillRect(0,0,w,3);x.fillRect(0,0,3,h)},false),
 grain:T=>cv(T,256,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);stain(x,w,h,900,2,5,['150,150,150','105,105,105'],.6);noise(x,w,h,14)},false),
 brush:T=>cv(T,256,256,(x,w,h)=>{x.fillStyle='#b9b9b9';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(${rn()<.5?'255,255,255':'60,60,60'},${rr(.02,.13)})`;x.fillRect(rr(-80,w),rr(0,h),rr(60,260),1)}},false),
 corr:T=>cv(T,256,64,(x,w,h)=>{for(let i=0;i<w;i++){const k=(i%32)/32,v=k<.12?120:k<.22?255:k<.5?232:k<.6?190:206;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i,0,1,h)}noise(x,w,h,6)}),
 haz:T=>cv(T,256,64,(x,w,h)=>{x.fillStyle='#f0b90b';x.fillRect(0,0,w,h);x.fillStyle='#1b1b1d';for(let i=-h;i<w+h;i+=64){x.beginPath();x.moveTo(i,h);x.lineTo(i+32,h);x.lineTo(i+32+h,0);x.lineTo(i+h,0);x.fill()}stain(x,w,h,20,5,30,['120,110,90'],.2)}),
 mesh:T=>cv(T,128,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#23262a';x.lineWidth=3;for(let i=0;i<w;i+=32){x.beginPath();x.moveTo(i+16,0);x.lineTo(i+16,h);x.moveTo(0,i+16);x.lineTo(w,i+16);x.stroke()}}),
 card:T=>cv(T,512,256,(x,w,h)=>{x.fillStyle='#a87d4c';x.fillRect(0,0,w,h);stain(x,w,h,40,20,120,['140,100,58','190,148,98'],.35);for(let i=0;i<h;i+=4){x.fillStyle=`rgba(80,50,20,${rr(.02,.09)})`;x.fillRect(0,i,w,1)}noise(x,w,h,12)}),
 blob:T=>cv(T,128,128,(x)=>{const g=x.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(.5,'rgba(0,0,0,.33)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}),
 grate:T=>cv(T,128,128,(x,w,h)=>{x.fillStyle='#8f959b';x.fillRect(0,0,w,h);x.fillStyle='#c6cbd0';for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.save();x.translate(c*32+16,r*32+16);x.rotate((r+c)%2?Math.PI/4:-Math.PI/4);x.fillRect(-11,-2.5,22,5);x.restore()}},false)
};
R.tex=(T,k,rx=1,ry=1)=>{const b=X[k]||(X[k]=TX[k](T));if(rx==1&&ry==1)return b;const t=b.clone();t.repeat.set(rx,ry);t.needsUpdate=true;return t};
R.label=(T,w,h,fn)=>{const t=cv(T,w,h,fn);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
/* pantulan ruangan: hall gelap-terang dengan lampu strip panjang + jendela samping */
R.env=(T,ren,sc,o={})=>{const s=new T.Scene(),b=(c,i)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i*(o.i||.62)),side:T.DoubleSide});
 const rm=new T.Mesh(new T.BoxGeometry(24,12,24),[b(o.wall||'#9aa2aa',.75),b(o.wall||'#9aa2aa',.6),b('#dfe4e8',.7),b(o.floor||'#77756f',.45),b(o.wall||'#9aa2aa',.8),b(o.wall||'#9aa2aa',.55)]);rm.position.y=4;s.add(rm);
 const pl=(w,h,x,y,z,i,c='#ffffff')=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),b(c,i));p.position.set(x,y,z);p.lookAt(0,1,0);s.add(p)};
 [-7,-2.4,2.4,7].forEach(z=>pl(18,.9,0,9.4,z,9));pl(9,3.2,-11.6,5,2,4.5,'#eaf3ff');pl(9,3.2,11.6,5,-2,2.6,'#fff1dd');pl(6,2,2,3.5,11.6,2.2);
 const pm=new T.PMREMGenerator(ren),e=pm.fromScene(s,.025).texture;pm.dispose();sc.environment=e;return e};
R.setup=(T,ren,o={})=>{R.cm(T);ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=o.exp||1;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap};
/* ---- bahan ---- */
R.paint=(T,c,o={})=>new T.MeshPhysicalMaterial(Object.assign({color:c,metalness:0,roughness:.42,clearcoat:.55,clearcoatRoughness:.22,bumpMap:R.tex(T,'grain'),bumpScale:o.b??.0006},(({b,...q})=>q)(o)));
R.std=(T,c,m,r,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},o));
R.steel=(T,c=0xaeb4ba,r=.34,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.95,roughness:r*1.4,roughnessMap:R.tex(T,'brush')},o));
/* ---- geometri ---- */
R.box=(T,w,h,d,r=.02,s=3)=>{r=Math.min(r,w/2-1e-4,h/2-1e-4,d/2-1e-4);if(r<=0)return new T.BoxGeometry(w,h,d);const n=s*2+1,g=new T.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,q=g.attributes.normal,H=[w/2-r,h/2-r,d/2-r],a=[0,0,0],b=[0,0,0];
 for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)];for(let k=0;k<3;k++){const t=Math.round((v[k]+.5)*n),half=(n-1)/2,sg=t<=half?-1:1,u=sg<0?(half-t)/half:(t-half-1)/half;a[k]=sg*H[k];b[k]=sg*Math.tan(u*Math.PI/4)}const l=Math.hypot(...b)||1;p.setXYZ(i,a[0]+b[0]/l*r,a[1]+b[1]/l*r,a[2]+b[2]/l*r);q.setXYZ(i,b[0]/l,b[1]/l,b[2]/l)}g.parameters={width:w,height:h,depth:d};return g};
/* lengan cor: profil stadion meruncing sepanjang +y */
R.arm=(T,len,w0,w1,th,bv=.025)=>{const s=new T.Shape(),r0=w0/2-bv,r1=w1/2-bv,a=Math.asin(Math.max(-1,Math.min(1,(r0-r1)/len)));s.absarc(0,0,r0,Math.PI-a,Math.PI*2+a,false);s.absarc(0,len,r1,a,Math.PI-a,false);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:th-2*bv,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:4,curveSegments:24});g.translate(0,0,-(th-2*bv)/2);return g};
R.ext=(T,pts,th,bv=.015)=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:th-2*bv,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelOffset:-bv,bevelSegments:3,curveSegments:16});g.translate(0,0,-(th-2*bv)/2);return g};
R.blob=(T,par,x,z,sx,sz,op=.6,y=.004)=>{const m=new T.Mesh(new T.PlaneGeometry(sx,sz),new T.MeshBasicMaterial({map:R.tex(T,'blob'),transparent:true,depthWrite:false,opacity:op}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.renderOrder=1;m.userData.env=m.userData.blob=1;par.add(m);return m};
/* ---- lampu standar: matahari/hall utama + isi + tepi ---- */
R.lights=(T,sc,o={})=>{const K=R.k(T),s=o.s||4,L=o.dir||[.45,1,.55],D=o.dist||s*2.6;sc.add(new T.HemisphereLight(0xeaf2ff,0x6b655c,(o.hemi??.28)*K));const l=Math.hypot(...L),k=new T.DirectionalLight(0xfff4e6,(o.key??1.15)*K);k.position.set(L[0]/l*D,L[1]/l*D+(o.y||0),L[2]/l*D);k.target.position.set(0,o.y||0,0);sc.add(k.target);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:D*.05,far:D*2.4});k.shadow.bias=-.0002;k.shadow.normalBias=s*.005;k.shadow.radius=4;sc.add(k);
 const r=new T.DirectionalLight(0xcfe0ff,(o.rim??.35)*K);r.position.set(-L[0]*D,D*.5,-L[2]*D);sc.add(r);return k};
/* ---- panggung studio: lantai menyatu dengan latar, bayangan kontak ---- */
R.stage=(T,sc,o={})=>{const s=o.s||4,y=o.y||0,bg=new T.Color(o.bg||(o.dark?0x1b1d20:0xf6f8fa)),g=new T.Group();sc.background=bg;
 const c=cv(T,512,512,(x)=>{const q=x.createRadialGradient(256,256,20,256,256,256);q.addColorStop(0,'#fff');q.addColorStop(.35,'#fff');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,512,512)},false);
 const f=new T.Mesh(new T.CircleGeometry(s*3.2,72),new T.MeshStandardMaterial({color:o.dark?0x35383d:0xdde0e3,map:o.conc?R.tex(T,'conc',s*1.6/4,s*1.6/4):null,roughness:.62,metalness:0,transparent:true,alphaMap:c,envMapIntensity:.7}));f.rotation.x=-Math.PI/2;f.position.y=y;f.receiveShadow=true;f.userData.env=1;g.add(f);sc.add(g);return g};
/* ---- studio siap pakai untuk satu objek: r = radius, c = titik lantai di bawah objek, z = sumbu atas Z ---- */
R.studio=(T,ren,sc,o)=>{R.setup(T,ren,{exp:o.exp||1});R.env(T,ren,sc,{i:.7});const g=new T.Group();g.position.set(...(o.c||[0,0,0]));if(o.z)g.rotation.x=Math.PI/2;sc.add(g);const k=R.lights(T,g,{s:o.r*1.5,y:o.r*.35,hemi:.2,key:1,rim:.3,dir:o.dir||[.5,1,.6]});sc.background=null;const tmp={add:x=>g.add(x),set background(v){sc.background=v}};R.stage(T,tmp,{s:o.r*1.35,dark:o.dark,conc:o.conc,bg:o.bg});return{g,key:k}};
R.cast=o=>o.traverse(m=>{if(m.isMesh){m.receiveShadow=true;m.castShadow=!(Array.isArray(m.material)?m.material[0]:m.material).transparent}});
R.lin=x=>x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4);
/* ---- hall pabrik: lantai beton + garis, dinding, kolom, jendela, pagar jaring ---- */
R.hall=(T,sc,o={})=>{const A=o.x||5.6,B=o.z||4.8,H=5.4,g=new T.Group(),W=[],PI=Math.PI;sc.add(g);
 const ad=(geo,m,x,y,z,p=g,sh=false)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);q.receiveShadow=true;q.castShadow=sh;p.add(q);return q};
 const fm=new T.MeshStandardMaterial({map:R.tex(T,'conc',A*2/4,B*2/4),roughnessMap:R.tex(T,'concR',A*2/3,B*2/3),roughness:.72,metalness:0,envMapIntensity:.6,color:0xb0b0ac});ad(new T.PlaneGeometry(A*2,B*2),fm,0,0,0).rotation.x=-PI/2;
 /* garis lantai */const ym=R.std(T,0xe0a800,0,.6,{polygonOffset:true,polygonOffsetFactor:-2}),ln=(x,z,w,d)=>{ad(new T.PlaneGeometry(w,d),ym,x,.003,z).rotation.x=-PI/2};const lx=o.lx||3,lz=o.lz||2.6;ln(0,-lz,lx*2,.08);ln(0,lz,lx*2,.08);ln(-lx,0,.08,lz*2);ln(lx,0,.08,lz*2);
 const pan=new T.MeshStandardMaterial({map:R.tex(T,'corr',A*2/1.6,1),color:0xc3c8cc,roughness:.6,metalness:.15}),blk=R.std(T,0x6d7378,0,.9),col=R.paint(T,0xbfc4c8,{clearcoat:.2,roughness:.6}),dk=R.std(T,0x2b2e32,.3,.6),hz=R.std(T,0xffffff,0,.6,{map:R.tex(T,'haz',1,1)}),win=new T.MeshBasicMaterial({color:new T.Color(0xdcebfa).multiplyScalar(1.15)}),yp=R.paint(T,0xe8ab00),mm=new T.MeshStandardMaterial({map:R.tex(T,'mesh'),transparent:true,roughness:.7,metalness:.3,side:T.DoubleSide,depthWrite:false});
 [[0,-B,0,A],[-A,0,PI/2,B],[0,B,PI,A],[A,0,-PI/2,B]].forEach(([x,z,ry,h],i)=>{const w=new T.Group();w.position.set(x,0,z);w.rotation.y=ry;w.userData.n=[-Math.sign(x),-Math.sign(z)];g.add(w);W.push(w);
  ad(new T.PlaneGeometry(h*2,1.1),blk,0,.55,.02,w);ad(new T.BoxGeometry(h*2,.06,.08),dk,0,1.12,.03,w);const pg=new T.PlaneGeometry(h*2,H-1.1);ad(pg,pan,0,1.1+(H-1.1)/2,0,w);
  for(let k=-h+1.9;k<h-1;k+=2.4){ad(new T.PlaneGeometry(1.7,.8),win,k,4.1,.03,w);[[0,.42,1.8,.06],[0,-.42,1.8,.06],[-.88,0,.06,.9],[.88,0,.06,.9],[0,0,.04,.84]].forEach(([a,b,c,d])=>ad(new T.BoxGeometry(c,d,.06),dk,k+a,4.1+b,.05,w))}
  for(let k=-h+.6;k<=h;k+=2.4){ad(new T.BoxGeometry(.06,H,.2),col,k,H/2,.14,w);[.05,.25].forEach(d=>ad(new T.BoxGeometry(.2,H,.02),col,k,H/2,d,w));if(i<2){const b=ad(R.box(T,.3,1,.3,.02),hz,k,.5,.18,w,true);R.blob(T,w,k,.2,.8,.8,.5,.006)}}
  [2.35,2.5].forEach(y=>{const p=ad(new T.CylinderGeometry(.035,.035,h*2,12),y>2.4?R.steel(T):R.paint(T,0x1d7a50),0,y+.3,.32,w);p.rotation.z=PI/2});
  if(o.fence!==false){const fz=(i%2?A-lx:B-lz)+-.12,fw=(i%2?lz:lx),n=Math.round(fw*2/1.5);const m=ad(new T.PlaneGeometry(fw*2,1.75),mm,0,1.08,fz,w);const mt=m.material=mm.clone();mt.map=R.tex(T,'mesh',fw*2/.2,1.75/.2);for(let k=0;k<=n;k++){const px=-fw+k*fw*2/n;ad(R.box(T,.06,2.05,.06,.008),yp,px,1.025,fz,w,true);ad(R.box(T,.16,.015,.16,.004),yp,px,.008,fz,w)}[.2,1.96].forEach(y=>ad(R.box(T,fw*2,.035,.035,.006),yp,0,y,fz,w,i<2))}});
 g.traverse(q=>q.userData.env=1);
 /* sembunyikan dinding di antara kamera dan objek */
 return{g,tick(cam){W.forEach(w=>{const n=w.userData.n,p=cam.position;w.visible=n[0]?(p.x-w.position.x)*n[0]>(o.fence===false?.3:A-lx+.2):(p.z-w.position.z)*n[1]>(o.fence===false?.3:B-lz+.2)})}}};
window.R3D=R})();
