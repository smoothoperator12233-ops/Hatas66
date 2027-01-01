const WA='https://wa.me/905364856284',$=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P={argi:{n:'Argimax-L',s:'argimax',price:2400},ferti:{n:'Fertivox-H',s:'fertivox',price:4500},carni:{n:'Carnivox',s:'carnivox',price:1800},bio:{n:'Biosteron-D',s:'biosteron',price:3000},mik:{n:'Argimik',s:'argimik',price:2400}},K=Object.keys(P);
['ferti','carni','bio'].forEach((b,i)=>P['duo'+i]={n:'Argimax-L + '+P[b].n,s:'argimax',price:P.argi.price+P[b].price,duo:b});
const store={get(k){try{return JSON.parse(localStorage.getItem('ht-'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('ht-'+k,JSON.stringify(v))}catch(e){}}};
let cart=[],cur='PKR';const qty={};
function load(){cart=(store.get('cart')||[]).filter(l=>P[l.k]&&l.qty>0);cur=store.get('cur')||'PKR'}
const off=(k,n)=>P[k].duo?.1:n>=5?.15:n>=2?.1:0,cost=(k,n)=>Math.round(P[k].price*n*(1-off(k,n))),money=v=>cur=='PKR'?'PKR '+Math.round(v).toLocaleString('en-US'):'US$'+(v/280).toFixed(2);
const both=()=>cart.some(l=>l.k=='mik')&&cart.some(l=>l.k=='argi'||P[l.k].duo);
const DUP='<p class="warn">Argimik and Argimax-L contain the same two ingredients. Taking both doubles the dose.</p>';
function draw(){$$('[data-price]').forEach(e=>{const k=e.dataset.price,n=qty[k]||1;e.innerHTML=(off(k,n)?'<s>'+money(P[k].price*n)+'</s>':'')+money(cost(k,n))});
$('#badge').textContent=cart.reduce((a,l)=>a+l.qty,0);$('#curBtn').textContent='Currency: '+cur;
let sub=0;const rows=cart.map((l,i)=>{const t=cost(l.k,l.qty);sub+=t;return `<div class="line"><img src="${P[l.k].s}.webp" alt=""><div><b>${P[l.k].n}</b><br><button data-line="${i}" data-d="-1" aria-label="Less">−</button> ${l.qty} <button data-line="${i}" data-d="1" aria-label="More">+</button></div><span>${money(t)}</span></div>`}).join('');
$('#lines').innerHTML=cart.length?'<button class="clear" data-clear>Clear all</button>'+rows+(both()?DUP:'')+`<div class="sum"><span>Delivery fee</span><span>Varies by city</span></div><div class="sum"><b>Total before delivery</b><b>${money(sub)}</b></div><a class="btn" style="width:100%" href="checkout.html">Checkout</a>`:'<p style="margin:14px 0">Your cart is empty.</p><a class="btn" href="index.html#products">Choose a product</a>';
document.dispatchEvent(new Event('cartchange'))}
const save=()=>{store.set('cart',cart);store.set('cur',cur);draw()};
function add(k,n,btn){const l=cart.find(x=>x.k==k);l?l.qty+=n:cart.push({k,qty:n});save();
const old=btn.textContent;btn.textContent='Added ✓';btn.classList.add('done');setTimeout(()=>{btn.textContent=old;btn.classList.remove('done')},1400);
const bump=()=>{const b=$('#badge');b.classList.remove('bump');b.offsetWidth;b.classList.add('bump')};
const src=btn.closest('.box,.card,.dark,.buybar,.q')?.querySelector('img')||$('.dark .bottle');
if(calm||!src||!src.animate)return bump();const a=src.getBoundingClientRect(),z=$('#cartBtn').getBoundingClientRect(),c=src.cloneNode();c.className='fly';c.removeAttribute('style');c.style.cssText=`left:${a.x}px;top:${a.y}px;width:${a.width}px;height:${a.height}px`;document.body.append(c);
c.animate([{},{transform:`translate(${z.x+z.width/2-a.x-a.width/2}px,${z.y+z.height/2-a.y-a.height/2}px) scale(.08)`,opacity:.3}],{duration:650,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>{c.remove();bump()}}
function shut(d){if(!d.open||d.classList.contains('out'))return;d.classList.add('out');setTimeout(()=>{d.close();d.classList.remove("out")},270)}
const open=id=>{$$('dialog[open]').forEach(d=>d.close());$(id).showModal();$(id).scrollTop=0};
function openPost(slug){const p=POSTS.find(p=>p.slug==slug);if(!p)return;$('#postBody').innerHTML=`<h2>${p.title}</h2><p class="mute">${p.date}</p>${p.body.map(t=>`<p>${t}</p>`).join('')}${p.sources.map(s=>`<p><a style="text-decoration:underline" target="_blank" rel="noopener" href="${s[1]}">Source: ${s[0]}</a></p>`).join('')}`;open('#post')}
load();
$$('[data-posts]').forEach(e=>{const k=e.dataset.posts;e.innerHTML=POSTS.filter(p=>k=='all'||p.product==k||(k=='mik'&&p.product=='argi')).map(p=>e.closest('dialog')?`<button class="sub" data-post="${p.slug}">${p.title}</button>`:`<button class="post" data-post="${p.slug}"><b>${p.title}</b><br><span class="mute">${p.summary}</span></button>`).join('')||'<p>No articles yet.</p>'});
$$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut(d)});d.addEventListener('cancel',e=>{e.preventDefault();shut(d)})});
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
if(t.tagName=='A'){const img=t.closest('.box,.slide')?.querySelector('img')||(t.matches('.slide')&&$('img',t));if(img&&!calm)img.style.viewTransitionName='bottle';if(t.closest('dialog'))t.closest('dialog').close();return}
if(d.close!==undefined)shut(t.closest('dialog'));
if(t.id=='menuBtn')open('#menu');if(t.id=='cartBtn')open('#cart');if(t.id=='curBtn'){cur=cur=='PKR'?'USD':'PKR';save()}
if(d.post)openPost(d.post);
if(d.add)add(d.add,qty[d.add]||1,t);
if(d.clear!==undefined){if(t.dataset.sure){cart=[];save()}else{t.dataset.sure=1;t.textContent='Tap again to clear';setTimeout(()=>{delete t.dataset.sure;t.textContent='Clear all'},3000)}}
if(d.line){const l=cart[d.line];l.qty+=+d.d;if(l.qty<1)cart.splice(d.line,1);save()}
if(t.parentNode?.classList.contains('acc'))t.setAttribute('aria-expanded',t.getAttribute('aria-expanded')!='true');
if(t.parentNode?.classList.contains('seg')){const s=t.parentNode,i=$$('button',s).indexOf(t);s.style.setProperty('--i',i);$$('button',s).forEach(b=>b.setAttribute('aria-selected',b==t));
if(d.qty){const[k,n]=d.qty.split(':');qty[k]=+n;draw()}else $$('.panel').forEach((p,n)=>p.hidden=n!=i)}});
if($('.stage')){const st=$('.stage'),sl=$$('.slide');let c=0,x=null,moved=0;
const show=i=>{c=(i+5)%5;sl.forEach((e,n)=>e.dataset.p=(n-c+5)%5);const a=$('#name');a.textContent=P[K[c]].n+' →';a.href=P[K[c]].s+'.html'};
sl.forEach((e,n)=>e.addEventListener('click',v=>{if(n!=c||Date.now()-moved<300){v.preventDefault();v.stopPropagation();if(Date.now()-moved>=300)show(n)}}));$$('[data-turn]').forEach(b=>b.onclick=()=>show(c+ +b.dataset.turn));
st.onpointerdown=e=>x=e.clientX;st.onpointerup=e=>{if(x!==null&&Math.abs(e.clientX-x)>35){show(c+(e.clientX<x?1:-1));moved=Date.now()}x=null};st.ondragstart=e=>e.preventDefault();show(0)}
if($('#products .shelf')){const sh=$('#products .shelf'),box=$$('.box',sh),dot=$$('#products .dots button'),play=$('#play');let i=0,on=!calm,hold=0,seen=false;
const go=n=>{i=(n+box.length)%box.length;sh.scrollTo({left:box[i].offsetLeft-box[0].offsetLeft,behavior:calm?'auto':'smooth'});mark()};
const mark=()=>{dot.forEach((d,n)=>d.setAttribute('aria-current',n==i));play.textContent=on?'❚❚ Pause':'▶ Play'};
dot.forEach((d,n)=>d.onclick=()=>{hold=Date.now()+6000;go(n)});play.onclick=()=>{on=!on;hold=0;mark()};
['pointerdown','touchstart','wheel','focusin','pointermove'].forEach(v=>sh.addEventListener(v,()=>hold=Date.now()+5000,{passive:true}));
sh.addEventListener('scroll',()=>{if(Date.now()<hold){i=Math.round(sh.scrollLeft/(box[1].offsetLeft-box[0].offsetLeft));mark()}},{passive:true});
new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.4}).observe(sh);
setInterval(()=>{if(on&&seen&&!document.hidden&&Date.now()>hold&&!$('dialog[open]'))go(sh.scrollLeft>=sh.scrollWidth-sh.clientWidth-4?0:i+1)},3000);mark()}
const main=$('.dark .buy');if(main)new IntersectionObserver(e=>$('.buybar').classList.toggle('show',!e[0].isIntersecting&&e[0].boundingClientRect.top<200)).observe(main);
if($('#quiz')){const box=$('#quiz'),a={};let i=0;
const qs=()=>[['sex','Who is this for?',[['m','A man'],['f','A woman']]],['age','How old?',[['kid','Under 18'],['young','18 to 34'],['old','35 or older']]],['time','How long have you been trying for a baby?',[['no','Not trying yet'],['short','Under 6 months'],['mid','6 to 12 months'],['long','Over 12 months']]],['goal','What matters most now?',a.sex=='m'?[['semen','A semen test showed a problem'],['blood','Blood flow or erections'],['prep','General preparation']]:[['pcos','PCOS or irregular periods'],['dhea','My fertility doctor advised DHEA'],['prep','General preparation']]],['risk','Does any of this apply?',[...(a.sex=='f'?[['preg','Pregnant or breastfeeding']]:[]),['heart','Heart disease, nitrates, or blood pressure or erection medicine'],['carn','Warfarin, thyroid medicine or seizures'],['horm','Hormone-sensitive cancer or liver disease'],['none','None of these']]]];
const bar=n=>`<div class="bar2"><i style="width:${n*20}%"></i></div>`;
const ask=()=>{const[k,q,o]=qs()[i];box.innerHTML=bar(i)+`<div class="q"><h2>${q}</h2>${o.map(([v,t])=>`<button class="opt${a[k]==v?' sel':''}" data-a="${k}:${v}">${t}</button>`).join('')}${i?'<p style="margin-top:18px"><button id="back">← Back</button></p>':''}</div>`};
const result=()=>{const k=a.sex=='m'?(a.goal=='blood'?'argi':'ferti'):(a.goal=='dhea'?'bio':'carni');let stop='';
if(a.age=='kid')stop='These products are for adults. Please speak to a doctor.';else if(a.risk=='preg')stop='Do not start these while pregnant or breastfeeding. Speak to your doctor.';else if(a.risk=='horm')stop='With this history, ask your doctor before taking any of these products.';else if((k=='argi'&&a.risk=='heart')||((k=='carni'||k=='ferti')&&a.risk=='carn'))stop=P[k].n+' is the closest match, but your answer means you need medical advice before starting it.';
const see=a.time=='long'||(a.age=='old'&&a.time=='mid');
box.innerHTML=bar(5)+'<div class="q" style="text-align:center">'+(see?'<p class="warn">See a fertility specialist now. A supplement should not delay testing.</p>':'')+(stop?`<h2>Talk to a doctor first</h2><p>${stop}</p><p style="margin-top:18px"><a class="btn" href="${WA}">Ask us on WhatsApp</a></p>`:`<p class="mute">Closest match</p><h2>${P[k].n}</h2><img src="${P[k].s}.webp" alt="${P[k].n}" style="height:300px;margin:auto;object-fit:contain">${k=='bio'?'<p class="warn">Take only as your doctor prescribes.</p>':''}${k=='argi'?'<p class="mute">Argimik has the same two ingredients. Take one, never both.</p>':''}${a.sex=='f'?'<p class="mute">Trying to conceive? Ask your doctor about folic acid.</p>':''}<div class="row" style="margin-top:14px"><button class="btn" data-add="${k}">Add to cart</button><a class="btn alt" href="${P[k].s}.html">Details</a></div>`)+'<p style="margin-top:18px"><button id="again">Start again</button></p></div>'};
box.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.a){const[k,v]=t.dataset.a.split(':');a[k]=v;t.classList.add('sel');setTimeout(()=>++i<5?ask():result(),180)}if(t.id=='back'){i--;ask()}if(t.id=='again'){for(const k in a)delete a[k];i=0;ask()}};ask()}
if($('#order')){const sum=()=>{const bio=cart.some(l=>l.k=='bio'||P[l.k].duo=='bio');$('#rxl').hidden=!bio;$('#order').hidden=!cart.length;$('#sum').innerHTML=cart.length?`<div class="sheetcard">${cart.map(l=>`<div class="sum"><span>${P[l.k].n} × ${l.qty}</span><b>${money(cost(l.k,l.qty))}</b></div>`).join('')}<div class="sum"><span>Delivery fee</span><span>Varies by city</span></div><div class="sum"><b>Total before delivery</b><b>${money(cart.reduce((s,l)=>s+cost(l.k,l.qty),0))}</b></div><button data-edit style="text-decoration:underline">Edit cart</button></div>${both()?DUP:''}`:'<p>Your cart is empty. <a style="text-decoration:underline" href="index.html#products">Choose a product</a></p>';const ed=$('[data-edit]');if(ed)ed.onclick=e=>{e.stopPropagation();open('#cart')}};
document.addEventListener('cartchange',sum);
let busy=false;$('#order').onsubmit=async e=>{e.preventDefault();if(busy)return;const v=id=>$('#'+id).value.trim(),er=v('nm').length<2?'Enter your name.':v('ph').replace(/\D/g,'').length<7?'Enter a valid phone number.':v('ad').length<5?'Enter your delivery address.':v('ct').length<2?'Enter your city and country.':!$('#rxl').hidden&&!$('#rx').checked?'Confirm the doctor advice for Biosteron-D, or remove it.':'';$('#er').textContent=er;if(er)return;
busy=true;const go=$('#order .btn'),label=go.textContent;go.textContent='Preparing your order…';
const ref=await orderRef(cart.map(l=>P[l.k].n+' x '+l.qty).join(', '),cart.reduce((s,l)=>s+cost(l.k,l.qty),0),v('ph'));go.textContent=label;busy=false;
const msg=['New order '+ref,'',...cart.map(l=>`${P[l.k].n} x ${l.qty}: PKR ${cost(l.k,l.qty).toLocaleString('en-US')}`),'Items total: PKR '+cart.reduce((s,l)=>s+cost(l.k,l.qty),0).toLocaleString('en-US'),'Delivery fee: varies by city (to be confirmed)','','Name: '+v('nm'),'Phone: '+v('ph'),'Address: '+v('ad'),'City: '+v('ct'),...(v('nt')?['Note: '+v('nt')]:[]),...($('#rxl').hidden?[]:['Doctor advice for Biosteron-D: confirmed by customer'])].join('\n'),url=WA+'?text='+encodeURIComponent(msg);
$('#done').innerHTML=`<p class="warn">If WhatsApp did not open, <a style="text-decoration:underline" href="${url}">tap here</a>. Press send in WhatsApp to place the order.</p>`;location.href=url}}
if($('#lot'))$('#lot').onsubmit=e=>{e.preventDefault();const v=$('#lotIn').value.trim().toUpperCase(),k=K.find(k=>v=='SAMPLE-'+k.toUpperCase()+'-2601');$('#lotOut').textContent=k?P[k].n+': sample record. Certificate not yet attached.':'No record found. Check the number on your bottle.'};
draw();if($('#science')&&location.hash)openPost(location.hash.slice(1));
addEventListener('pageshow',e=>{$$('img').forEach(i=>i.style.viewTransitionName='');if(e.persisted){load();draw()}});
if(!calm){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}}));$$('.reveal').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('rv');io.observe(e)}})}

