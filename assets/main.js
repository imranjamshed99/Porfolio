{
const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* "here now": the visitor's country, guessed from the browser's own time zone or language. Nothing is sent anywhere. */
(()=>{const el=document.getElementById('hereNow'),fl=document.getElementById('hereFlag');if(!el)return;
 const TZ={Karachi:'PK',Kolkata:'IN',Calcutta:'IN',Dubai:'AE',Riyadh:'SA',Qatar:'QA',Kuwait:'KW',Bahrain:'BH',Muscat:'OM',Dhaka:'BD',Colombo:'LK',Kathmandu:'NP',Kabul:'AF',Tehran:'IR',Baghdad:'IQ',Amman:'JO',Beirut:'LB',Jerusalem:'IL',Tel_Aviv:'IL',Singapore:'SG',Kuala_Lumpur:'MY',Jakarta:'ID',Manila:'PH',Bangkok:'TH',Ho_Chi_Minh:'VN',Saigon:'VN',Hong_Kong:'HK',Shanghai:'CN',Taipei:'TW',Tokyo:'JP',Seoul:'KR',Tashkent:'UZ',Almaty:'KZ',
  London:'GB',Dublin:'IE',Lisbon:'PT',Madrid:'ES',Paris:'FR',Brussels:'BE',Amsterdam:'NL',Luxembourg:'LU',Berlin:'DE',Zurich:'CH',Vienna:'AT',Rome:'IT',Prague:'CZ',Warsaw:'PL',Budapest:'HU',Copenhagen:'DK',Stockholm:'SE',Oslo:'NO',Helsinki:'FI',Tallinn:'EE',Riga:'LV',Vilnius:'LT',Athens:'GR',Bucharest:'RO',Sofia:'BG',Belgrade:'RS',Zagreb:'HR',Istanbul:'TR',Kyiv:'UA',Kiev:'UA',Moscow:'RU',
  Cairo:'EG',Casablanca:'MA',Tunis:'TN',Lagos:'NG',Accra:'GH',Nairobi:'KE',Addis_Ababa:'ET',Johannesburg:'ZA',
  New_York:'US',Chicago:'US',Denver:'US',Los_Angeles:'US',Phoenix:'US',Anchorage:'US',Honolulu:'US',Detroit:'US',Indianapolis:'US',Boise:'US',Toronto:'CA',Vancouver:'CA',Edmonton:'CA',Winnipeg:'CA',Halifax:'CA',Regina:'CA',St_Johns:'CA',Montreal:'CA',
  Mexico_City:'MX',Bogota:'CO',Lima:'PE',Santiago:'CL',Buenos_Aires:'AR',Sao_Paulo:'BR',Montevideo:'UY',Caracas:'VE',Panama:'PA',Costa_Rica:'CR',
  Sydney:'AU',Melbourne:'AU',Brisbane:'AU',Perth:'AU',Adelaide:'AU',Hobart:'AU',Darwin:'AU',Auckland:'NZ'};
 let cc='';try{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';cc=TZ[z.split('/').pop()]||''}catch(e){}
 if(!cc){const m=(navigator.language||'').match(/-([A-Z]{2})$/i);if(m)cc=m[1].toUpperCase()}
 if(!cc)return;let name=cc;try{name=new Intl.DisplayNames(['en'],{type:'region'}).of(cc)||cc}catch(e){}
 const flag=[...cc].map(c=>String.fromCodePoint(127397+c.charCodeAt(0))).join('');
 const im=new Image();im.alt='';im.width=22;im.height=22;im.src='https://flagcdn.com/w80/'+cc.toLowerCase()+'.png';
 im.onerror=()=>{fl.textContent=flag;fl.classList.add('emo')};fl.appendChild(im);
 el.title='You are visiting from '+name;el.setAttribute('aria-label','You are visiting from '+name);el.hidden=false})();
/* keep the address clean: imranjamshed.com, no index.html and no #section */
(()=>{const clean=()=>{try{const p=location.pathname.replace(/\/index\.html$/,'/');if(location.hash||p!==location.pathname)history.replaceState(history.state,'',p+location.search)}catch(e){}};
 addEventListener('hashchange',()=>setTimeout(clean,0));
 if(location.hash)addEventListener('load',()=>setTimeout(clean,700),{once:true});else clean()})();
const EMAIL='imranjamshed99@gmail.com';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* theme: saved choice, else system; circular reveal from the switch (like the reference) */
const getT=()=>root.dataset.ij==='light'?'light':'dark';
/* remember the choice everywhere we can: localStorage, sessionStorage, and window.name (survives reloads even where storage is blocked) */
const saveT=t=>{try{localStorage.setItem('ij-theme-v2',t)}catch(e){}try{sessionStorage.setItem('ij-theme-v2',t)}catch(e){}
  try{window.name=(window.name||'').replace(/(^|;)ij-theme-v2=(light|dark)/,'')+';ij-theme-v2='+t}catch(e){}};
const applyT=t=>{root.setAttribute('data-ij',t);const b=$('#tog');if(b){b.setAttribute('aria-checked',t==='dark');b.title=t==='dark'?'Switch to light theme':'Switch to dark theme'}};
applyT(getT());
const setTheme=(t,origin)=>{
  const run=()=>{applyT(t);saveT(t)};
  if(!origin||!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){run();return}
  root.classList.add('vt-theme');
  let vt;try{vt=document.startViewTransition(run)}catch(e){root.classList.remove('vt-theme');run();return}
  const {x,y}=origin,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  vt.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:560,easing:'cubic-bezier(0.4,0,0.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
  vt.finished.finally(()=>root.classList.remove('vt-theme'));
};
$('#tog')?.setAttribute('role','switch');
$('#tog')?.addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();setTheme(getT()==='dark'?'light':'dark',{x:r.left+r.width/2,y:r.top+r.height/2})});

