(function(){
"use strict";
/* Add your WhatsApp number and email before launch; the form then shows send buttons. */
/* Backend that receives the form, e.g. "https://YOUR-BACKEND/api/contact" (see backend/README.md).
   Left empty, the form only builds a message to copy, as before. */
const API_URL="https://synapse-system-solutions-github-io.onrender.com/api/contact";

const root=document.documentElement;
const AR=root.lang==="ar",RTL=root.dir==="rtl";
const T={"__title": "سينابس | حلول التشغيل والذكاء الاصطناعي في الرياض", "Main": "القائمة الرئيسية", "Footer": "روابط الموقع", "Book a free visit": "احجز زيارة مجانية", "· Operations & Applied AI": "· العمليات والذكاء الاصطناعي التطبيقي", "Operations and applied AI for companies": "حلول تشغيلية وذكاء اصطناعي تطبيقي للشركات", "We build the systems": "نبني الأنظمة", "your company": "التي تُدار بها", "runs on.": "شركتكم.", "We work on-site alongside your team, find where requests, approvals and documents stall, and build the systems that move them. We stay until your people are using what we built.": "نعمل في مقرّكم إلى جانب فريقكم، نجد أين تتعطّل الطلبات والاعتمادات والمستندات، ونبني الأنظمة التي تُحرّكها. ونبقى حتى يستخدم موظفوكم ما بنيناه.", "Click anywhere to send a signal": "انقر في أي مكان لإرسال إشارة", "The problem": "المشكلة", "Most companies already have the answers they need.": "أغلب الشركات تملك أصلاً الإجابات التي تحتاجها.", "AI can find them.": "والذكاء الاصطناعي يجدها.", "Today they're buried in documents, emails and systems nobody can search. Staff answer the same questions every day, and work waits on whoever knows where things are. With AI running on your own servers, your data never leaves the building.": "أما اليوم فهي مدفونة في مستندات ورسائل وأنظمة لا يمكن البحث فيها. يجيب الموظفون عن الأسئلة نفسها كل يوم، والعمل ينتظر من يعرف مكان كل شيء. ومع ذكاء اصطناعي يعمل على خوادمكم، لا تغادر بياناتكم مقرّكم أبداً.", "What we find in almost every first visit.": "هذا ما نجده في كل زيارة أولى تقريباً.", "Scattered chats in. Automated flow out.": "محادثات مبعثرة تدخل. مسار آلي يخرج.", "Before Synapse · keep scrolling": "قبل سينابس · تابع التمرير", "After Synapse": "بعد سينابس", "Requests, documents and invoices handled by automated flows": "طلبات ومستندات وفواتير تُنجزها مسارات آلية", "chaos": "فوضى", "flow": "نظام", "Approvals": "الاعتمادات", "Documents": "المستندات", "Invoices": "الفواتير", "Who approved the cement order?": "مين اعتمد طلب الأسمنت؟", "Request 0412 · Cement": "طلب 0412 · أسمنت", "Approved": "معتمد", "Ask Abu Fahad": "اسأل أبو فهد", "Request 0413 · Rebar": "طلب 0413 · حديد تسليح", "With finance": "لدى المالية", "He's travelling until Sunday": "مسافر لين الأحد", "Request 0414 · Diesel": "طلب 0414 · ديزل", "Did finance see this??": "المالية شافت هذا؟؟", "Request 0415 · Scaffolding": "طلب 0415 · سقالات", "Requested": "مُقدَّم", "Supply contract · v7": "عقد توريد · v7", "Signed": "موقّع", "Lease renewal · v3": "تجديد إيجار · v3", "Where is the signed copy?": "وين النسخة الموقّعة؟", "Supplier NDA · v1": "اتفاقية سرية مع مورّد · v1", "Site permit": "تصريح الموقع", "Valid": "ساري", "INV-2291 (typed 3×)": "INV-2291 (مكتوبة 3 مرات)", "INV-2291 · Cement": "INV-2291 · أسمنت", "Cleared": "مقبولة", "INV-2292 · Diesel": "INV-2292 · ديزل", "Synced": "متزامنة", "Pay supplier before Thu!": "ادفع للمورّد قبل الخميس!", "INV-2293 · Due Thu": "INV-2293 · تستحق الخميس", "Scheduled": "مجدولة", "Resend the PDF pls": "أرسل الـPDF مرة ثانية لو سمحت", "INV-2294 · Scaffolding": "INV-2294 · سقالات", "Sent": "مُرسلة", "Example": "مثال", "Build": "التنفيذ", "Request 0412": "طلب 0412", "Contracts": "العقود", "Supply contract": "عقد توريد", "Lease renewal": "تجديد إيجار", "Supplier NDA": "اتفاقية سرية مع مورّد", "AI assistants": "مساعدو الذكاء الاصطناعي", "Online": "متصل", "Done": "تمت", "Free": "مجانية", "What's stuck?": "ما الذي تعطّل؟", "Riyadh, Sunday to Thursday": "الرياض، من الأحد إلى الخميس", "Arabic and English": "بالعربية والإنجليزية", "Your name": "الاسم", "Phone or email": "الجوال أو البريد الإلكتروني", "Where does work get stuck?": "أين يتعطّل العمل لديكم؟", "Example: purchase approvals take three days because they move through WhatsApp.": "مثال: اعتماد طلبات الشراء يستغرق ثلاثة أيام لأنه يمر عبر الواتساب.", "Request your free visit": "اطلبوا زيارتكم المجانية", "Add your name and a phone number or email, then try again.": "أضيفوا اسمكم ورقم جوالكم أو بريدكم الإلكتروني، ثم حاولوا مجدداً.", "Home": "الرئيسية", "Menu": "القائمة", "Close menu": "إغلاق القائمة", "Synapse System Solutions, home": "سينابس، الصفحة الرئيسية", "Products": "المنتجات", "Our products": "منتجاتنا", "__title:products": "المنتجات | سينابس", "What we build and operate for companies in Riyadh.": "ما نبنيه ونشغّله لشركات الرياض.", "AI systems for confidential use": "أنظمة ذكاء اصطناعي للاستخدام السرّي", "AI assistants and automation built for your company and run on your own servers, or on Saudi cloud accounts you control. Your data stays with you, and is never used to train outside models.": "مساعدات ذكية وأتمتة مبنية لشركتكم، تعمل على خوادمكم أو على حسابات سحابية داخل السعودية تملكون التحكم بها. تبقى بياناتكم لديكم، ولا تُستخدم أبداً لتدريب نماذج خارجية.", "Works in Arabic and English": "يعمل بالعربية والإنجليزية", "Runs on your servers or in a Saudi cloud region": "يعمل على خوادمكم أو في منطقة سحابية داخل السعودية", "Connected to your documents, ERP and email": "متصل بمستنداتكم ونظام تخطيط الموارد وبريدكم", "Ticketing systems": "أنظمة التذاكر", "A single record for every request: IT faults, maintenance, customer complaints and internal approvals. Each ticket carries an owner, a deadline and a history, instead of a chat thread.": "سجلّ واحد لكل طلب: أعطال تقنية المعلومات، والصيانة، وشكاوى العملاء، والموافقات الداخلية. لكل تذكرة مسؤول وموعد وسجل، بدلاً من محادثة واتساب.", "Requests by WhatsApp, email or web form": "طلبات عبر واتساب أو البريد أو نموذج على الموقع", "Owners, deadlines and automatic reminders": "مسؤولون ومواعيد وتذكيرات تلقائية", "Reports on response and resolution times": "تقارير عن أوقات الاستجابة والحل", "Booking systems": "أنظمة الحجز", "Online booking for appointments, rooms, vehicles and equipment, with confirmations and reminders sent automatically in Arabic and English.": "حجز إلكتروني للمواعيد والقاعات والمركبات والمعدات، مع تأكيدات وتذكيرات تُرسل تلقائياً بالعربية والإنجليزية.", "Customers book online or by WhatsApp": "يحجز عملاؤكم عبر الموقع أو واتساب", "Automatic confirmations and reminders": "تأكيدات وتذكيرات تلقائية", "Calendars synced across staff and resources": "تقويم متزامن بين الموظفين والموارد", "Forward deployed engineers": "مهندسون ميدانيون في شركتكم", "Our engineers work inside your company, alongside your team. They find where work stalls, build the fix, and stay until your people are using it.": "يعمل مهندسونا داخل شركتكم، إلى جانب فريقكم. يحدّدون أين يتعطل العمل، ويبنون الحل، ويبقون حتى يستخدمه موظفوكم.", "On-site in Riyadh, Sunday to Thursday": "في مقرّكم بالرياض، من الأحد إلى الخميس", "Build and adjust the systems with your team": "يبنون الأنظمة ويعدّلونها مع فريقكم", "Training and support in Arabic and English": "تدريب ودعم بالعربية والإنجليزية", "Tell us the problem, not the product.": "أخبرونا بالمشكلة، لا بالمنتج.", "Describe where work gets stuck, and we'll say which of these fits — or whether none of them does.": "صِفوا لنا أين يتعطّل العمل، ونخبركم أيٌّ من هذه يناسبكم — أو إن كان لا يناسبكم أيٌّ منها.", "© 2026 Synapse System Solutions · CR 7055631829": "© 2026 Synapse System Solutions · س.ت. 7055631829", "Four systems we build. Each one replaces something your team is doing by hand today.": "أربعة أنظمة نبنيها. كلٌّ منها يحلّ محلّ عمل يدوي يقوم به فريقكم اليوم.", "Ask your own documents a question and get the answer in seconds — on your servers, never anyone else's.": "اسألوا مستنداتكم سؤالاً واحصلوا على الإجابة في ثوانٍ — على خوادمكم، لا على خوادم أحد آخر.", "Replaces: digging through folders and asking three people": "يحلّ محلّ: البحث في المجلدات وسؤال ثلاثة أشخاص", "Every request gets an owner and a deadline the moment it arrives.": "كل طلب يحصل على مسؤول وموعد في اللحظة التي يصل فيها.", "Replaces: WhatsApp threads nobody owns": "يحلّ محلّ: محادثات واتساب لا مسؤول لها", "Customers book themselves. Confirmations and reminders go out without anyone typing.": "يحجز عملاؤكم بأنفسهم. وتُرسل التأكيدات والتذكيرات دون أن يكتبها أحد.", "Replaces: phone calls, double bookings and no-shows": "يحلّ محلّ: المكالمات والحجوزات المزدوجة والمواعيد الضائعة", "An engineer inside your company, finding what's stuck and building the fix on-site.": "مهندس داخل شركتكم، يجد ما تعطّل ويبني الحل في موقعكم.", "Replaces: a vendor who sends a proposal and disappears": "يحلّ محلّ: مورّد يرسل عرضاً ثم يختفي", "See how it works": "اطّلعوا على التفاصيل", "Book a visit about this": "احجزوا زيارة بخصوص هذا", "(optional)": "(اختياري)", "Registered Saudi company · CR 7055631829": "شركة سعودية مسجّلة · س.ت. 7055631829", "About": "بخصوص", "Next": "التالي", "Sending…": "جارٍ الإرسال…", "Sending your request…": "جارٍ إرسال طلبكم…", "Still sending. The first request can take up to a minute.": "ما زال الإرسال جارياً. قد يستغرق الطلب الأول دقيقة كاملة.", "Check your phone number or email, then try again.": "تحقّقوا من رقم جوالكم أو بريدكم الإلكتروني، ثم حاولوا مجدداً.", "Thank you. Your request reached us.": "شكراً لكم. وصلنا طلبكم.", "Send another request": "أرسلوا طلباً آخر", "We'll be in touch at {reach}.": "سنتواصل معكم على {reach}.", "You can also call us on": "ويمكنكم أيضاً الاتصال بنا على", "We couldn't send your request just now. Try again in a minute, or call us on {phone}.": "تعذّر إرسال طلبكم الآن. حاولوا مجدداً بعد دقيقة، أو اتصلوا بنا على {phone}.", "Describe the problem, or the system you need. We'll build it. Write to us here, or call": "صِفوا المشكلة أو النظام الذي تحتاجونه، ونحن نبنيه. راسلونا من هنا، أو اتصلوا على", "You send a message or call us": "ترسلون رسالة أو تتصلون بنا", "We get back to you": "نتواصل معكم", "We visit your office for sixty minutes": "نزوركم في مكتبكم ستين دقيقة", "Trigger": "البداية", "AI": "الذكاء الاصطناعي", "Action": "الإجراء", "Done · 08:40": "تم · 08:40", "WhatsApp: “Need 40 bags of cement”": "واتساب: «نحتاج 40 كيس أسمنت»", "Reads it, opens request 0412": "يقرأ الرسالة ويفتح الطلب 0412", "Routed to finance": "يُحال إلى المالية", "Approved, site notified": "اعتُمد وأُبلغ الموقع", "Contract arrives by email": "يصل العقد عبر البريد", "Extracts parties, dates, terms": "يستخرج الأطراف والتواريخ والبنود", "Filed as supply contract v7": "يُحفظ كعقد توريد v7", "Signed and searchable": "موقّع وقابل للبحث", "Invoice PDF received": "تصل الفاتورة بصيغة PDF", "Reads line items, checks PO": "يقرأ البنود ويطابق أمر الشراء", "Synced to accounting": "تُزامَن مع المحاسبة", "Payment scheduled Thu": "جُدول الدفع يوم الخميس"};
try{window.__T=T}catch(e){}
const norm=s=>s.replace(/\s+/g," ").trim();
const t=s=>AR&&T[s]!==undefined?T[s]:s;
const reduce=root.classList.contains("reduced");
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const hasG=typeof gsap!=="undefined"&&typeof ScrollTrigger!=="undefined";
const anim=hasG&&!reduce;
if(anim){gsap.registerPlugin(ScrollTrigger);root.classList.add("anim")}
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function safe(name,fn){try{fn()}catch(e){console.warn("[synapse]",name,e)}}

/* ---------- language: switch, and the Arabic text pass ---------- */
safe("i18n",()=>{
  const btn=$("#langBtn");
  if(btn){
    if(AR){btn.textContent="EN";btn.lang="en";btn.setAttribute("aria-label","Switch to English")}
    btn.addEventListener("click",()=>{const next=AR?"en":"ar";try{localStorage.setItem("syn-lang",next)}catch(e){}location.hash=next;location.reload()});
  }
  if(!AR)return;
  document.title=T["__title:"+(document.body.dataset.page||"")]||T.__title;
  $$("[data-ar]").forEach(el=>{el.innerHTML=el.dataset.ar});
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode&&/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
  nodes.forEach(n=>{const k=norm(n.nodeValue);if(!k||T[k]===undefined)return;n.nodeValue=n.nodeValue.match(/^\s*/)[0]+T[k]+n.nodeValue.match(/\s*$/)[0]});
  ["aria-label","placeholder","alt","data-cursor"].forEach(a=>$$("["+a+"]").forEach(el=>{const k=norm(el.getAttribute(a));if(T[k]!==undefined)el.setAttribute(a,T[k])}));
});

/* ---------- loader ---------- */
let loaderDone=reduce;
safe("loader",()=>{
  const L=$("#loader");if(!L)return;
  if(reduce){L.remove();return}
  /* the intro plays once per visit; later pages skip it */
  if(root.classList.contains("seen")){L.remove();loaderDone=true;setTimeout(()=>window.dispatchEvent(new Event("syn:ready")),0);return}
  try{sessionStorage.setItem("syn-seen","1")}catch(e){}
  const num=$("#loaderNum"),t0=performance.now();
  const finish=()=>{if(loaderDone)return;loaderDone=true;L.classList.add("done");setTimeout(()=>L.remove(),1100);window.dispatchEvent(new Event("syn:ready"))};
  (function step(now){const p=clamp((now-t0)/1150);num.textContent=String(Math.round(p*100)).padStart(3,"0");if(p<1)requestAnimationFrame(step);else finish()})(t0);
  setTimeout(finish,2600);
});

/* ---------- smooth scroll ---------- */
let lenis=null;
safe("lenis",()=>{
  if(reduce||typeof Lenis==="undefined")return;
  lenis=new Lenis({lerp:.09,smoothWheel:true});
  if(hasG){lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
});
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
  const id=a.getAttribute("href");if(id.length<2)return;const t=document.getElementById(id.slice(1));if(!t)return;
  e.preventDefault();if(lenis)lenis.scrollTo(t,{duration:1.5});else t.scrollIntoView({behavior:reduce?"auto":"smooth"});
}));