if($('#revs')){const box=$('#revs'),R=window.REVIEWS||[],esc=s=>s.replace(/</g,'&lt;');if(R.some(r=>r.text&&r.name&&r.rating))$('#revh').textContent=R.some(r=>r.sample)?'Sample reviews':'Reviews';
box.innerHTML=R.map(r=>`<figure class="rev"><img src="${r.photo}" alt="${P[r.product].n} held in a hand" loading="lazy" width="520" height="650"><figcaption>${r.text&&r.name&&r.rating?`<span class="stars" aria-label="${r.rating} out of 5">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span><p>${esc(r.text)}</p><b>${esc(r.name)}</b>`:`<b>${P[r.product].n}</b><a href="${P[r.product].s}.html">View product</a>`}</figcaption></figure>`).join('');
let hold=0,seen=false;['pointerdown','touchstart','wheel','focusin'].forEach(v=>box.addEventListener(v,()=>hold=Date.now()+6000,{passive:true}));
new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.4}).observe(box);
setInterval(()=>{if(calm||!seen||document.hidden||Date.now()<hold||$('dialog[open]'))return;const f=$$('.rev',box),step=f[1].offsetLeft-f[0].offsetLeft;box.scrollTo({left:box.scrollLeft>=box.scrollWidth-box.clientWidth-4?0:box.scrollLeft+step,behavior:'smooth'})},3200)}