/* nav glider + active link */
const links=$$('.nav__link'),glider=$('.nav__glider');
const moveG=el=>{if(!glider||!el)return;glider.style.opacity=1;glider.style.width=el.offsetWidth+'px';glider.style.transform=`translateX(${el.offsetLeft}px)`};
const setOn=key=>{links.forEach(l=>l.classList.toggle('on',l.dataset.k===key));moveG(links.find(l=>l.dataset.k===key))};
const page=document.body.dataset.page;
if(page==='case')setOn('W');
else{
  const secs=[['H','top'],['W','work'],['S','side-projects'],['A','about']].map(([k,id])=>[k,document.getElementById(id)]).filter(x=>x[1]);
  const spy=()=>{let k='H';secs.forEach(([kk,el])=>{if(el.getBoundingClientRect().top<innerHeight*.4)k=kk});setOn(k)};
  addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);spy();
}
links.forEach(l=>{l.addEventListener('mouseenter',()=>moveG(l));});
$('.nav__links')?.addEventListener('mouseleave',()=>moveG(links.find(l=>l.classList.contains('on'))));

/* keyboard shortcuts H W S A C */
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||/input|textarea|select/i.test(document.activeElement?.tagName))return;
  if(e.key==='Escape'){closeAll();return}
  const l=links.find(x=>x.dataset.k===e.key.toUpperCase());
  if(l){e.preventDefault();l.click()}
  if(e.key.toUpperCase()==='C'){e.preventDefault();togglePop()}
});

/* mobile menu sheet */
const sheet=$('#sheet');
$('#openMenu')?.addEventListener('click',()=>sheet.classList.add('open'));
$('#closeMenu')?.addEventListener('click',()=>sheet.classList.remove('open'));
sheet?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>sheet.classList.remove('open')));

/* contact popover */
const pop=$('#popBox'),pb=$('#popBtn');
const togglePop=()=>{if(!pop)return;const o=!pop.classList.contains('open');pop.classList.toggle('open',o);pb.setAttribute('aria-expanded',o)};
const closeAll=()=>{pop?.classList.remove('open');pb?.setAttribute('aria-expanded','false');sheet?.classList.remove('open')};
pb?.addEventListener('click',e=>{e.stopPropagation();togglePop()});
document.addEventListener('click',e=>{if(pop&&!pop.contains(e.target)&&e.target!==pb)pop.classList.remove('open')});

/* copy email */
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const s=b.querySelector('span')||b,old=s.textContent;
  try{await navigator.clipboard.writeText(EMAIL);s.textContent='Copied!'}catch(e){s.textContent=EMAIL}setTimeout(()=>s.textContent=old,2200)}));

/* footer email: hover shows a tooltip, click copies */
$$('[data-copy-mail]').forEach(b=>{const tip=b.querySelector('.mail-cp__tip');let tm;
  b.addEventListener('click',async()=>{clearTimeout(tm);
    try{await navigator.clipboard.writeText(EMAIL);tip.textContent='Copied!';b.classList.add('is-copied')}
    catch(e){location.href='mailto:'+EMAIL;return}
    tm=setTimeout(()=>{tip.textContent='Click to copy';b.classList.remove('is-copied')},1800)});
  b.addEventListener('mouseleave',()=>{if(!b.classList.contains('is-copied'))tip.textContent='Click to copy'})});