/* ---------- cursor: the logo's spark ---------- */
safe("cursor",()=>{
  if(!fine||reduce)return;
  const star=$("#cStar");if(!star)return;root.classList.add("has-cursor");
  addEventListener("pointermove",e=>{star.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;star.classList.remove("off")},{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>star.classList.add("off"));
  document.addEventListener("pointerover",e=>{const t=e.target;
    const field=!!t.closest("textarea,select,input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button])");
    star.classList.toggle("text",field);
    star.classList.toggle("hover",!field&&!!t.closest("a,button,summary,[role=button],label,input"));});
  $$(".magnetic").forEach(el=>{
    el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.28}px,${(e.clientY-r.top-r.height/2)*.38}px)`});
    el.addEventListener("pointerleave",()=>{el.style.transform=""});
  });
});

/* ---------- nav, progress, clock ---------- */
safe("nav",()=>{
  const nav=$("#nav"),bar=$("#progress");let last=scrollY;
  const onScroll=()=>{const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?y/max:0})`;
    if(y>last+4&&y>200&&!nav.classList.contains("open"))nav.classList.add("hide");else if(y<last-4)nav.classList.remove("hide");last=y};
  addEventListener("scroll",onScroll,{passive:true});onScroll();
});
/* ---------- phone menu ---------- */
safe("menu",()=>{
  const nav=$("#nav"),btn=$("#menuBtn");if(!nav||!btn)return;
  const set=o=>{nav.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);btn.setAttribute("aria-label",t(o?"Close menu":"Menu"))};
  btn.addEventListener("click",()=>set(!nav.classList.contains("open")));
  $$(".nav-links a",nav).forEach(a=>a.addEventListener("click",()=>set(false)));
  addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){set(false);btn.focus()}});
  addEventListener("resize",()=>{if(innerWidth>980)set(false)});
});

