(()=>{const root=document.getElementById('ad-portfolio');const theme=root.querySelector('#ad-theme'),menu=root.querySelector('#ad-menu'),links=root.querySelector('#ad-links'),dialog=root.querySelector('#ad-detail'),title=root.querySelector('#ad-modal-title'),body=root.querySelector('#ad-modal-body');const applyTheme=(light)=>{root.classList.toggle('light',light);document.documentElement.dataset.portfolioTheme=light?'light':'dark';theme.setAttribute('aria-pressed',String(light));theme.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');theme.innerHTML=light?'<i data-lucide="moon" aria-hidden="true"></i>':'<i data-lucide="sun" aria-hidden="true"></i>';if(typeof lucide!=='undefined')lucide.createIcons({attrs:{width:16,height:16}});try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch(e){}};let light=false;try{light=localStorage.getItem('portfolio-theme')==='light'}catch(e){}applyTheme(light);theme.addEventListener('click',()=>applyTheme(!root.classList.contains('light')));root.querySelector('#ad-year').textContent=new Date().getFullYear();menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});root.querySelectorAll('a[href^="#ad-"]').forEach(a=>a.addEventListener('click',e=>{const target=root.querySelector(a.getAttribute('href'));if(target){e.preventDefault();links.classList.remove('open');menu.setAttribute('aria-expanded','false');target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}}));const open=(heading,content)=>{dialog.classList.remove('ad-shot-modal');title.textContent=heading;body.replaceChildren();body.innerHTML=content;dialog.showModal()};root.querySelectorAll('[data-detail]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.detail==='resume'){open('Resume preview','<p><strong>Alperen Dikici</strong><br>Information Technology · Cybersecurity &amp; Cloud Computing</p><ul><li>New Jersey Institute of Technology — Bachelor’s studies</li><li>Bergen Community College — Information Technology, honors graduate</li><li>Cyvatrix — System administration and cybersecurity project</li></ul><p>For a full resume, please <a href="mailto:alprndkc@gmail.com">contact me by email</a>.</p>')}else{open('Cyvatrix — Project overview','<p>Cyvatrix is an educational cybersecurity awareness application built independently for NJIT IT 340. It runs on three separate front-end, back-end, and database virtual machines.</p><h3>Security implementation</h3><ul><li>bcrypt password hashing and JWT-based authenticated sessions</li><li>TOTP MFA with encrypted secret storage, attempt limits, and replay protection</li><li>Client-side password evaluation, NVD vulnerability search, and persistent checklist data</li><li>UFW rules restrict direct front-end access to the database; custom logging records account events</li></ul><h3>Testing &amp; limitations</h3><p>Functional and security testing was completed in the private lab. Production use would require HTTPS, additional request protections, and a secure account recovery process.</p><div class="ad-actions"><a class="ad-primary" href="https://github.com/alprndikici/Cyvatrix" target="_blank" rel="noopener noreferrer">View GitHub repository</a></div>')}}));root.querySelectorAll('[data-photo]').forEach((b)=>b.addEventListener('click',()=>{const photo=b.querySelector('img');if(photo&&photo.complete&&photo.naturalWidth){title.textContent='Photography';const full=photo.cloneNode();full.loading='eager';full.removeAttribute('decoding');body.replaceChildren(full);dialog.showModal()}else{open('Photography','<p>This photo is temporarily unavailable.</p>')}}));const disclosure=root.querySelector('#ad-cyvatrix-disclosure');
if(disclosure){const summary=disclosure.querySelector('summary');root.querySelector('#ad-cyvatrix-collapse').addEventListener('click',()=>{disclosure.open=false;summary.focus({preventScroll:true});summary.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});}
const gallery=root.querySelector('.ad-cyvatrix-gallery');
if(gallery){
 const tabs=Array.from(gallery.querySelectorAll('[data-shot-src]'));
 const img=gallery.querySelector('#ad-cyvatrix-photo'),button=gallery.querySelector('#ad-cyvatrix-shot'),caption=gallery.querySelector('#ad-cyvatrix-caption');
 let active=tabs[0];
 function selectShot(tab){
   active=tab;
   tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===tab)));
   img.src=tab.dataset.shotSrc;
   img.alt='Cyvatrix '+tab.dataset.shotTitle+' application screenshot';
   img.removeAttribute('width');img.removeAttribute('height');
   button.setAttribute('aria-label','Enlarge Cyvatrix '+tab.dataset.shotTitle+' screenshot');
   caption.textContent=tab.dataset.shotCaption;
 }
 tabs.forEach(tab=>tab.addEventListener('click',()=>selectShot(tab)));
 button.addEventListener('click',()=>{
  title.textContent='Cyvatrix — '+active.dataset.shotTitle;
  const full=document.createElement('img');
  full.src=active.dataset.shotSrc;full.alt=img.alt;
  const note=document.createElement('p');note.textContent=active.dataset.shotCaption;
  body.replaceChildren(full,note);dialog.classList.add('ad-shot-modal');dialog.showModal();
 });
 dialog.addEventListener('close',()=>dialog.classList.remove('ad-shot-modal'));
}
root.querySelector('#ad-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})})();

(()=>{const site=document.getElementById("ad-portfolio"),header=site.querySelector(".ad-header");const update=()=>site.style.setProperty("--opening-header",header.getBoundingClientRect().height+"px");update();if("ResizeObserver" in window)new ResizeObserver(update).observe(header);else window.addEventListener("resize",update);})();
(()=>{const scene=document.querySelector('.ad-network-visual'),canvas=scene?.querySelector('canvas'),ctx=canvas?.getContext('2d');if(!ctx)return;
const root=document.getElementById('ad-portfolio'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const points=[
[.50,.49,5],[.50,.15,3],[.76,.23,4],[.85,.48,3],[.74,.75,4],[.49,.86,3],[.22,.74,3],[.15,.48,4],[.26,.23,3],
[.36,.36,3],[.64,.36,3],[.67,.58,3],[.36,.62,3],[.48,.28,2],[.81,.66,2],[.24,.57,2],[.60,.79,2]
];
const edges=[[0,9],[0,10],[0,11],[0,12],[0,13],[9,8],[9,7],[9,13],[10,2],[10,3],[10,13],[11,3],[11,4],[11,14],[12,6],[12,7],[12,15],[12,5],[13,1],[13,8],[13,2],[14,3],[14,4],[15,6],[15,7],[16,4],[16,5],[16,11],[1,2],[1,8],[2,3],[3,14],[4,16],[5,6],[6,15],[7,8],[9,12],[10,11],[11,12]];
let width=0,height=0,dpr=1,pointer=null,frame=0,visible=true;
function render(t){if(!width||!height)return;const light=root.classList.contains('light'),rgb=light?'23,78,166':'117,179,255',now=reduced.matches?0:t/1000;
ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
ctx.save();ctx.translate(width/2,height/2);for(const [ratio,alpha] of [[.31,.10]]){ctx.beginPath();ctx.arc(0,0,Math.min(width,height)*ratio,0,Math.PI*2);ctx.strokeStyle='rgba('+rgb+','+alpha+')';ctx.setLineDash(ratio===.42?[2,8]:[]);ctx.stroke()}ctx.restore();
const pts=points.map(([x,y,r],i)=>({x:x*width+(i&& !reduced.matches?Math.sin(now*.35+i*1.8)*4:0),y:y*height+(i&&!reduced.matches?Math.cos(now*.31+i*2.1)*4:0),r}));
for(let i=0;i<edges.length;i++){const [a,b]=edges[i],u=pts[a],v=pts[b];let close=pointer&&(Math.hypot(u.x-pointer.x,u.y-pointer.y)<80||Math.hypot(v.x-pointer.x,v.y-pointer.y)<80);ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(v.x,v.y);ctx.strokeStyle='rgba('+rgb+','+(close?.63:(light?.20:.23))+')';ctx.lineWidth=close?1.6:.9;ctx.stroke();
if(i%5===0&&!reduced.matches){let p=(now*.14+i*.19)%1;ctx.beginPath();ctx.arc(u.x+(v.x-u.x)*p,u.y+(v.y-u.y)*p,1.8,0,2*Math.PI);ctx.fillStyle='rgba('+rgb+',.78)';ctx.fill()}}
for(let i=1;i<pts.length;i++){const n=pts[i];let near=pointer&&Math.hypot(n.x-pointer.x,n.y-pointer.y)<70;ctx.beginPath();ctx.arc(n.x,n.y,n.r+(near?2:0),0,Math.PI*2);ctx.fillStyle=light?'#e9f2ff':'#102033';ctx.fill();ctx.strokeStyle='rgba('+rgb+','+(near?.98:.78)+')';ctx.lineWidth=1.3;ctx.stroke()}
const n=pts[0];const g=ctx.createRadialGradient(n.x,n.y,4,n.x,n.y,57);g.addColorStop(0,'rgba('+rgb+',.25)');g.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(n.x,n.y,57,0,2*Math.PI);ctx.fill();ctx.fillStyle=light?'#edf4ff':'#112238';ctx.strokeStyle='rgba('+rgb+',.9)';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(n.x,n.y,24,0,Math.PI*2);ctx.fill();ctx.stroke();
// central secure-node glyph, drawn in the same tone as the network
ctx.save();ctx.translate(n.x,n.y);ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(10,-8);ctx.lineTo(10,1);ctx.quadraticCurveTo(9,9,0,14);ctx.quadraticCurveTo(-9,9,-10,1);ctx.lineTo(-10,-8);ctx.closePath();ctx.strokeStyle='rgba('+rgb+',.95)';ctx.lineWidth=1.8;ctx.stroke();ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(-1,4);ctx.lineTo(6,-4);ctx.stroke();ctx.restore();}
function loop(t){frame=0;render(t);if(visible&&!reduced.matches&&width&&height)frame=requestAnimationFrame(loop)}
function start(){if(!frame&&visible&&!reduced.matches&&width&&height)frame=requestAnimationFrame(loop)}
function resize(){const r=scene.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);render(performance.now());start()}
scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};if(reduced.matches)render(0)});scene.addEventListener('pointerleave',()=>{pointer=null;if(reduced.matches)render(0)});
new ResizeObserver(resize).observe(scene);new MutationObserver(()=>render(performance.now())).observe(root,{attributes:true,attributeFilter:['class']});new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible&&frame){cancelAnimationFrame(frame);frame=0}else start()}).observe(scene);
reduced.addEventListener('change',()=>{if(reduced.matches&&frame){cancelAnimationFrame(frame);frame=0}render(performance.now());start()});resize()})();