/* clock */
const ck=$('#clock');
if(ck){const tick=()=>{try{ck.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Karachi'}).format(new Date())}catch(e){}};tick();setInterval(tick,20000)}
$$('.yr-now').forEach(e=>e.textContent=new Date().getFullYear());

/* count-up stats: data-count="3.1" data-pre="€" data-suf="M" data-dec="1" */
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;cio.unobserve(el);if(rm)return;
  const n=+el.dataset.count,d=+(el.dataset.dec||0),pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=performance.now();
  const st=t=>{const p=Math.min(1,(t-t0)/1300),v=n*(1-Math.pow(1-p,3));el.textContent=pre+v.toFixed(d)+suf;if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.5});
$$('[data-count]').forEach(el=>cio.observe(el));

/* carousel */
const rail=$('#rail');
if(rail){const step=()=>(rail.firstElementChild?.getBoundingClientRect().width||300)+16;
  $('#rPrev').addEventListener('click',()=>rail.scrollBy({left:-step(),behavior:'smooth'}));
  $('#rNext').addEventListener('click',()=>rail.scrollBy({left:step(),behavior:'smooth'}));
  rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight')rail.scrollBy({left:step()});if(e.key==='ArrowLeft')rail.scrollBy({left:-step()})});}

/* experience timeline — pinned, scroll-driven "evolution" */
const evo=$('#experience.evo');
if(evo){
const IC={
 pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
 cursor:'<path d="M5 3l14 7-6 2-2 6z"/>',
 pad:'<rect x="2.5" y="7" width="19" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/>',
 wrench:'<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.4 2.4-2.6-.6-.6-2.6z"/>',
 bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const R=[
 {t:'Graphic Designer',c:'01 Technosys',lg:'01technosys',d:'Jan 2016 – Dec 2016',s:2016,era:'Print apprentice',i:'pen'},
 {t:'UI/UX Designer',c:'AT Tech',lg:'attech',d:'Jan 2017 – Dec 2017',s:2017,era:'UX convert',i:'cursor'},
 {t:'Sr. UI/UX Designer · Gaming UI',c:'JZZ The IT Solution',lg:'jzz',d:'Dec 2017 – Jul 2019',s:2017.95,era:'Game-UI tinkerer',i:'pad'},
 {t:'Sr. UX/UI Designer',c:'AL Radadi Studio',d:'Jul 2019 – Dec 2019',s:2019.5,era:'Interface fixer',i:'wrench'},
 {t:'UX/UI Designer',c:'Troon Technologies',lg:'troon',d:'Dec 2019 – Dec 2021',s:2019.95,era:'Product thinker',i:'bulb'},
 {t:'Product Designer – UX/UI',c:'Troon Technologies',lg:'troon',d:'Jan 2022 – Present',s:2022,era:'System builder',i:'grid'}];
const Y0=2016,_n=new Date(),YT=_n.getFullYear()+(_n.getMonth()+_n.getDate()/31)/12,YE=Math.ceil(YT)+.6;let span,cards=[],xs0=[];
const vp=$('#evoVp'),tr=$('#evoTrack'),line=$('#evoLine'),play=$('#evoPlay'),climb=$('#evoClimb'),av=$('#evoAv'),fill=$('#evoFill'),ms=$('#evoMs'),hint=$('#evoHint'),eY=$('#evoY'),eN=$('#evoN');
let W,H,P,PX,dist,base,rise,items=[],stages=[],cur=-1,dots=[];
const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const yAt=x=>{let y=base;R.forEach((r,i)=>{const x0=P+(r.s-Y0)*PX;y-=rise[i]*sm((x-x0+PX*.05)/(PX*.35))});return y};
function build(){
 W=vp.clientWidth;H=vp.clientHeight;P=Math.round(W*(W<700?.3:.36));PX=W<700?170:230;
 span=(YT-Y0)*PX;dist=Math.round(Math.min(span,Math.max(1600,innerHeight*2.6)));base=H*.66;const tot=H*.36;rise=R.map((r,i)=>i?tot/(R.length-1):0);
 evo.style.setProperty('--dist',dist+'px');line.style.left=play.style.left=P+'px';
 const TW=P+(YE-Y0)*PX+W;tr.style.width=TW+'px';
 const XE=P+span;let pts=[];for(let x=0;x<XE;x+=8)pts.push([x,yAt(x)]);pts.push([XE,yAt(XE)]);
 const d='M'+pts.map(p=>p[0]+','+p[1].toFixed(1)).join(' L');
 const area=d+` L${XE},${H} L0,${H} Z`;
 let h=`<svg class="evo__curve" width="${TW}" height="${H}"><defs><clipPath id="evoClip"><rect id="evoClipR" x="0" y="0" width="${P}" height="${H}"/></clipPath><linearGradient id="evoGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".14"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
  <path d="${area}" fill="url(#evoGrad)" clip-path="url(#evoClip)"/><path d="${d}" class="evo__rib"/><path d="${d}" class="evo__rib on" clip-path="url(#evoClip)"/></svg>`;
 for(let y=2016;y<=Math.floor(YT);y++){const x=P+(y-Y0)*PX;h+=`<span class="evo__tick" style="left:${x}px;top:${base+16}px">${y}</span>`}
 h+='<div class="evo__stages">'+R.map((r,i)=>{const x=P+(r.s-Y0)*PX,nx=i<R.length-1?P+(R[i+1].s-Y0)*PX:P+(YE-Y0)*PX;return `<span class="evo__stage" style="left:${x}px;width:${nx-x}px"><i>${ic(r.i)}</i>${esc(r.era)}</span>`}).join('')+'</div>';
 h+='<ol class="evo__items">'+R.map((r,i)=>{const x=P+(r.s-Y0)*PX,ay=yAt(x);const lane=i%2;
   const logo=r.lg?`<img src="assets/logos/${r.lg}.png" alt="">`:esc(r.c.replace(/[^A-Z]/g,'').slice(0,2));
   return `<li class="evo__item lane-${lane}" style="left:${x}px;--ay:${ay}px"><span class="evo__dot"></span><div class="evo__card"><span class="evo__stem"></span><span class="evo__logo">${logo}</span><div><p class="evo__role">${esc(r.t)}</p><p class="evo__co">${esc(r.c)}</p><p class="evo__dt">${esc(r.d)}</p></div></div></li>`}).join('')+'</ol>';
 tr.innerHTML=h;items=[...tr.querySelectorAll('.evo__item')];cards=items.map(el=>el.querySelector('.evo__card'));xs0=R.map(r=>P+(r.s-Y0)*PX);stages=[...tr.querySelectorAll('.evo__stage')];
 ms.innerHTML=R.map((r,i)=>`<li style="left:${(r.s-Y0)/(YT-Y0)*100}%"><button type="button" title="${esc(r.era)} · ${Math.floor(r.s)}" aria-label="${esc(r.era)}, from ${Math.floor(r.s)}">${ic(r.i)}</button></li>`).join('');
 dots=[...ms.querySelectorAll('button')];
 dots.forEach((b,i)=>b.addEventListener('click',()=>{const st=parseFloat(getComputedStyle(evo.querySelector('.evo__sticky')).top)||0,top=evo.getBoundingClientRect().top+scrollY-st;scrollTo({top:top+((R[i].s-Y0)/(YT-Y0))*dist+2,behavior:'smooth'})}));
 cur=-1;upd();
}
function upd(){
 const st=parseFloat(getComputedStyle(evo.querySelector('.evo__sticky')).top)||0,r=evo.getBoundingClientRect(),p=Math.max(0,Math.min(1,(st-r.top)/dist));
 const xs=p*span;tr.style.transform=`translate3d(${-xs}px,0,0)`;
 const px=P+xs;const cr=document.getElementById('evoClipR');if(cr)cr.setAttribute('width',px);
 const yNow=Y0+p*(YT-Y0);let a=0;R.forEach((x,i)=>{if(yNow>=x.s-.001)a=i});
 climb.style.top=yAt(px)+'px';climb.style.setProperty('--grow',(.72+.28*(a/(R.length-1))).toFixed(3));
 items.forEach((el,i)=>{el.classList.toggle('is-passed',i<=a);el.classList.toggle('is-current',i===a)});
 stages.forEach((el,i)=>el.classList.toggle('is-reached',i<=a));
 dots.forEach((el,i)=>{el.classList.toggle('is-reached',i<=a);el.classList.toggle('is-current',i===a)});
 fill.style.transform=`scaleX(${p})`;eY.textContent=p>=.995?'Today':Math.floor(yNow);
 cards.forEach((c,i)=>{const nxt=i<R.length-1?xs0[i+1]-260:Infinity;const off=i===a?Math.max(0,Math.min(px,nxt)-xs0[i]):0;c.style.transform=`translate3d(${off}px,0,0)`});
 if(a!==cur){cur=a;eN.textContent=R[a].era;av.innerHTML=ic(R[a].i);av.classList.remove('pop');void av.offsetWidth;av.classList.add('pop')}
 hint.classList.toggle('is-hidden',p>.04);
}
build();addEventListener('scroll',upd,{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,120)});
}

/* case study page: TOC spy, Full / 2-min, progress */
if(page==='case'){
  const prog=$('#progress'),tocA=$$('.toc li a');
  const blocks=tocA.map(a=>document.getElementById(a.getAttribute('href').slice(1)));
  const spy=()=>{const h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(h>0?scrollY/h*100:0)+'%';
    let k=0;blocks.forEach((b,i)=>{if(b&&b.offsetParent!==null&&b.getBoundingClientRect().top<innerHeight*.35)k=i});tocA.forEach((a,i)=>a.classList.toggle('on',i===k))};
  addEventListener('scroll',spy,{passive:true});spy();
  const mb=$$('.mode button');
  const setMode=m=>{document.body.classList.toggle('short',m==='short');mb.forEach(b=>b.classList.toggle('on',b.dataset.m===m));
    tocA.forEach((a,i)=>a.parentElement.style.display=(m==='short'&&blocks[i]?.hasAttribute('data-full'))?'none':'');spy()};
  mb.forEach(b=>b.addEventListener('click',()=>{setMode(b.dataset.m);scrollTo({top:0})}));
  if(location.hash==='#summary')setMode('short');
}

/* ===== motion layer (reference interactions) ===== */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,hasIO='IntersectionObserver' in window;
/* scroll reveal */
const RV='.sec-h,article.case,#side-projects .rail,.about,.ab,.appr,.best__h,footer.wrap>.cg,.cs article>section.blk,.cs article>section.more';
const rvEls=$$(RV);
if(!hasIO||RM)rvEls.forEach(e=>e.classList.add('is-visible'));
else{const rio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('is-visible');rio.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
  rvEls.forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0&&r.height>innerHeight*.9)e.classList.add('is-visible');else rio.observe(e)});
  /* safety: anything still hidden after 2.5s (e.g. inside a hidden pane) becomes visible */
  setTimeout(()=>rvEls.forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add('is-visible')}),2500);}