/* ---------- hero: the Synapse mark as a particle nervous system ---------- */
safe("gl",()=>{
  if(typeof THREE==="undefined")return;
  const cv=$("#gl"),hero=$("#hero");if(!cv||!hero)return;
  let renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true,powerPreference:"high-performance"})}catch(e){return}
  if(!renderer.getContext())return;
  root.classList.add("gl-on");
  const PR=Math.min(devicePixelRatio||1,2);renderer.setPixelRatio(PR);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=10;
  const small=innerWidth<700;
  const NS=small?2600:5000,NA=small?900:2200,N=NS+NA;
  const tgt=new Float32Array(N*3),cha=new Float32Array(N*3),siz=new Float32Array(N),arc=new Float32Array(N),sd=new Float32Array(N),col=new Float32Array(N*3);
  // mark coordinates are the logo's own (#mark symbol): nodes at (24,38) and (96,82), spark centred on (60,60)
  const K=.066,toW=(px,py)=>[(px-60)*K,-(py-60)*K];
  const cA=new THREE.Color("#1AA3F0"),cB=new THREE.Color("#DCEBFF"),cS=new THREE.Color("#9FE0FF"),cM=new THREE.Color("#2F63D6");
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const ball=r=>{const u=Math.random(),v=Math.random(),th=2*Math.PI*u,ph=Math.acos(2*v-1),rr=r*Math.cbrt(Math.random());return[rr*Math.sin(ph)*Math.cos(th),rr*Math.sin(ph)*Math.sin(th),rr*Math.cos(ph)]};
  // a point inside a spark diamond (half-length L, half-width w), rotated by ang
  const dia=(L,w,ang)=>{let u,v;do{u=rnd(-1,1);v=rnd(-1,1)}while(Math.abs(u)+Math.abs(v)>1);const x=v*w,y=u*L,c=Math.cos(ang),n=Math.sin(ang);return[x*c-y*n,x*n+y*c,1-Math.abs(u)-Math.abs(v)]};
  const LN=[[31,42,47,52],[73,68,89,78]],SC=2.1;
  for(let i=0;i<NS;i++){
    // aArc runs ~0 at node A, .15..1 along the first line, 1.12 at the spark, 1.25..2.1 along the second line, ~2.25 at node B; -1 is ambient dust.
    // Node particles get a spread of values so the passing signal sparkles across the ring instead of lighting it all at once.
    let px,py,a=-1,s=rnd(1.8,3),c=Math.random()<.3?cA:cB,z=rnd(-.25,.25);const k=Math.random();
    if(k<.42){const B=k<.21,t=Math.random()*6.283,rr=6.5+rnd(-1.15,1.15);px=(B?96:24)+rr*Math.cos(t);py=(B?82:38)+rr*Math.sin(t);a=B?2.25+rnd(-.1,.25):rnd(-.25,.1)}
    else if(k<.62){const B=k<.52,l=LN[B?1:0],u=Math.random(),o=rnd(-.8,.8);px=l[0]+(l[2]-l[0])*u-.5215*o;py=l[1]+(l[3]-l[1])*u+.8533*o;a=B?1.25+u*.85:.15+u*.85}
    else{const q=Math.random();let p;
      if(q<.44)p=dia(10*SC,.9*SC,0);else if(q<.76)p=dia(7*SC,.9*SC,Math.PI/2);else if(q<.88)p=dia(3.6*SC,.6*SC,Math.PI/4);else p=dia(3.6*SC,.6*SC,-Math.PI/4);
      px=60+p[0];py=60+p[1];a=1.12;c=p[2]>.6?cS:Math.random()<.6?cA:cS;s=rnd(1.8,2.8)+p[2]*2.2;z=rnd(-.12,.12)}
    const w=toW(px,py);tgt[i*3]=w[0];tgt[i*3+1]=w[1];tgt[i*3+2]=z;
    const b=ball(6.5);cha[i*3]=b[0]*1.6;cha[i*3+1]=b[1]*1.1;cha[i*3+2]=b[2]*.6;
    siz[i]=s;arc[i]=a;sd[i]=Math.random();col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;
  }
  for(let i=NS;i<N;i++){const b=ball(10),c=cM;tgt[i*3]=b[0]*1.2;tgt[i*3+1]=b[1]*.8;tgt[i*3+2]=b[2]*.5-4;cha[i*3]=tgt[i*3]*1.15;cha[i*3+1]=tgt[i*3+1]*1.15;cha[i*3+2]=tgt[i*3+2];
    siz[i]=rnd(.9,2);arc[i]=-1;sd[i]=Math.random();col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.BufferAttribute(new Float32Array(tgt),3));
  geo.setAttribute("aTarget",new THREE.BufferAttribute(tgt,3));
  geo.setAttribute("aChaos",new THREE.BufferAttribute(cha,3));
  geo.setAttribute("aSize",new THREE.BufferAttribute(siz,1));
  geo.setAttribute("aArc",new THREE.BufferAttribute(arc,1));
  geo.setAttribute("aSeed",new THREE.BufferAttribute(sd,1));
  geo.setAttribute("aColor",new THREE.BufferAttribute(col,3));
  const uni={uTime:{value:0},uMorph:{value:1},uPR:{value:PR},uMouse:{value:new THREE.Vector2(99,99)},uPulseO:{value:new THREE.Vector2(0,0)},uPulseT:{value:-99}};
  const VS=`
    attribute vec3 aTarget;attribute vec3 aChaos;attribute float aSize;attribute float aArc;attribute float aSeed;attribute vec3 aColor;
    uniform float uTime,uMorph,uPR,uPulseT;uniform vec2 uMouse,uPulseO;
    varying vec3 vColor;varying float vGlow;
    void main(){
      float d=clamp(uMorph*1.35-aSeed*.35,0.,1.);d=d*d*(3.-2.*d);
      vec3 p=mix(aTarget,aChaos,d);
      float wob=1.+d*5.;
      p.x+=sin(uTime*.7+aSeed*31.)*.028*wob;p.y+=cos(uTime*.6+aSeed*23.)*.028*wob;p.z+=sin(uTime*.5+aSeed*11.)*.05*wob;
      vec2 dm=p.xy-uMouse;float md=length(dm);
      float push=smoothstep(1.5,0.,md);
      p.xy+=normalize(dm+1e-4)*push*.7;p.z+=push*.6;
      float age=uTime-uPulseT;float rad=age*5.5;float pd=length(p.xy-uPulseO);
      float ring=exp(-pow((pd-rad)*2.,2.))*exp(-age*.8)*step(0.,age);
      p.xy+=normalize(p.xy-uPulseO+1e-4)*ring*.55;
      float sig=0.;
      if(aArc>=0.){float head=mod(uTime*.5,2.9)-.15;sig=exp(-pow((aArc-head)*6.,2.))*(1.-d);}
      vGlow=clamp(max(sig,ring)+push*.55,0.,1.);
      vColor=aColor;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=aSize*uPR*(1.+vGlow*1.8)*(10./max(1.5,-mv.z));
    }`;
  const FS=`
    varying vec3 vColor;varying float vGlow;
    void main(){vec2 c=gl_PointCoord-.5;float r=length(c);if(r>.5)discard;float a=smoothstep(.5,0.,r);
      vec3 col=mix(vColor,vec3(1.),vGlow*.85);gl_FragColor=vec4(col,a*(.62+vGlow*.38));}`;
  const mat=new THREE.ShaderMaterial({uniforms:uni,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;
  const grp=new THREE.Group();grp.add(pts);scene.add(grp);
  let W=1,H=1,vw=1,vh=1,offX=0,offY=0,sc=1;
  const resize=()=>{const r=hero.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
    vh=2*cam.position.z*Math.tan(cam.fov*Math.PI/360);vw=vh*cam.aspect;const wide=W>900;
    if(wide){sc=Math.min(1.2,vh*.5/3.8,vw*.42/5.6);offX=(RTL?-1:1)*vw*.24;offY=vh*.05}else{sc=Math.min(.82,vw*.76/5.6,vh*.28/3.8);offX=0;offY=vh*.255}
    grp.position.set(offX,offY,0);grp.scale.setScalar(sc)};
  resize();new ResizeObserver(resize).observe(hero);
  let tmx=99,tmy=99,mx=99,my=99,rotT=0;
  const toWorld=e=>{const r=hero.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width*2-1,ny=-((e.clientY-r.top)/r.height*2-1);return[nx,nx*vw/2,ny*vh/2]};
  hero.addEventListener("pointermove",e=>{const w=toWorld(e);rotT=w[0];tmx=w[1];tmy=w[2]},{passive:true});
  hero.addEventListener("pointerleave",()=>{tmx=99;tmy=99;rotT=0});
  hero.addEventListener("pointerdown",e=>{if(e.target.closest("a,button"))return;const w=toWorld(e);uni.uPulseO.value.set((w[1]-offX)/sc,(w[2]-offY)/sc);uni.uPulseT.value=uni.uTime.value});
  let visible=true;new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(hero);
  const clock=new THREE.Clock();let readyAt=null;
  addEventListener("syn:ready",()=>{readyAt=clock.getElapsedTime()});
  if(loaderDone)readyAt=0;
  (function frame(){
    requestAnimationFrame(frame);if(!visible)return;
    const t=clock.getElapsedTime();uni.uTime.value=reduce?0:t;
    const intro=reduce?0:readyAt===null?1:clamp(1-(t-readyAt)/2.4);const ie=intro*intro*(3-2*intro);
    uni.uMorph.value=Math.max(ie,clamp(scrollY/(H*.85)));
    mx+=(tmx-mx)*.12;my+=(tmy-my)*.12;uni.uMouse.value.set((mx-offX)/sc,(my-offY)/sc);
    if(!reduce){grp.rotation.y+=((rotT*.2+Math.sin(t*.3)*.08)-grp.rotation.y)*.05;grp.rotation.x=Math.sin(t*.23)*.06}
    renderer.render(scene,cam);
  })();
});

