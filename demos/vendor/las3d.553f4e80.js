/* Model Pusat 3D pabrik (versi sepeda motor), diringankan untuk layar. LAS3D.muat(url) → LAS3D.buat(THREE,nama,{ganti}) */
(()=>{let J=null,B=null,P=null;const GEO={},MT={};
const muat=u=>P||(P=(async()=>{const r=await fetch(u);if(!r.ok)throw Error('model '+r.status);let b=await r.arrayBuffer();const h=new Uint8Array(b,0,2);if(h[0]===31&&h[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const n=new DataView(b).getUint32(0,true);J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));B={b,o:4+n};return true})().catch(e=>{P=null;throw e}));
const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};
function geo(T,k,g,ganti){if(GEO[k])return GEO[k];const [,n,ni,lo,hi,op,on,oc,oi]=g,G=new T.BufferGeometry(),q=new Uint16Array(B.b,B.o+op,n*4),p=new Float32Array(n*3),c=new Uint8Array(B.b,B.o+oc,n*4),C=new Float32Array(n*3),nn=new Int8Array(B.b,B.o+on,n*4),N=new Float32Array(n*3);
 for(let i=0;i<n;i++){let r=c[i*4],a=c[i*4+1],b=c[i*4+2];if(ganti){const z=ganti(r,a,b);if(z)[r,a,b]=z}C[i*3]=lin(r);C[i*3+1]=lin(a);C[i*3+2]=lin(b);for(let j=0;j<3;j++){p[i*3+j]=lo[j]+q[i*4+j]/65535*(hi[j]-lo[j]);N[i*3+j]=nn[i*4+j]/127}}
 G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setAttribute('color',new T.BufferAttribute(C,3));G.setIndex(new T.BufferAttribute(new Uint16Array(B.b.slice(B.o+oi,B.o+oi+ni*2)),1));G.computeBoundingSphere();return GEO[k]=G}
const bahan=(T,c)=>MT[c]||(MT[c]=new T.MeshStandardMaterial(Object.assign({vertexColors:true},{c:{roughness:.5},m:{roughness:.4,metalness:.85},n:{roughness:.35,emissive:0xffffff,emissiveIntensity:.12},k:{roughness:.1,transparent:true,opacity:.35,depthWrite:false}}[c])));
/* hasil: {g, s:{sendi}} · pusat:true menaruh alas model di titik nol */
function buat(T,nm,o={}){const D=J&&J[nm];if(!D)return null;const s={};for(const [k,b] of Object.entries(D)){const g=s[k]=new T.Group();g.position.set(...b.t);if(b.q)g.quaternion.set(...b.q);b.g.forEach((x,i)=>{const m=new T.Mesh(geo(T,nm+(o.kunci||'')+k+i,x,o.ganti),(o.bahan&&o.bahan(x[0]))||bahan(T,x[0]));m.castShadow=x[0]!='k';m.receiveShadow=true;g.add(m)});if(b.p)s[b.p].add(g)}
 const g=s.akar;if(o.pusat){const lo=[9,0,9],hi=[-9,0,-9];D.akar.g.forEach(x=>{for(const j of[0,2]){lo[j]=Math.min(lo[j],x[3][j]);hi[j]=Math.max(hi[j],x[4][j])}});g.children.forEach(m=>m.position.set(-(lo[0]+hi[0])/2,0,-(lo[2]+hi[2])/2))}
 return{g,s}}
window.LAS3D={muat,buat,get siap(){return!!J}}})();