/* staggered children */
const STG='.certs,.recs,.steps,.ind,.stats,.ops,.refs,.impl,.flow,.gal,.web-2,.czdet,.meta4,.fis,.dec,.hmw,.val,.bgrid,.apps,.princ,.kv3,.skills,.ba,.quotes,.vs,.usrs,.fnd,.aip,.rsm';
if(hasIO&&!RM){const sio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('is-inview');sio.unobserve(en.target)}}),{threshold:.15});
  $$(STG).forEach(c=>{if(c.closest('.cs-hero,.case__img'))return;[...c.children].forEach((k,i)=>k.style.setProperty('--i',Math.min(i,8)));c.classList.add('stg');sio.observe(c)})}
/* highlight sweep */
const hls=$$('.hl');if(!hasIO||RM)hls.forEach(h=>h.classList.add('in'));
else{const hio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');hio.unobserve(en.target)}}),{threshold:.6});hls.forEach(h=>hio.observe(h))}
/* pointer parallax on case cards */
$$('article.case').forEach(a=>{a.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=a.getBoundingClientRect();
  a.style.setProperty('--px',((e.clientX-r.left)/r.width*2-1).toFixed(3));a.style.setProperty('--py',((e.clientY-r.top)/r.height*2-1).toFixed(3))});
  a.addEventListener('pointerleave',()=>{a.style.setProperty('--px','0');a.style.setProperty('--py','0')})});