/* ---------- headings: split into words ---------- */
safe("split",()=>{
  $$(".split").forEach(h=>{
    if(!h.getAttribute("aria-label"))h.setAttribute("aria-label",h.textContent.trim());
    const words=h.textContent.trim().split(/\s+/);
    h.innerHTML=words.map((w,i)=>`<span class="wd" aria-hidden="true"><span class="wi" style="--i:${i}">${w}</span></span>`).join(" ");
  });
});

/* ---------- hero intro + scroll ---------- */
safe("heroIntro",()=>{
  if(!anim||!$("#hero"))return;
  const lines=$$(".hero-title .line>span"),side=$$(".hero-kicker,.hero-side>*,.hero-meta,.hero-hint");
  gsap.set(lines,{yPercent:115});gsap.set(side,{opacity:0,y:18});
  const go=()=>{gsap.to(lines,{yPercent:0,duration:1.25,ease:"expo.out",stagger:.09});gsap.to(side,{opacity:1,y:0,duration:1,ease:"expo.out",stagger:.07,delay:.35})};
  if(loaderDone)go();else addEventListener("syn:ready",go,{once:true});
  gsap.to(".hero-content",{yPercent:-18,opacity:0,ease:"none",scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:true}});
});

/* ---------- manifesto: words light up with the scroll ---------- */
safe("manifesto",()=>{
  const p=$("#manifesto");if(!p)return;
  const frag=document.createDocumentFragment();
  [...p.childNodes].forEach(n=>{const hl=n.nodeType===1;n.textContent.split(/(\s+)/).forEach(tok=>{if(!tok)return;
    if(/^\s+$/.test(tok)){frag.appendChild(document.createTextNode(tok));return}
    const s=document.createElement("span");s.className="w"+(hl?" hl":"");s.textContent=tok;frag.appendChild(s)})});
  p.textContent="";p.appendChild(frag);
  if(anim)gsap.fromTo($$(".w",p),{opacity:.13},{opacity:1,stagger:.05,ease:"none",scrollTrigger:{trigger:p,start:"top 82%",end:"bottom 42%",scrub:true}});
});

