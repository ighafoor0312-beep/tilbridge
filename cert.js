// Certificate drawing, shared: build.py puts it into the app page and copies it to cert.js for verify.html.
// The approved design per level (img/cert-a1.jpg, cert-a2, cert-b1, cert-b2, cert-c1, cert-c2: sample details erased) with the real details on top.
// The seal (drawn here, the TilBridge logo in the middle) covers the picture's old medal. Colour by score: silver < 80 %, gold 80–94 %, navy ≥ 95 %.
const LGCERT=(()=>{const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),PIC={'en-a2':'img/cert-a2.jpg','en-b1':'img/cert-b1.jpg','en-b2':'img/cert-b2.jpg','en-c1':'img/cert-c1.jpg','en-c2':'img/cert-c2.jpg'},LVL=b=>/^en-(a1|a2|b1|b2|c1|c2)$/.test(b||'')?b.slice(3).toUpperCase():'A1';
// seal: scalloped metal edge, two rings, curved text, the logo in the middle
function seal(kind,sfx){const P={gold:['#f1dc9c','#b98a3b','#dcbc6c','#fbf7ea','#a27a32','img/logo-light.png'],silver:['#f4f5f7','#9aa1aa','#d3d7dc','#f6f7f8','#7d858f','img/logo-light.png'],navy:['#f1dc9c','#b98a3b','#dcbc6c','#14294a','#e2c57c','img/logo-dark.png']}[kind],id='lcs'+kind+(sfx||''),pts=[];
 for(let i=0;i<=360;i++){const t=i*Math.PI/180,r=95+2.6*Math.cos(40*t);pts.push((100+r*Math.sin(t)).toFixed(2)+','+(100-r*Math.cos(t)).toFixed(2))}
 return `<svg class="lcmedal" viewBox="0 0 200 200" role="img" aria-label="${kind} seal"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset=".55" stop-color="${P[1]}"/><stop offset="1" stop-color="${P[2]}"/></linearGradient>`
 +`<path id="${id}t" d="M100,100 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0"/><path id="${id}b" d="M100,100 m-74,0 a74,74 0 0,0 148,0"/></defs>`
 +`<circle cx="100" cy="100" r="99" fill="#f8f7f2"/><polygon points="${pts.join(' ')}" fill="url(#${id}g)"/><circle cx="100" cy="100" r="82" fill="${P[3]}"/>`
 +`<circle cx="100" cy="100" r="79" fill="none" stroke="url(#${id}g)" stroke-width="2"/><circle cx="100" cy="100" r="53" fill="none" stroke="url(#${id}g)" stroke-width="1.2"/>`
 +`<text font-family="Inter,sans-serif" font-weight="600" font-size="12.5" letter-spacing="2.2" fill="${P[4]}"><textPath href="#${id}t" startOffset="25%" text-anchor="middle">TILBRIDGE</textPath></text>`
 +`<text font-family="Inter,sans-serif" font-weight="600" font-size="10" letter-spacing="1.6" fill="${P[4]}"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">ENGLISH LANGUAGE LEARNING</textPath></text>`
 +`<text x="38" y="104" font-size="9" fill="${P[4]}" text-anchor="middle">★</text><text x="162" y="104" font-size="9" fill="${P[4]}" text-anchor="middle">★</text><image href="${P[5]}" x="55" y="77" width="90" height="48"/></svg>`}
const CSS=`/* certificate: the approved picture (1176 × 832) with the learner's details placed on top; positions are % of the picture */
.lc{position:relative;container-type:inline-size;aspect-ratio:1176/832;overflow:hidden;color:#14294a;text-align:center;border-radius:4px;box-shadow:0 4px 20px #0003;background:#f7f6f1;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.lc>*{position:absolute}.lcbg{inset:0;width:100%;height:100%;display:block;pointer-events:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.lc img,.lc svg{pointer-events:none;-webkit-touch-callout:none}
.lcname{left:8%;right:8%;top:42.6%;height:11.6%;display:flex;align-items:center;justify-content:center;font:400 7cqw/1 "Alex Brush",cursive;white-space:nowrap}
.lcname.lcyr{font:italic 400 5.4cqw/1 Georgia,"Times New Roman",serif}
.lcv{top:72.9%;width:19%;transform:translateX(-50%);font:500 1.45cqw/1.4 Inter,sans-serif;white-space:nowrap}.lcdate{left:40%}.lcscore{left:59.7%}.lcid{left:79.4%;width:21%;font-size:1.3cqw}
.lcsign{left:11.75%;width:18%;top:78.4%;display:block}
.lcsl{left:9%;width:23.5%;top:87.7%;font:500 1.05cqw/1.3 Inter,sans-serif}.lcsl2{left:9%;width:23.5%;top:90.1%;font:400 .9cqw/1.3 Inter,sans-serif;color:#4a5a69}
.lcmedal{left:45.32%;top:80.05%;width:9.354%;aspect-ratio:1;display:block}
.lcqr{left:79%;top:79.9%;width:5.3%;transform:translateX(-50%)}.lcqr svg,.lcqr .ph{width:100%;height:auto;aspect-ratio:1;display:block}
.lcvf{left:79.1%;top:89.5%;width:30%;transform:translateX(-50%);font:400 .85cqw/1.3 Inter,sans-serif;color:#4a5a69;overflow-wrap:anywhere}
.lcnote{left:0;right:0;top:93.3%;font:400 .78cqw/1.3 Inter,sans-serif;color:#5a6875}
@media print{#print.cert .lc{box-shadow:none;border-radius:0;width:297mm;height:209.5mm;aspect-ratio:auto}#print.cert,#print.cert .czw{height:209.5mm;overflow:hidden;break-after:avoid;break-inside:avoid}}
.czw{container-type:inline-size;width:100%;max-width:760px;margin:12px auto}
.lcrev{left:0;right:0;top:38%;font:700 7cqw/1 Inter,sans-serif;letter-spacing:.6cqw;color:#c0392b55;transform:rotate(-14deg);pointer-events:none}
.lcsmp{color:#1c2f5526;font-size:8.5cqw}
`;let added=false;
function doc(c,v,qr){if(!added&&document.head){const s=document.createElement('style');s.textContent=CSS;document.head.append(s);added=true}
 const cyr=/[\u0400-\u04FF]/.test(c.name);
 return `<div class="czw"><div class="lc"><img class="lcbg" src="${PIC[c.book]||'img/cert-a1.jpg'}" alt="">
 <div class="lcname${cyr?' lcyr':''}" lang="${cyr?'kk':'en'}">${E(c.name)}</div>
 <div class="lcv lcdate">${E(c.date)}</div><div class="lcv lcscore">${E(c.avg)}%</div><div class="lcv lcid">ID ${E(c.id)}</div>
 <img class="lcsign" src="img/signature.png" alt="Signature"><div class="lcsl">TilBridge · English ${LVL(c.book)}, Lessons 1–${E(c.lessons)}</div><div class="lcsl2">Issued in the TilBridge app</div>
 ${seal({Completed:'silver',Excellence:'navy'}[c.level]||'gold')}
 <div class="lcqr">${qr||'<div class="ph"></div>'}</div>
 <div class="lcnote">TilBridge қолданбасында оқығанын растайды. Ресми тіл сертификаты емес (CEFR, IELTS).</div>
 ${c.status==='revoked'?'<div class="lcrev" lang="en">REVOKED</div>':''}${c.status==='sample'?'<div class="lcrev lcsmp" aria-hidden="true">ҮЛГІ · SAMPLE</div>':''}</div></div>`}
/* The certificate as one PNG file, for "Download". The page shows the details as text over a blank picture, so saving
   the picture itself gives a certificate without the name: this draws everything into one image instead.
   Positions and sizes are the same % of the picture as the CSS above (1cqw = 1% of the width). */
async function png(c,qr){const W=2352,H=1664,u=W/100,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const img=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('image '+String(src).slice(0,40)));i.src=src});
 const svgImg=(t,n)=>{t=t.replace(/^<svg(?![^>]*xmlns=)/,'<svg xmlns="http://www.w3.org/2000/svg"').replace(/^<svg/,`<svg width="${n}" height="${n}"`);return img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t))};
 const dataURL=async src=>{const b=await (await fetch(src)).blob();return await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)})};
 const cyr=/[\u0400-\u04FF]/.test(c.name),nameFont=cyr?'italic 400 %px Georgia,"Times New Roman",serif':'400 %px "Alex Brush",cursive';
 try{await Promise.all([document.fonts.load(nameFont.replace('%',100),c.name),document.fonts.load('500 30px Inter'),document.fonts.load('400 30px Inter'),document.fonts.load('700 30px Inter')])}catch(e){}
 g.drawImage(await img(PIC[c.book]||'img/cert-a1.jpg'),0,0,W,H);
 const text=(t,x,y,font,color,maxW)=>{g.font=font;g.fillStyle=color||'#14294a';g.textAlign='center';g.textBaseline='middle';g.fillText(String(t??''),x,y,maxW)};
 let fs=(cyr?5.4:7)*u;g.font=nameFont.replace('%',fs);const nw=g.measureText(c.name).width;if(nw>84*u)fs*=84*u/nw;   // a long name gets smaller, never cut
 text(c.name,50*u,H*.484,nameFont.replace('%',fs));
 const vy=H*.729+.7*1.45*u;text(c.date,40*u,vy,`500 ${1.45*u}px Inter,sans-serif`);text(c.avg+'%',59.7*u,vy,`500 ${1.45*u}px Inter,sans-serif`);text('ID '+c.id,79.4*u,H*.729+.7*1.3*u,`500 ${1.3*u}px Inter,sans-serif`,null,21*u);
 const sg=await img('img/signature.png');g.drawImage(sg,11.75*u,H*.784,18*u,18*u*sg.height/sg.width);
 text(`TilBridge · English ${LVL(c.book)}, Lessons 1–${c.lessons}`,20.75*u,H*.877+.65*1.05*u,`500 ${1.05*u}px Inter,sans-serif`,null,23.5*u);
 text('Issued in the TilBridge app',20.75*u,H*.901+.65*.9*u,`400 ${.9*u}px Inter,sans-serif`,'#4a5a69',23.5*u);
 let sl=seal({Completed:'silver',Excellence:'navy'}[c.level]||'gold','png');const lg=(sl.match(/href="(img\/[^"]+)"/)||[])[1];
 if(lg)sl=sl.replace(lg,await dataURL(lg));g.drawImage(await svgImg(sl,600),45.32*u,H*.8005,9.354*u,9.354*u);
 if(qr)try{g.fillStyle='#fff';g.drawImage(await svgImg(qr,400),(79-2.65)*u,H*.799,5.3*u,5.3*u)}catch(e){}
 text('TilBridge қолданбасында оқығанын растайды. Ресми тіл сертификаты емес (CEFR, IELTS).',50*u,H*.933+.65*.78*u,`400 ${.78*u}px Inter,sans-serif`,'#5a6875');
 if(c.status==='revoked'||c.status==='sample'){g.save();g.translate(50*u,H*.38+3.5*u);g.rotate(-14*Math.PI/180);const sm=c.status==='sample';
  text(sm?'ҮЛГІ · SAMPLE':'REVOKED',0,0,`700 ${(sm?8.5:7)*u}px Inter,sans-serif`,sm?'#1c2f5526':'#c0392b55');g.restore()}
 return await new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error('no image')),'image/png'))}
/* save the PNG: a download where the browser allows it, otherwise the share sheet (iPhone) */
async function save(c,qr){const b=await png(c,qr),n=`TilBridge-certificate-${c.id}.png`;
 try{const f=new File([b],n,{type:'image/png'});if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]}))return await navigator.share({files:[f],title:'TilBridge certificate'})}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
return{doc,seal,level:LVL,png,save}})();
