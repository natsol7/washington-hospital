const items=[...document.querySelectorAll('.shot')],d=document.querySelector('dialog'),s=document.getElementById('stage'),m=s.firstElementChild,cap=document.getElementById('cap');
let i=0,z=1,x=null;
function zoom(v){z=Math.min(4,Math.max(1,v));s.classList.toggle('z',z>1);s.style.setProperty('--w',z*100+'%')}
function show(n){i=(n+items.length)%items.length;zoom(1);s.scrollTo(0,0);m.src=items[i].href;m.alt=items[i].textContent;cap.textContent=`${m.alt} (${i+1} of ${items.length})`}
items.forEach((a,n)=>a.onclick=e=>{e.preventDefault();show(n);d.showModal()});
const act={prev:()=>show(i-1),next:()=>show(i+1),in:()=>zoom(z+.5),out:()=>zoom(z-.5),close:()=>d.close()};
d.querySelectorAll('[data-a]').forEach(b=>b.onclick=act[b.dataset.a]);
if(items.length<2)d.querySelectorAll('[data-a=prev],[data-a=next]').forEach(b=>b.hidden=true);
m.onclick=()=>zoom(z>1?1:2);
d.onkeydown=e=>{const k={ArrowLeft:'prev',ArrowRight:'next','+':'in','=':'in','-':'out'}[e.key];if(k){e.preventDefault();act[k]()}};
s.ontouchstart=e=>x=z===1&&e.touches.length===1?e.touches[0].clientX:null;
s.ontouchend=e=>{if(x===null)return;const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>60)show(i+(dx<0?1:-1))};