/* ---------- chaos -> flow ---------- */
safe("chaos",()=>{
  const sec=$("#chaos"),box=$("#items");if(!sec||!box)return;
  // kind, lane, chaos text, step, what the step does
  const D=[
    ["wa",0,"Who approved the cement order?","Trigger","WhatsApp: “Need 40 bags of cement”"],
    ["wa2",0,"Ask Abu Fahad","AI","Reads it, opens request 0412"],
    ["wa",0,"He's travelling until Sunday","Action","Routed to finance"],
    ["note",0,"Did finance see this??","Done · 08:40","Approved, site notified"],
    ["paper",1,"contract_FINAL_v7.pdf","Trigger","Contract arrives by email"],
    ["paper",1,"contract_FINAL_v7 (2).pdf","AI","Extracts parties, dates, terms"],
    ["note",1,"Where is the signed copy?","Action","Filed as supply contract v7"],
    ["paper",1,"scan_0032.jpg","Done","Signed and searchable"],
    ["xls",2,"INV-2291 (typed 3×)","Trigger","Invoice PDF received"],
    ["xls",2,"report_v3_old.xlsx","AI","Reads line items, checks PO"],
    ["note",2,"Pay supplier before Thu!","Action","Synced to accounting"],
    ["wa2",2,"Resend the PDF pls","Done","Payment scheduled Thu"]
  ];
  const CH=[[.05,.06],[.6,.02],[.3,.34],[.72,.4],[.08,.55],[.46,.12],[.8,.16],[.18,.26],[.55,.6],[.02,.32],[.38,.5],[.66,.7]];
  const ROT=[-9,7,-4,11,-13,5,-6,9,-3,12,-8,4],SCL=[1.06,.9,1.1,.95,1,.86,1.1,.92,1.02,.9,1.06,.95];
  const laneEls=["Approvals","Documents","Invoices"].map(n=>{const h=document.createElement("div");h.className="lane-h";h.textContent=t(n);box.appendChild(h);return h});
  const items=D.map((d,i)=>{const el=document.createElement("div");el.className="it k-"+d[0];el._lane=d[1];el._step=i%4;
    const k=d[3]==="AI"?" ai":d[3].indexOf("Done")===0?" ok":"";
    el.innerHTML=`<div class="face face-a"><span style="--bd:${(i%5)*.4}s">${t(d[2])}</span></div><div class="face face-b${k}"><span class="step"><i></i>${t(d[3])}</span><span class="tt">${t(d[4])}</span></div>`;
    box.appendChild(el);return el});
  // connectors between the steps of each flow; a dot runs along them in turn
  const cns=[];for(let l=0;l<3;l++)for(let s=0;s<3;s++){const c=document.createElement("div");c.className="cn";c.style.setProperty("--d",(l*.4+s)+"s");c.innerHTML="<b></b>";box.appendChild(c);cns.push(c)}
  const layout=()=>{
    const W=box.clientWidth,H=box.clientHeight,narrow=W<760,gut=narrow?20:48;
    const head=$(".chaos-head",sec).getBoundingClientRect(),stage=$(".chaos-stage",sec).getBoundingClientRect();
    const top=(head.bottom-stage.top)+(narrow?24:44);
    // wide: one flow per row, steps left to right. narrow: one flow per column, steps top to bottom
    // on small screens, leave room for the sticky book-a-visit bar and tighten the gaps when space runs short
    const lh=narrow?24:30,gx=narrow?10:36,reserve=narrow?84:24;
    const cw=narrow?(W-2*gut-2*gx)/3:Math.min(300,(W-2*gut-3*gx)/4),ch=cw<240?88:76;
    const gaps=narrow?3:2,fixedH=narrow?lh+4*ch:3*(lh+ch),gy=clamp((H-top-reserve-fixedH)/gaps,narrow?6:10,narrow?14:22);
    const gridW=narrow?3*cw+2*gx:4*cw+3*gx,gridH=fixedH+gaps*gy;
    const x0=(W-gridW)/2,y0=top+Math.max(0,H-top-gridH-reserve)*.4;
    const pos=(l,s)=>narrow?[x0+(RTL?2-l:l)*(cw+gx),y0+lh+s*(ch+gy)]:[x0+(RTL?3-s:s)*(cw+gx),y0+l*(lh+ch+gy)+lh];
    box.classList.toggle("narrow",narrow);
    items.forEach((el,i)=>{const [ox,oy]=pos(el._lane,el._step);
      el.style.width=cw+"px";el.style.height=ch+"px";el.style.left=ox+"px";el.style.top=oy+"px";
      // keep the whole chat bubble on screen, even when it is wider than its step card
      const sw=Math.max(cw,el.querySelector(".face-a>span").offsetWidth),lo=RTL?sw-cw+8:8,hi=Math.max(lo,RTL?W-cw-8:W-sw-8);
      const cx=clamp(W*CH[i][0],lo,hi),cy=top-30+(H-top)*CH[i][1];el._c=[cx-ox,cy-oy]});
    laneEls.forEach((h,l)=>{const [x,y]=pos(l,0);h.style.top=(y-lh)+"px";
      if(narrow){h.style.left=x+"px";h.style.width=cw+"px"}else{h.style.left=x0+"px";h.style.width=gridW+"px"}});
    cns.forEach((c,j)=>{const l=Math.floor(j/3),s=j%3,[ax,ay]=pos(l,s),[bx]=pos(l,s+1),st=c.style;
      if(narrow){c.className="cn v";st.left=(ax+cw/2-1)+"px";st.top=(ay+ch)+"px";st.width="2px";st.height=gy+"px"}
      else{c.className="cn h";st.left=(Math.min(ax,bx)+cw)+"px";st.top=(ay+ch/2-1)+"px";st.width=gx+"px";st.height="2px"}});
  };
  layout();
  if("IntersectionObserver" in window)new IntersectionObserver(e=>box.classList.toggle("vis",e[0].isIntersecting)).observe(sec);
  if(!anim){addEventListener("resize",layout);box.classList.add("flowing");return}
  ScrollTrigger.addEventListener("refreshInit",layout);
  const tl=gsap.timeline({defaults:{ease:"power3.inOut"},scrollTrigger:{trigger:sec,start:"top top",end:"bottom bottom",scrub:1,invalidateOnRefresh:true}});
  items.forEach((el,i)=>tl.fromTo(el,{x:()=>el._c[0],y:()=>el._c[1],rotation:ROT[i],scale:SCL[i]},{x:0,y:0,rotation:0,scale:1,duration:1},.12+(i%4)*.07));
  tl.to($$(".face-a",box),{opacity:0,duration:.18,stagger:.012},1.02)
    .to($$(".face-b",box),{opacity:1,duration:.22,stagger:.012},1.05)
    .to(laneEls,{opacity:1,duration:.2,stagger:.05},1.15)
    .to(cns,{opacity:1,duration:.2,stagger:.03},1.15)
    .to(".cw-a",{opacity:0,duration:.3},.9).to(".cw-b",{opacity:1,duration:.35},1.05)
    .to(".st-a",{opacity:0,duration:.1},1.05).to(".st-b",{opacity:1,duration:.12},1.08)
    .to({},{duration:.3});
  tl.eventCallback("onUpdate",()=>box.classList.toggle("flowing",tl.progress()>.85));
});

