{
const $=id=>document.getElementById(id);
const H=document.documentElement,still=H.classList.contains('still'),fine=matchMedia('(pointer:fine)').matches;
/* counters */
const fmt=(v,el)=>{const dec=+(el.dataset.dec||0);return el.dataset.k?Math.round(v).toLocaleString('en-US'):v.toFixed(dec)};
const count=el=>{const to=+el.dataset.to;if(still){el.textContent=fmt(to,el);return}let t0=null;const run=ts=>{t0??=ts;const k=Math.min(1,(ts-t0)/1600),e=1-Math.pow(1-k,4);el.textContent=fmt(to*e,el);if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)};

/* reveal */
const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const t=e.target;t.classList.add('in');t.querySelectorAll('.cnt').forEach(count);if(t.classList.contains('cnt'))count(t);io.unobserve(t)}},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,.stat').forEach(el=>io.observe(el));
if(still)document.querySelectorAll('.cnt').forEach(count);

/* lead track */
const lead=$('lead'),lis=[...document.querySelectorAll('#steps li')];
const lio=new IntersectionObserver(es=>{if(es[0].isIntersecting){lead.classList.add('go');lis.forEach((li,i)=>setTimeout(()=>li.classList.add('on'),still?0:200+i*700));const m=document.querySelector('#mini .crab');setTimeout(()=>m&&m.classList.remove('walk'),3500);lio.disconnect()}},{threshold:.35});
lio.observe(lead);

/* scroll effects */
const prog=$('prog'),hdr=$('hdr'),walker=$('walker'),beach=$('beach'),spine=$('spine'),tl=$('tl'),jobEls=[...document.querySelectorAll('.job')];
let lastY=scrollY,walkT=null,ticking=false;
const onScroll=()=>{ticking=false;const y=scrollY,dh=document.documentElement.scrollHeight-innerHeight;
 prog.style.transform=`scaleX(${dh>0?y/dh:0})`;
 hdr.classList.toggle('solid',y>30);hdr.classList.toggle('hide',y>lastY&&y>500);lastY=y;
 const br=beach.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight-br.top)/(innerHeight+br.height)));
 const maxX=br.width-walker.offsetWidth;walker.style.transform=`translateX(${(p*maxX).toFixed(1)}px)`;
 const wc=walker.firstElementChild;if(wc&&!still){wc.classList.add('walk');clearTimeout(walkT);walkT=setTimeout(()=>wc.classList.remove('walk'),180)}
 const tr=tl.getBoundingClientRect();const fp=Math.min(1,Math.max(0,(innerHeight*.6-tr.top)/tr.height));spine.style.height=(fp*100).toFixed(1)+'%';
 const lineY=tr.top+fp*tr.height;jobEls.forEach(j=>j.classList.toggle('hit',j.getBoundingClientRect().top+40<=lineY+2));
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);onScroll();

/* pointer: eyes follow, cursor ring, magnetic, spotlight */
let mx=innerWidth/2,my=innerHeight/2;
const pups=()=>document.querySelectorAll('.crab .pup');
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;
 if(still)return;
 pups().forEach(p=>{const r=p.ownerSVGElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const cx=r.left+r.width*.47,cy=r.top+r.height*.24;const a=Math.atan2(my-cy,mx-cx),d=Math.min(1,Math.hypot(mx-cx,my-cy)/300);p.setAttribute('transform',`translate(${(Math.cos(a)*6*d).toFixed(2)} ${(Math.sin(a)*6*d).toFixed(2)})`)});
},{passive:true});
if(fine&&!still){
 const cur=$('cur'),dot=$('cdot');let cx=mx,cy=my;
 const loop=()=>{cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px)`;dot.style.transform=`translate(${mx}px,${my}px)`;requestAnimationFrame(loop)};loop();
 document.addEventListener('pointerover',e=>{cur.classList.toggle('big',!!e.target.closest('a,button,.case,.lrow'))});
 document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})});
 const stage=$('stage');stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$('hcrab').style.transform=`translate(${x*24}px,${y*18}px) rotate(${x*6}deg)`});stage.addEventListener('pointerleave',()=>{$('hcrab').style.transform=''});
}
document.querySelectorAll('.case').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

/* copy email */
const cp=$('copy');cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('annurag2402@gmail.com');cp.textContent='Copied'}catch(e){cp.textContent='Select the address to copy'}setTimeout(()=>cp.textContent='Copy email',2200)});
}