/* smoothness layer */
// iPhones only show press effects when a touch listener exists
document.addEventListener('touchstart',()=>{},{passive:true});
// fetch pages ahead of the tap so they open without a wait
if(location.protocol.startsWith('http')){const got=new Set([location.pathname]);
const warm=a=>{if(!a||a.origin!==location.origin||got.has(a.pathname))return;got.add(a.pathname);fetch(a.pathname,{priority:'low'}).catch(()=>{})};
document.addEventListener('pointerdown',e=>warm(e.target.closest('a[href]')),{passive:true});
setTimeout(()=>$$('.tabs a,.find,.box .studio').forEach(warm),1500)}
// tab panels grow and shrink instead of jumping
document.addEventListener('click',e=>{const b=e.target.closest('.seg button:not([data-qty])');if(!b||calm)return;const s=b.parentNode,old=$$('.panel').find(p=>!p.hidden),h=old?old.offsetHeight:0;
queueMicrotask(()=>{const p=$$('.panel').find(p=>!p.hidden);if(p&&p!==old&&h)p.animate([{height:h+'px',overflow:'hidden'},{height:p.offsetHeight+'px',overflow:'hidden'}],{duration:320,easing:'cubic-bezier(.22,.8,.24,1)'})})},true);
// prices fade when they change
if(!calm)$$('[data-price]').forEach(el=>new MutationObserver(()=>el.animate([{opacity:.15,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'})).observe(el,{childList:true}));

// order number: HT0001, HT0002... from a shared online counter; a clearly different time code if it cannot be reached
async function orderRef(){
const url='https://abacus.jasoncameron.dev/hit/'+(window.ORDER_COUNTER_KEY||'hatas-orders-k7v3q9x2/live1');
for(let tries=0;tries<2;tries++)try{const c=new AbortController(),timer=setTimeout(()=>c.abort(),7000);
const res=await fetch(url,{signal:c.signal,cache:'no-store'});clearTimeout(timer);const n=(await res.json()).value;
if(res.ok&&Number.isInteger(n)&&n>0)return 'HT'+String(n).padStart(4,'0')}catch(e){}
const t=new Date(),z=n=>String(n).padStart(2,'0');
return 'HT-TEMP-'+z(t.getMonth()+1)+z(t.getDate())+'-'+z(t.getHours())+z(t.getMinutes())+z(t.getSeconds())}
// small support button
document.body.insertAdjacentHTML('beforeend',`<div class="help"><div class="helpcard" hidden><a href="${WA}?text=I%20need%20help">💬 Message us on WhatsApp</a></div><button aria-label="Help" aria-expanded="false">💬</button></div>`);
{const h=$('.help'),c=$('.helpcard'),b=$('.help button'),set=o=>{c.hidden=!o;b.setAttribute('aria-expanded',o)};
b.addEventListener('click',()=>set(c.hidden));document.addEventListener('click',e=>{if(!h.contains(e.target))set(false)});addEventListener('keydown',e=>{if(e.key=='Escape')set(false)})}