/* ---------- big CTA letters react to the cursor ---------- */
safe("bigline",()=>{
  const h=$(".bigline");if(!h)return;
  h.innerHTML=h.textContent.trim().split(" ").map(w=>`<span class="bw" aria-hidden="true">${(AR?[w]:[...w]).map(c=>`<span class="bl">${c}</span>`).join("")}</span>`).join(`<span class="sp" aria-hidden="true"></span>`);
  if(!fine||reduce)return;
  const L=$$(".bl",h),st=L.map(()=>({y:0,s:1}));let mx=-9999,my=-9999,vis=false;
  const sec=$("#contact");sec.addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY},{passive:true});sec.addEventListener("pointerleave",()=>{mx=my=-9999});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(h);
  (function loop(){requestAnimationFrame(loop);if(!vis)return;
    L.forEach((l,i)=>{const r=l.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2-st[i].y;const k=clamp(1-Math.hypot(mx-cx,my-cy)/280);
      st[i].y+=(-k*28-st[i].y)*.14;st[i].s+=(1+k*.06-st[i].s)*.14;l.style.transform=`translateY(${st[i].y.toFixed(2)}px) scale(${st[i].s.toFixed(3)})`;l.classList.toggle("hot",k>.45)})})();
});

/* ---------- contact form ---------- */
safe("form",()=>{
  const f=$("#cform");if(!f)return;
  const btn=f.querySelector("button[type=submit]"),btnLabel=btn.firstChild;let busy=false;
  /* one status line under the button */
  const say=s=>{$("#outMsg").textContent=s;$("#out").hidden=false};
  /* a status line ending in our number as a tap-to-call link; {phone} marks where it goes */
  const PHONE="055 001 3020",TEL="tel:+966550013020";
  const sayCall=key=>{const o=$("#outMsg"),p=t(key).split("{phone}"),a=document.createElement("a");a.href=TEL;a.dir="ltr";a.textContent=PHONE;o.textContent="";o.append(p[0],a,p[1]||"");$("#out").hidden=false};
  const FAIL="We couldn't send your request just now. Try again in a minute, or call us on {phone}.";
  /* sent: the confirmation replaces the form, repeating back where we will reply */
  const showSent=reach=>{const body=$("#sentBody"),parts=t("We'll be in touch at {reach}.").split("{reach}"),bd=document.createElement("bdi");bd.textContent=reach;body.textContent="";body.append(parts[0],bd,parts[1]||"");$("#out").hidden=true;f.classList.add("is-sent");const h=$("#sentTitle");if(h)h.focus({preventScroll:true})};
  const again=$("#sentAgain");if(again)again.addEventListener("click",()=>{f.classList.remove("is-sent");$("#fName").focus()});
  f.addEventListener("submit",async e=>{e.preventDefault();if(busy)return;const n=$("#fName").value.trim(),r=$("#fReach").value.trim(),m=$("#fMsg").value.trim();
    if(!n||!r){say(t("Add your name and a phone number or email, then try again."));return}
    if(!API_URL){sayCall(FAIL);return}
    /* the product the visitor came from (index.html?about=…) heads the message we send */
    const message=((window.__about?window.__about+"\n":"")+m).slice(0,2000);
    /* send to the backend; a sleeping free-tier server can take up to a minute to wake */
    const label=btnLabel.nodeValue;busy=true;btn.disabled=true;btnLabel.nodeValue=t("Sending…");say(t("Sending your request…"));
    const slow=setTimeout(()=>say(t("Still sending. The first request can take up to a minute.")),8000);
    let res=null,data=null;
    try{res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n,reach:r,message,lang:AR?"ar":"en",website:$("#fWeb").value}),signal:AbortSignal.timeout(70000)});data=await res.json().catch(()=>null)}catch(err){}
    clearTimeout(slow);busy=false;btn.disabled=false;btnLabel.nodeValue=label;
    if(res&&res.ok&&data&&data.ok){f.reset();showSent(r);return}
    if(data&&data.fields&&data.fields.reach){say(t("Check your phone number or email, then try again."));return}
    /* failed: the fields keep what they typed, so pressing send again is enough */
    sayCall(FAIL);
  });
});

