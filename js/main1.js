/* Loader, hero, and all page interactions */
{
const lc=document.getElementById('lcrab');lc.innerHTML=crab({closed:true});
const h=document.documentElement;
if(!h.classList.contains('still')){
 let t0=null;const pct=document.getElementById('pct'),bar=document.getElementById('lbar'),L=document.getElementById('loader');
 const go=ts=>{t0??=ts;const v=Math.min(100,Math.round((ts-t0)/16));pct.textContent=String(v).padStart(2,'0')+'%';bar.style.width=v+'%';
  if(v<100)requestAnimationFrame(go);else{lc.innerHTML=crab({});document.getElementById('lmsg').textContent='Dart is up';document.querySelector('#loader .zz').style.visibility='hidden';setTimeout(()=>{L.classList.add('out');h.classList.add('ready')},450)}};
 requestAnimationFrame(go);
}
}
document.getElementById('hcrab').innerHTML=crab({phone:true,dash:true});
document.getElementById('mcrab').innerHTML=crab({});
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=document.documentElement,still=H.classList.contains('still'),fine=matchMedia('(pointer:fine)').matches;

/* stars */
const sky=$('sky');let st='';for(let i=0;i<46;i++){st+=`<i style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*100).toFixed(1)}%;animation-delay:-${(Math.random()*4).toFixed(2)}s;animation-duration:${(3+Math.random()*4).toFixed(1)}s"></i>`}sky.innerHTML=st;

/* tickers */
const t1=['Flutter','React Native','Kotlin','Swift','React','Next.js','TypeScript','Node.js','Firebase','IBM Sterling OMS'];
const t2=['Listen','Plan','Build','Review','Test','Ship','Repeat'];
$('t1').innerHTML=[...t1,...t1].map(t=>`<span>${esc(t)}</span>`).join('');
$('t2').innerHTML=[...t2,...t2,...t2,...t2].map(t=>`<span>${esc(t)}</span>`).join('');

/* qr + feed */
let q='';for(let i=0;i<81;i++){const r=Math.floor(i/9),c=i%9,f=(r<3&&c<3)||(r<3&&c>5)||(r>5&&c<3);const fi=f&&!((r%6===1)&&(c%6===1))&&!(r===1&&c===7);q+=`<i class="${f?(fi?'':'o'):(Math.random()>.5?'':'o')}"></i>`}$('qr').innerHTML=q;
const cols=['#FF6A4D','#B8C9B4','#F4EFE6','#FF6A4D','#B8C9B4'];
const fm=cols.map((c,i)=>`<div class="msg"><i style="--c:${c}"></i><span style="max-width:${50+((i*17)%40)}%"></span><b>${['12','8','31','5','19'][i]}</b></div>`).join('');$('feed').innerHTML=fm+fm;

/* launches */
const launches=[
 {t:'Jewellery retailer',p:'Storefront and Android app for an established jewellery business. Details under NDA.',l:[],nda:1},
 {t:'Agrioxen',p:'Agri commerce: Flutter customer, delivery and admin apps, plus a PHP web app.',l:[['agrioxen.in','https://agrioxen.in'],['Google Play','https://play.google.com/store/apps/details?id=com.agrioxen.ecommerce']]},
 {t:'WorkPluss',p:'Jobs platform with a public website and a published Android app.',l:[['workpluss.com','https://workpluss.com'],['Google Play','https://play.google.com/store/apps/details?id=com.jobs.workpluss']]},
 {t:'Kyne',p:'Booking app for beauty professionals, published on Android.',l:[['Google Play','https://play.google.com/store/apps/details?id=com.kyne.professional']]},
 {t:'Quantarch',p:'Full-stack business app: React and Vite on a Laravel 12 API with Sanctum auth.',l:[]},
 {t:'Shrutratna',p:'Business web app in React 19 with Redux Toolkit, routing and i18n, on a PHP back end.',l:[]}
];
$('lrows').innerHTML=launches.map((x,i)=>`<div class="lrow rv" style="--d:${(i*.06).toFixed(2)}s"><h3>${esc(x.t)}</h3><p>${esc(x.p)}</p><div class="links">${x.l.length?x.l.map(([a,h])=>`<a href="${esc(h)}">${esc(a)}</a>`).join(''):`<span class="priv">${x.nda?'Under NDA':'Private repository'}</span>`}</div></div>`).join('');

