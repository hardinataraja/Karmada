// Animasi GSAP. Aplikasi tetap jalan normal jika GSAP gagal dimuat.
document.addEventListener('DOMContentLoaded',()=>{
  const g=window.gsap;
  if(!g||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const q=s=>[...document.querySelectorAll(s)];
  const enter=(els,from={},stagger=.06)=>els.length&&g.fromTo(els,{autoAlpha:0,y:28,...from},{autoAlpha:1,y:0,x:0,scale:1,rotation:0,duration:.6,stagger,ease:'back.out(1.5)',overwrite:true,clearProps:'transform,opacity,visibility'});
  const page=()=>enter(q('.page-section.active :is(.welcome-row,.page-title-row,.stat-card,.panel,.vehicle-card,tbody tr)'),{scale:.96},.05);
  const watch=(el,fn)=>new MutationObserver(fn).observe(el,{attributes:true,attributeFilter:['class']});
  q('.page-section').forEach(s=>watch(s,()=>{const on=s.classList.contains('active');if(on&&!s.dataset.on)page();s.dataset.on=on?'1':''}));
  const shell=document.querySelector('#appShell');let shown=false;
  watch(shell,()=>{const on=!shell.classList.contains('hidden');if(on&&!shown){page();enter(q('.sidebar .nav-item'),{x:-30,y:0})}shown=on});
  const modal=document.querySelector('#modalLayer');
  watch(modal,()=>{if(modal.classList.contains('hidden'))return;enter(q('.modal-card'),{y:90,scale:.92},0);enter(q('.modal-form>*'),{y:16},.04)});
  const last={},tweens={};
  document.addEventListener('karmada:render',()=>['statActive','statRevenue','statAttention'].forEach(id=>{
    const el=document.getElementById(id),text=el.textContent,end=+text.replace(/\D/g,'');
    tweens[id]?.kill();
    if(last[id]===end)return;
    last[id]=end;const o={n:0};
    tweens[id]=g.to(o,{n:end,duration:1.1,ease:'power3.out',onUpdate:()=>{const n=Math.round(o.n).toLocaleString('id-ID');el.textContent=id==='statRevenue'?'Rp '+n:n},onComplete:()=>{el.textContent=text}});
  }));
  // Tombol utama mengikuti kursor (hanya perangkat dengan mouse)
  if(matchMedia('(pointer:fine)').matches)q('.btn-primary').forEach(b=>{
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();g.to(b,{x:(e.clientX-r.left-r.width/2)*.2,y:(e.clientY-r.top-r.height/2)*.3,duration:.3})});
    b.addEventListener('pointerleave',()=>g.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'}));
  });
});