/* ---------- reveal on enter (set up last, after the pin exists) ---------- */
safe("reveal",()=>{
  if(!anim)return;
  const els=$$("[data-reveal],.split");
  ScrollTrigger.batch(els,{start:"top 88%",once:true,onEnter:b=>b.forEach((el,i)=>{el.style.setProperty("--d",(i*.08)+"s");el.classList.add("in")})});
});

/* ---------- a link such as index.html#contact lands on its section once the layout has settled ---------- */
addEventListener("load",()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id||/^(ar|en)$/.test(id))return;const el=document.getElementById(id);if(!el)return;
  setTimeout(()=>{if(lenis)lenis.scrollTo(el,{immediate:true,force:true});else el.scrollIntoView()},150)});

if(anim){addEventListener("load",()=>ScrollTrigger.refresh());if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh())}
})();

/* ---------- which product the visitor came from, carried into the form ---------- */
(function(){
  var LABELS={"local-ai":"AI systems for confidential use","ticketing":"Ticketing systems",
              "booking":"Booking systems","engineers":"Forward deployed engineers"};
  var about=null;
  try{about=new URLSearchParams(location.search).get("about")}catch(e){}
  if(!about||!LABELS[about])return;
  var chip=document.getElementById("aboutChip"),what=document.getElementById("aboutWhat");
  if(!chip||!what)return;
  var ar=document.documentElement.lang==="ar";
  var dict=window.__T||{},lbl=LABELS[about];
  what.textContent=(ar?(dict["About"]||"بخصوص"):"About")+": "+(ar&&dict[lbl]?dict[lbl]:lbl);
  chip.hidden=false;
  window.__about=(ar?"بخصوص":"About")+": "+(ar&&dict[lbl]?dict[lbl]:lbl);
})();

/* ---------- sticky book-a-visit bar on small screens ---------- */
(function(){
  var bar=document.getElementById("stickyCta"),hero=document.getElementById("hero"),
      target=document.getElementById("contact");
  if(!bar)return;
  var past=false,atForm=false;
  function sync(){var on=past&&!atForm;bar.classList.toggle("show",on);bar.inert=!on}
  if("IntersectionObserver" in window){
    if(hero)new IntersectionObserver(function(e){past=!e[0].isIntersecting;sync()},{threshold:0}).observe(hero);
    else past=true;
    if(target)new IntersectionObserver(function(e){atForm=e[0].isIntersecting;sync()},{threshold:0}).observe(target);
  }
})();