/* recommendations read more */
$$('.rec').forEach(r=>{const b=r.querySelector('.rec__more'),p=r.querySelector('blockquote p');if(!b)return;const chk=()=>{if(!r.classList.contains('open')&&p.scrollHeight<=p.clientHeight+2)b.hidden=true};chk();addEventListener('resize',chk);
  b.addEventListener('click',()=>{const o=r.classList.toggle('open');b.textContent=o?'Show less':'Read more';b.setAttribute('aria-expanded',o)})});
/* hero portrait: a soft light follows the cursor across the face */
const me=$('#heroMe');
if(me&&!RM&&matchMedia('(hover:hover)').matches){const lt=me.querySelector('.me__in');let rf=0,ev=null;
  const mv=()=>{rf=0;const r=lt.getBoundingClientRect();const x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;lt.style.setProperty('--mx',((1-x)*100).toFixed(1)+'%');lt.style.setProperty('--my',(y*100).toFixed(1)+'%')};
  const hero=me.closest('.hero');hero.addEventListener('pointermove',e=>{ev=e;if(!rf)rf=requestAnimationFrame(mv);lt.classList.add('lit')});hero.addEventListener('pointerleave',()=>lt.classList.remove('lit'))}
/* ways to work with me: tabs + spotlight */
const ways=$('#ways');
if(ways){const ts=[...ways.querySelectorAll('[role=tab]')],ps=[...ways.querySelectorAll('[role=tabpanel]')];
  const sel=(i,f)=>{ts.forEach((t,k)=>{const on=k===i;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
    ps.forEach((p,k)=>{const on=k===i;p.hidden=!on;p.classList.toggle('on',on)});if(f)ts[i].focus()};
  ts.forEach((t,i)=>{t.addEventListener('click',()=>sel(i));t.addEventListener('keydown',e=>{const n=ts.length;
    if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();sel((i+1)%n,1)}else if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();sel((i-1+n)%n,1)}else if(e.key==='Home'){e.preventDefault();sel(0,1)}else if(e.key==='End'){e.preventDefault();sel(n-1,1)}})});
  const box=ways.querySelector('.ways__ps');box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();box.style.setProperty('--sx',(e.clientX-r.left)+'px');box.style.setProperty('--sy',(e.clientY-r.top)+'px')})}
/* case cards: click anywhere on the card opens the case study */
$$('article.case').forEach(a=>{const l=a.querySelector('.case__act .btn.solid');if(!l)return;
  a.addEventListener('click',e=>{if(e.target.closest('a,button')||(getSelection()+'').length)return;
    if(e.metaKey||e.ctrlKey){window.open(l.href,'_blank');return}l.click()});
  a.addEventListener('auxclick',e=>{if(e.button===1&&!e.target.closest('a'))window.open(l.href,'_blank')})});
/* hero role rotator (smooth) */
const rot=$('#rot');
if(rot&&!RM){const it=[...rot.children];let k=0;setInterval(()=>{if(document.hidden)return;const a=it[k];k=(k+1)%it.length;const b=it[k];a.classList.remove('on');a.classList.add('out');b.classList.remove('out');b.classList.add('on');setTimeout(()=>a.classList.remove('out'),600)},1900)}
/* about headline: words light up as you scroll */
const abH=$('#abH');
if(abH){const ws=[...abH.querySelectorAll('.w')];if(RM)ws.forEach(w=>w.style.opacity=1);else{let tk=0;const up=()=>{tk=0;const r=abH.getBoundingClientRect(),vh=innerHeight;
  const p=Math.min(1,Math.max(0,(vh*.9-r.top)/(vh*.55+r.height*.6)));const n=p*ws.length;ws.forEach((w,i)=>w.style.opacity=(.16+.84*Math.min(1,Math.max(0,n-i))).toFixed(3));abH.querySelectorAll('.u').forEach(u=>{const l=u.querySelectorAll('.w');u.style.setProperty('--uo',l[l.length-1].style.opacity)})};
  addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(up)},{passive:true});addEventListener('resize',up);up()}}
/* approach: hover a step or a circle to light up its part of the diagram */
const appr=$('#appr');
if(appr){const cs=[...appr.querySelectorAll('[data-c]')],steps=[...appr.querySelectorAll('#steps li')];
  const lite=v=>{appr.classList.toggle('lit',!!v);cs.forEach(c=>c.classList.toggle('hi',!!v&&v.includes(c.dataset.c)))};
  steps.forEach(l=>{const v=l.dataset.v.split(',');['pointerenter','focus'].forEach(e=>l.addEventListener(e,()=>{lite(v);steps.forEach(x=>x.classList.toggle('on',x===l))}));
    ['pointerleave','blur'].forEach(e=>l.addEventListener(e,()=>{lite(null);l.classList.remove('on')}))});
  appr.querySelectorAll('circle[data-c]').forEach(c=>{c.addEventListener('pointerenter',()=>{lite([c.dataset.c]);steps.forEach(x=>x.classList.toggle('on',x.dataset.v.split(',').includes(c.dataset.c)))});
    c.addEventListener('pointerleave',()=>{lite(null);steps.forEach(x=>x.classList.remove('on'))})})}
