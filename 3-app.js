const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
document.querySelectorAll('[data-count]').forEach(el=>{const t=+el.dataset.count;let n=0;const s=el.dataset.suffix||'';const step=()=>{n+=Math.ceil(t/40);if(n>=t)n=t;el.textContent=n+s;if(n<t)requestAnimationFrame(step)};new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){step();o.disconnect()}}).observe(el)});
if(location.hash==='#static'){document.head.insertAdjacentHTML('beforeend','<style>.rv{transition:none!important}</style>');document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))}