/* skills */
const sk=[
 {t:'Mobile',n:'01',p:'Cross-platform first, native when the feature needs it.',i:['Flutter','Dart','React Native (Expo)','Kotlin','Jetpack Compose','Swift','SwiftUI','Platform channels','Firebase']},
 {t:'Web and API',n:'02',p:'Front ends that share a design system, APIs that stay documented.',i:['React','Next.js','TypeScript','Node.js','Express','PHP / Laravel','PostgreSQL','REST APIs']},
 {t:'Delivery',n:'03',p:'The shell that keeps a team moving.',i:['Clean Architecture','Code review','Unit and widget tests','GitHub Actions','Fastlane','Play Store releases','App Store releases','Agile sprints','Estimation']}
];
$('sk').innerHTML=sk.map((x,i)=>`<div class="sk rv" style="--d:${i*.12}s"><div><h3>${esc(x.t)}</h3><p>${esc(x.p)}</p><ul>${x.i.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></div></div>`).join('');

/* steps */
const steps=[['Listen','Run client requirement workshops and write down what the business actually needs.'],['Plan','Turn requirements into module plans, estimates, resourcing and sprint work.'],['Build and review','Pair on tricky features, review every pull request, untangle cross-team dependencies.'],['Test','Work defects through with QA until the release candidate is clean.'],['Ship','Coordinate Google Play and App Store releases and stay close for the first days live.']];
$('steps').innerHTML=steps.map(([t,p],i)=>`<li><span class="n">Step ${i+1}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></li>`).join('');

/* jobs */
const jobs=[
 {d:'Aug 2026 to now',t:'Module Lead',c:'Buildnetic, remote',cur:1,b:['Lead mobile and web engineering: Flutter, Kotlin with Jetpack Compose, Swift with SwiftUI, and React with TypeScript.','Set modular architecture standards and guide native versus cross-platform decisions.','Enterprise supply chain on IBM Sterling OMS: inventory search and shipment lifecycle workflows.','Coordinate Google Play and App Store releases and production troubleshooting.']},
 {d:'Jan to Aug 2026',t:'Mobile Lead',c:'Buildnetic, Singapore',b:['Led mobile delivery across client projects in React Native (Expo).','Guided developers, reviewed code and worked directly with clients on requirements.']},
 {d:'May 2025 to Jan 2026',t:'Senior Software Developer',c:'Rite Technologies, Mumbai',b:['Architected the Flutter payments platform: wallet, NFC and QR.','Wrote Clean Architecture guidelines for the web, Flutter and native Android team.','Added automated signing, staged rollouts and release notes to CI/CD with GitHub Actions and Fastlane.']},
 {d:'May 2024 to May 2025',t:'Software Development Engineer',c:'Rite Technologies, Mumbai',b:['Built the Plaid and Onfido FinTech app and the HealthTech patient-monitoring app.','Improved UI performance with widget-tree refactoring and lazy loading, shipping on two-week sprints.']},
 {d:'Nov 2023 to May 2024',t:'Software Engineer Intern',c:'Rite Technologies, Mumbai',b:['REST and Firebase integrations for FinTech and HealthTech pilots, plus faster app start-up.','Test-first unit and widget tests on payment and authentication modules.']}
];
$('jobs').innerHTML=jobs.map(j=>`<article class="job rv${j.cur?' current':''}"><time>${esc(j.d)}</time><div><h3>${esc(j.t)}</h3><span class="co">${esc(j.c)}</span></div><ul>${j.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></article>`).join('');
const extra=[['Mobile Application Developer','VDigitalize, freelance. Cross-platform apps, Next.js sites and Laravel APIs.','Jan 2025 to Jan 2026'],['Android Developer','Webpie-Tech, freelance. Two Android apps with payment integration.','Oct 2024 to Mar 2025'],['Cyber Security Intern','MAHEN Technologies. Vulnerability assessment and security monitoring.','Aug 2023 to Jul 2024']];
$('extra').innerHTML=extra.map(([b,s,t])=>`<div class="al"><b>${esc(b)}</b><time>${esc(t)}</time><span>${esc(s)}</span></div>`).join('');

/* crabs */
$('walker').innerHTML=crab({cls:'w'});$('mini').innerHTML=crab({cls:'walk'});$('ccrab').innerHTML=crab({cls:'wave'});$('fcrab').innerHTML=crab({});
document.querySelector('#fcrab .crab').style.width='42px';
}