/* recommendations: centred carousel, one card in focus */
const rcar=$('#rcar');
if(rcar){const t=rcar.firstElementChild,cards=[...t.children],N=$$('#rdots button').length,dots=$$('#rdots button');let i=N*2,tm=0,hov=false;
  const pos=(anim)=>{const c=cards[i];t.style.transition=anim?'transform .9s cubic-bezier(.22,1,.36,1)':'none';t.style.transform=`translateX(${rcar.clientWidth/2-(c.offsetLeft+c.offsetWidth/2)}px)`;
    cards.forEach((x,k)=>x.classList.toggle('on',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k===i%N))};
  const go=(n)=>{i=n;pos(true);clearTimeout(tm);tm=setTimeout(()=>{if(i>=N*3||i<N){i=N*2+(i%N);pos(false)}},950);};
  const auto=()=>setInterval(()=>{if(!hov&&!document.hidden&&!RM)go(i+1)},4500);let iv=auto();
  rcar.addEventListener('pointerenter',()=>hov=true);rcar.addEventListener('pointerleave',()=>hov=false);
  dots.forEach((d,k)=>d.addEventListener('click',()=>{go(N*2+k);clearInterval(iv);iv=auto()}));
  cards.forEach((c,k)=>c.addEventListener('click',e=>{if(k!==i&&!e.target.closest('a')){go(k);clearInterval(iv);iv=auto()}}));
  addEventListener('resize',()=>pos(false));requestAnimationFrame(()=>pos(false));document.fonts&&document.fonts.ready.then(()=>pos(false))}
/* footer verb: build → design → create → ship, looping */
const frot=$('#frot');
if(frot&&!RM){const it=[...frot.children];let k=0;setInterval(()=>{if(document.hidden)return;const a=it[k];k=(k+1)%it.length;const b=it[k];a.classList.remove('on');a.classList.add('out');b.classList.remove('out');b.classList.add('on');setTimeout(()=>a.classList.remove('out'),600)},1800)}
/* metric burst on hover */
const EMO=['🎉','✨','🚀','💜','⭐','🙌'];
$$('.stats>div,.ind>div').forEach(m=>{let busy=0;const fire=()=>{if(RM||busy)return;busy=1;const b=document.createElement('span');b.className='burst';b.setAttribute('aria-hidden','true');
  b.innerHTML=Array.from({length:7},(_,i)=>`<i style="--x:${Math.round((Math.random()*2-1)*46)}px;--r:${Math.round((Math.random()*2-1)*35)}deg;--d:${i*60+Math.round(Math.random()*50)}ms;--s:${(.85+Math.random()*.45).toFixed(2)}">${EMO[Math.floor(Math.random()*EMO.length)]}</i>`).join('');
  m.appendChild(b);setTimeout(()=>{b.remove();busy=0},1900)};
  m.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')fire()});m.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')fire()})});
/* drag-to-scroll for the side projects rail */
if(rail){let down=false,sx=0,sl=0,moved=0;
  rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=rail.scrollLeft});
  addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4){moved=1;rail.classList.add('is-dragging')}if(moved)rail.scrollLeft=sl-dx});
  addEventListener('pointerup',()=>{if(!down)return;down=false;setTimeout(()=>rail.classList.remove('is-dragging'),0)});
  rail.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=0}},true);
  rail.addEventListener('dragstart',e=>e.preventDefault())}
/* image zoom for case-study screens */
if(page==='case'){
  const imgs=$$('.cs article img').filter(i=>!i.closest('.cs-hero,.cs-h,.lock,.apps,.spl,.wm,.czsys__mk,.proto,.wt,.mrt__ths,.mrlogo,.mrlock')&&!/logo|mark|word/i.test(i.getAttribute('src')||''));
  let z=null;
  const close=()=>{if(!z)return;const el=z;z=null;el.classList.add('is-closing');document.body.style.overflow='';setTimeout(()=>el.remove(),180)};
  const open=img=>{z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label','Image preview');
    z.innerHTML=`<button class="zoom__close" aria-label="Close">×</button><div class="zoom__frame"><img alt=""></div>${img.alt?`<p class="zoom__cap"></p>`:''}`;
    const zi=z.querySelector('img');zi.src=img.currentSrc||img.src;zi.alt=img.alt||'';if(img.alt)z.querySelector('.zoom__cap').textContent=img.alt;
    document.body.appendChild(z);document.body.style.overflow='hidden';z.querySelector('.zoom__close').focus();
    z.addEventListener('click',e=>{if(e.target.closest('.zoom__frame')){z.classList.toggle('is-zoomed');return}close()})};
  imgs.forEach(i=>{i.classList.add('zoomable');i.addEventListener('click',e=>{e.preventDefault();open(i)})});
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
}

