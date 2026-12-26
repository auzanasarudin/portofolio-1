/* Uji beberapa komputer memakai satu data (simulasi di browser, tanpa server).
   Aturan: tiap komputer menyimpan dengan nomor versi. Versi lama ditolak, perubahan digabung per kolom, lalu disimpan ulang.
   SINKRON.pasang(elemen,{judul,ket,kolom:[[k,label]],baris:[{id,...}],nama:[...],ubah:[[baris,kolom,nilai],...]}) */
(function(){
const css=`.snk{container-type:inline-size}.snk .sk3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}.snk .skp{border:1px solid rgba(125,130,135,.28);border-radius:12px;padding:10px;min-width:0}.snk .skh{display:flex;align-items:center;gap:8px;font-weight:600;font-size:13px;margin-bottom:8px}.snk .skh span{margin-left:auto;font-weight:600;font-size:12px;display:inline-flex;align-items:center;gap:5px}.snk .skh span::before{content:'';width:8px;height:8px;border-radius:50%;background:currentColor}
.snk .skr{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:7px 0;border-top:1px solid rgba(125,130,135,.2)}.snk .skr>b{font-size:12.5px;font-weight:600}.snk .skf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.snk label{display:block;font-size:11.5px;opacity:.95;min-width:0}.snk input[type=text]{width:100%;min-width:0;box-sizing:border-box;margin-top:2px;padding:6px 8px;border:1px solid rgba(125,130,135,.45);border-radius:8px;font:inherit;font-size:13px;background:transparent;color:inherit}
.snk input.sku{border-color:#B7791F!important;box-shadow:0 0 0 2px rgba(183,121,31,.2)!important}.snk input.skn{border-color:#1D7A50!important;box-shadow:0 0 0 2px rgba(29,122,80,.22)!important}.snk .ska{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.snk .sko{display:flex;align-items:center;gap:7px;font-size:12.5px;margin-top:8px;min-height:28px}.snk .sko input{width:18px;height:18px}
.snk .skk{display:flex;gap:18px;flex-wrap:wrap;margin-top:12px;font-size:12.5px}.snk .skk b{font-size:18px;margin-right:5px;font-variant-numeric:tabular-nums}.snk .skl{margin:10px 0 0;padding:0;list-style:none;font-size:12.5px;line-height:1.55;max-height:190px;overflow:auto}.snk .skl li{padding:4px 0;border-top:1px solid rgba(125,130,135,.18)}.snk .skl time{font-variant-numeric:tabular-nums;margin-right:8px;opacity:.75}
@container (max-width:760px){.snk .sk3{grid-template-columns:1fr}.snk .ska .btn{flex:1 1 45%;min-height:44px}.snk input[type=text]{font-size:16px;min-height:40px}.snk .skl{max-height:none}}`;
const H=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),cp=o=>JSON.parse(JSON.stringify(o));
function pasang(host,o){if(!document.getElementById('snkcss')){const s=document.createElement('style');s.id='snkcss';s.textContent=css;document.head.appendChild(s)}
 const nama=o.nama,lab=Object.fromEntries(o.kolom),el=document.createElement('div');el.className='snk';host.appendChild(el);let sv,pc,log,made,kept,over,clock,busy=0;
 /* server: data + versi per kolom */
 const flat=()=>{const d={};o.baris.forEach(r=>o.kolom.forEach(([k])=>d[r.id+'|'+k]=String(r[k])));return d};
 const reset=()=>{const d=flat();sv={ver:1,d,by:{}};pc=nama.map(n=>({n,ver:1,d:cp(d),dirty:{},on:true,baru:{},st:'ok'}));log=[];made=kept=over=0;clock=8*3600;busy=0};
 const jam=()=>[clock/3600|0,(clock/60|0)%60].map(v=>String(v).padStart(2,'0')).join(':')+':'+String(clock%60).padStart(2,'0');
 const cat=(t)=>{clock+=1;log.unshift([jam(),t]);log.length=Math.min(log.length,40)};const nm=k=>{const [i,c]=k.split('|');return i+' · '+lab[c]};
 /* tarik data server; kolom yang belum tersimpan di komputer ini tidak ditimpa */
 const tarik=p=>{if(!p.on||p.ver==sv.ver)return 0;let n=0;for(const k in sv.d)if(p.d[k]!==sv.d[k]&&!(k in p.dirty)){p.d[k]=sv.d[k];p.baru[k]=1;n++}p.ver=sv.ver;return n};
 const simpan=p=>{const K=Object.keys(p.dirty);if(!K.length)return tarik(p);if(!p.on){p.st='off';return}
  if(p.ver!=sv.ver){cat(`<b>${H(p.n)}</b> menyimpan dengan versi ${p.ver}, server sudah versi ${sv.ver}: ditolak, lalu digabung dan disimpan ulang.`);tarik(p)}
  K.forEach(k=>{if(sv.d[k]!==p.dirty[k].awal&&sv.d[k]!==p.d[k]){over++;cat(`Kolom yang sama diubah dua orang: <b>${H(nm(k))}</b>. "${H(sv.d[k])}" dari ${H(sv.by[k]||'server')} diganti "${H(p.d[k])}" dari ${H(p.n)}. Nilai lama tetap tercatat di sini.`)}else kept++;sv.d[k]=p.d[k];sv.by[k]=p.n});
  sv.ver++;p.ver=sv.ver;p.dirty={};p.st='ok';cat(`<b>${H(p.n)}</b> tersimpan: ${K.map(k=>H(nm(k))).join(', ')} (versi ${sv.ver}).`)};
 const ubah=(p,k,v)=>{if(p.d[k]===v)return;if(!(k in p.dirty)){p.dirty[k]={awal:p.d[k]};made++}p.d[k]=v;if(p.dirty[k].awal===v){delete p.dirty[k];made--}p.st=p.on?'wait':'off'};
 const ST={ok:['Tersinkron','#1D7A50'],wait:['Belum tersimpan','#9A6412'],off:['Terputus','#C22D2D']};
 const draw=()=>{const f=el.contains(document.activeElement)?document.activeElement.dataset.k:null,same=pc.filter(p=>p.on).every(p=>JSON.stringify(p.d)==JSON.stringify(sv.d)),left=pc.reduce((a,p)=>a+Object.keys(p.dirty).length,0);
  el.innerHTML=`<div class="ska"><button class="btn sm p" data-a="bareng">Simpan bersamaan</button><button class="btn sm" data-a="sama">Ubah kolom yang sama</button><button class="btn sm" data-a="reset">Ulangi</button></div>
  <div class="skk"><span><b>${made}</b>perubahan dibuat</span><span><b>${kept+over}</b>sampai di server</span><span><b>${left}</b>belum tersimpan</span><span><b>${over}</b>kolom bentrok</span><span>${same&&!left?'<b style="color:#1D7A50">Sama</b>di semua komputer':'<b>Belum sama</b>di semua komputer'}</span></div>
  <div class="sk3">${pc.map((p,i)=>{const s=ST[!p.on?'off':Object.keys(p.dirty).length?'wait':'ok'];return`<div class="skp"><div class="skh">${H(p.n)}<span style="color:${s[1]}">${s[0]}</span></div>${o.baris.map(r=>`<div class="skr"><b>${H(r.id)}</b><div class="skf">${o.kolom.map(([k,l])=>{const q=r.id+'|'+k;return`<label>${H(l)}<input type="text" data-k="${i}~${H(q)}" value="${H(p.d[q])}" class="${q in p.dirty?'sku':p.baru[q]?'skn':''}"></label>`}).join('')}</div></div>`).join('')}<label class="sko"><input type="checkbox" data-n="${i}" ${p.on?'checked':''}>Jaringan tersambung</label></div>`}).join('')}</div>
  <ul class="skl" aria-live="polite">${log.map(([t,x])=>`<li><time>${t}</time>${x}</li>`).join('')||'<li>Ubah isian di salah satu komputer, atau tekan Simpan bersamaan.</li>'}</ul>`;
  el.querySelectorAll('input[data-k]').forEach(x=>x.onchange=()=>{const [i,q]=x.dataset.k.split('~');ubah(pc[i],q,x.value.trim());setTimeout(()=>{sinkron();draw()},700);draw()});
  el.querySelectorAll('input[data-n]').forEach(x=>x.onchange=()=>{const p=pc[x.dataset.n];p.on=x.checked;cat(`<b>${H(p.n)}</b> ${p.on?'tersambung lagi':'terputus. Isian tetap disimpan di komputer itu dan dikirim saat tersambung.'}`);if(p.on)sinkron();draw()});
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>aksi(b.dataset.a));if(f){const x=el.querySelector(`input[data-k="${CSS.escape(f)}"]`);x&&x.focus({preventScroll:true})}};
 const sinkron=()=>{pc.forEach(simpan);pc.forEach(tarik)};
 const aksi=a=>{if(a=='reset'){reset();draw();return}if(busy)return;busy=1;pc.forEach(p=>p.baru={});const n=made;
  (a=='bareng'?o.ubah:o.bentrok).forEach(([i,id,k,v])=>{const q=id+'|'+k,p=pc[i],w=p.d[q]===v[0]?v[1]:v[0];ubah(p,q,w)});cat(a=='bareng'?`${pc.length} komputer menekan simpan pada saat yang sama (${made-n} perubahan).`:'Dua komputer mengubah kolom yang sama.');draw();const g=el;setTimeout(()=>{if(!g.isConnected)return;sinkron();busy=0;draw()},900)};
 reset();draw();return{get data(){return{sv,pc,made,kept,over}},aksi,reset}}
window.SINKRON={pasang}})();