/* tabbed browser gallery */
$$('[data-wt]').forEach(w=>{const tabs=[...w.querySelectorAll('.wt__tab')],th=[...w.querySelectorAll('.wt__t')],view=w.querySelector('.wt__view'),cap=w.querySelector('.wt__cap'),url=w.querySelector('.wt__win em'),strip=w.querySelector('.wt__strip');
  const show=b=>{const img=document.createElement('img');img.className='wt__img';img.src=b.dataset.src;img.alt=b.dataset.c;view.innerHTML='';view.appendChild(img);view.scrollTop=0;
    cap.textContent=b.dataset.c;url.textContent=b.dataset.u;th.forEach(x=>x.classList.toggle('on',x===b));[cap].forEach(e=>{e.style.animation='none';void e.offsetWidth;e.style.animation=''})};
  th.forEach(b=>b.addEventListener('click',()=>show(b)));
  tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>{x.classList.toggle('on',x===t);x.setAttribute('aria-selected',x===t)});
    th.forEach(b=>b.hidden=b.dataset.tab!==t.dataset.tab);strip.scrollLeft=0;show(th.find(b=>b.dataset.tab===t.dataset.tab))}))});
/* interactive prototype: tap thumbnails, arrows or let it autoplay; scroll inside the phone; tilt on hover */
$$('[data-proto]').forEach(pr=>{
  const scr=pr.querySelector('.proto__scr'),th=[...pr.querySelectorAll('.proto__t')],tt=pr.querySelector('.proto__title'),dd=pr.querySelector('.proto__desc'),
        cnt=pr.querySelector('.proto__count'),bar=pr.querySelector('.proto__bar i'),play=pr.querySelector('.proto__play'),tilt=pr.querySelector('.proto__tilt'),strip=pr.querySelector('.proto__thumbs');
  let i=0,on=!RM,t0=0,raf=0,visible=false,hover=false;const DUR=5200,pad=n=>String(n).padStart(2,'0');
  const show=(n,dir)=>{n=(n+th.length)%th.length;if(n===i&&dir!==0)return;const b=th[n];i=n;
    const img=document.createElement('img');img.className='proto__img '+(dir<0?'in-l':'in-r');img.src=b.dataset.src;img.alt=b.dataset.t;
    scr.innerHTML='';scr.appendChild(img);scr.scrollTop=0;
    th.forEach((x,k)=>{x.classList.toggle('on',k===n);x.setAttribute('aria-selected',k===n)});
    const fl=pr.previousElementSibling;if(fl&&fl.classList.contains('proto__flows'))fl.querySelectorAll('.proto__f').forEach(f=>{const on=f.dataset.g===b.dataset.g;f.classList.toggle('on',on);f.setAttribute('aria-selected',on);if(on&&fl.scrollWidth>fl.clientWidth)fl.scrollTo({left:f.offsetLeft-fl.offsetLeft-16,behavior:RM?'auto':'smooth'})});
    tt.textContent=b.dataset.t;dd.textContent=b.dataset.d;[tt,dd].forEach(e=>{e.style.animation='none';void e.offsetWidth;e.style.animation=''});
    cnt.textContent=pad(n+1)+' / '+pad(th.length);
    const L=b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2;strip.scrollTo({left:L,behavior:RM?'auto':'smooth'});t0=performance.now()};
  const stop=()=>{on=false;bar.dataset.p=0;play.textContent='▶';play.setAttribute('aria-label','Play autoplay');bar.style.transform='scaleX(0)'};
  const start=()=>{on=true;play.textContent='❚❚';play.setAttribute('aria-label','Pause autoplay');t0=performance.now()};
  const loop=t=>{raf=requestAnimationFrame(loop);if(!on||!visible||hover)return t0=t-(parseFloat(bar.dataset.p||0)*DUR);
    const p=Math.min(1,(t-t0)/DUR);bar.dataset.p=p;bar.style.transform=`scaleX(${p})`;
    const m=scr.scrollHeight-scr.clientHeight;if(m>0&&p>.18)scr.scrollTop=m*Math.min(1,(p-.18)/.72);
    if(p>=1){bar.dataset.p=0;show(i+1,1)}};
  th.forEach((b,k)=>b.addEventListener('click',()=>{stop();show(k,k<i?-1:1)}));
  pr.querySelector('.proto__next').addEventListener('click',()=>{stop();show(i+1,1)});
  pr.querySelector('.proto__prev').addEventListener('click',()=>{stop();show(i-1,-1)});
  play.addEventListener('click',()=>on?stop():start());
  const fl=pr.previousElementSibling;if(fl&&fl.classList.contains('proto__flows'))fl.querySelectorAll('.proto__f').forEach(f=>f.addEventListener('click',()=>{stop();const k=+f.dataset.i;show(k,k<i?-1:1)}));
  ['wheel','touchstart','keydown'].forEach(ev=>scr.addEventListener(ev,()=>{if(on)stop()},{passive:true}));
  scr.addEventListener('mouseenter',()=>hover=true);scr.addEventListener('mouseleave',()=>hover=false);
  const dev=pr.querySelector('.proto__dev');
  dev.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||RM)return;const r=dev.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform=`rotateY(${(x*14).toFixed(2)}deg) rotateX(${(-y*10).toFixed(2)}deg)`});
  dev.addEventListener('pointerleave',()=>tilt.style.transform='');
  if(hasIO)new IntersectionObserver(([en])=>{visible=en.isIntersecting},{threshold:.35}).observe(pr);else visible=true;
  if(RM)stop();raf=requestAnimationFrame(loop);
});
}

/* ---------- Ask me: answers written in advance ---------- */
(function(){
  var p=document.getElementById('ask'),btn=document.getElementById('askBtn'),log=document.getElementById('askLog'),src=document.getElementById('askData');
  if(!p||!btn||!log||!src)return;
  var data;try{data=JSON.parse(src.textContent)}catch(e){return}
  var all=[];data.forEach(function(g){g.q.forEach(function(q){all.push(q)})});
  var asked={},busy=false,started=false;
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
  function down(){log.scrollTo({top:log.scrollHeight,behavior:rm?'auto':'smooth'})}
  function chip(q){var b=el('button','ask__chip');b.type='button';b.textContent=q.q;b.addEventListener('click',function(){ask(q)});return b}
  function menu(full){
    var w=el('div','ask__menu');
    if(full){data.forEach(function(g){w.appendChild(el('small','ask__g',g.g));var r=el('div','ask__chips');g.q.forEach(function(q){r.appendChild(chip(q))});w.appendChild(r)})}
    else{
      w.appendChild(el('small','ask__g','Ask me something else'));var r=el('div','ask__chips');
      var next=all.filter(function(q){return!asked[q.id]}).slice(0,3);
      next.forEach(function(q){r.appendChild(chip(q))});
      var s=el('button','ask__all','See all questions');s.type='button';s.addEventListener('click',function(){w.remove();log.appendChild(menu(true));down()});
      r.appendChild(s);w.appendChild(r);
      if(!next.length)w.querySelector('.ask__g').textContent='That’s everything I answered in advance';
    }
    return w;
  }
  function intro(){
    log.innerHTML='';asked={};
    log.appendChild(el('div','ask__msg me','<p>Hi, I’m Imran. I’m not at my desk right now, but I’ve answered the questions recruiters and hiring managers usually ask me. Pick one below.</p>'));
    log.appendChild(menu(true));started=true;
  }
  function ask(q){
    if(busy)return;busy=true;asked[q.id]=1;
    var m=log.querySelector('.ask__menu');if(m)m.remove();
    log.appendChild(el('div','ask__msg you',null)).textContent=q.q;
    var t=el('div','ask__msg me ask__typing','<i></i><i></i><i></i>');t.setAttribute('aria-label','Typing');log.appendChild(t);down();
    setTimeout(function(){
      t.classList.remove('ask__typing');t.removeAttribute('aria-label');t.innerHTML=q.a.map(function(x){return'<p>'+x+'</p>'}).join('');
      log.appendChild(menu(false));busy=false;down();
      var f=log.querySelector('.ask__menu .ask__chip');if(f&&p.contains(document.activeElement))f.focus({preventScroll:true});
    },rm?0:Math.min(1100,450+q.a.join(' ').length*1.2));
  }
  var last=null;
  function open(){if(!started)intro();last=document.activeElement;p.hidden=false;requestAnimationFrame(function(){p.classList.add('on')});btn.setAttribute('aria-expanded','true');document.documentElement.classList.add('ask-open');setTimeout(function(){var f=p.querySelector('.ask__chip')||document.getElementById('askClose');f&&f.focus({preventScroll:true})},rm?0:220)}
  function close(){p.classList.remove('on');btn.setAttribute('aria-expanded','false');document.documentElement.classList.remove('ask-open');setTimeout(function(){p.hidden=true},rm?0:260);if(last&&last.focus)last.focus({preventScroll:true})}
  btn.addEventListener('click',function(){p.classList.contains('on')?close():open()});
  document.getElementById('askClose').addEventListener('click',close);
  document.getElementById('askReset').addEventListener('click',function(){busy=false;intro()});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&p.classList.contains('on')){close();return}
    var tg=e.target;if(e.metaKey||e.ctrlKey||e.altKey||(tg&&(tg.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(tg.tagName))))return;
    if((e.key==='q'||e.key==='Q')&&!p.classList.contains('on')){e.preventDefault();open()}
  });
  document.querySelectorAll('[data-ask]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open()})});
})();

/* hero: design marks drift with the pointer; first-visit shutter clean-up */
(function(){var h=document.querySelector('.hero--pic'),me=document.getElementById('heroMe');
  if(h&&me&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var raf=0;h.addEventListener('pointermove',function(e){if(raf)return;raf=requestAnimationFrame(function(){raf=0;var r=h.getBoundingClientRect();
      me.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5).toFixed(3));me.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5).toFixed(3))})});
    h.addEventListener('pointerleave',function(){me.style.setProperty('--dx',0);me.style.setProperty('--dy',0)})}
  var s=document.getElementById('shutter');if(s){if(!document.documentElement.classList.contains('intro'))s.remove();else setTimeout(function(){s.remove();document.documentElement.classList.remove('intro')},1900)}
})();

/* failsafe: main script finished, keep the reveal animations */
try{if(window.__ijT)clearTimeout(window.__ijT)}catch(e){}
/* debug readout: add ?debug=1 to the URL */
if(/[?&]debug=1/.test(location.search)){var dbg=document.createElement('pre');dbg.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;max-width:90vw;white-space:pre-wrap;font:12px/1.4 ui-monospace,Menlo,monospace;background:#111;color:#DDF74F;padding:10px 12px;border-radius:8px;border:1px solid #333';
 dbg.textContent='UA: '+navigator.userAgent+'\nErrors: '+((window.__ijErr&&window.__ijErr.length)?window.__ijErr.join('\n'):'none')+'\njs class: '+document.documentElement.classList.contains('js');document.body.appendChild(dbg)}
