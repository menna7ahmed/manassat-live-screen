/* ===== البيانات (تُحفظ في متصفح الجهاز في هذه النسخة التجريبية) ===== */
const KEY="manassat_live_v4";
const ME="manassat_me";
const ROLES={
  admin:{n:"أدمن",d:"اعتماد ونشر، مبيعات، وضع الضيوف، المستخدمون"},
  editor:{n:"محرر",d:"يكتب المحتوى ويرسله للاعتماد"},
  viewer:{n:"مشاهد",d:"يقرأ اللوحة والجدول فقط"}
};
const PERMS=[["approve","اعتماد وجدولة ونشر"],["edit","إضافة وتعديل المحتوى"],["sales","أرقام المبيعات"],["guest","وضع الضيوف"],["users","المستخدمون والصلاحيات"]];
const TYPES={news:"خبر",team:"الفريق",employee:"موظف الأسبوع",ceo:"نصيحة الرئيس",thanks:"شكر العملاء",project:"مشروع جديد",ticker:"شريط متحرك"};
const ST={draft:{n:"مسودة",c:"draft"},pending:{n:"بانتظار الموافقة",c:"pending"},scheduled:{n:"مجدول",c:"scheduled"},published:{n:"منشور",c:"published"}};
const ITEM_DUR=15;
const DAYN=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const DEF={
  sections:[
    {id:"overview",name:"نظرة عامة (كل البطاقات)",on:true,sec:60},
    {id:"sales",name:"مؤشرات المبيعات",on:true,sec:60},
    {id:"employee",name:"موظف الأسبوع",on:true,sec:60},
    {id:"news",name:"أخبار اليوم",on:true,sec:60},
    {id:"auction",name:"المزاد القادم",on:true,sec:60},
    {id:"projects",name:"مشاريعنا الجديدة",on:true,sec:60},
    {id:"ceo",name:"نصيحة الرئيس التنفيذي",on:true,sec:60},
    {id:"team",name:"الفريق",on:true,sec:60},
    {id:"thanks",name:"شكرًا لعملائنا",on:true,sec:60},
    {id:"ai",name:"Menssat AI",on:true,sec:60}
  ],
  pinScene:null,tickerOn:true,pinned:null,guestUntil:0,auction:"",
  sales:[["البيع المباشر",0,0],["التمويل",0,0],["البيع على الخارطة",0,0],["التأجير السكني",0,0],["التأجير التجاري",0,0],["المزادات",0,0]].map(a=>({n:a[0],d:a[1],m:a[2]})),
  items:[],log:[],
  users:[
    {email:"admin@manassat.local",pass:"admin123",name:"المدير",role:"admin",active:true},
    {email:"editor@manassat.local",pass:"editor123",name:"المحرر",role:"editor",active:true}
  ],
  perms:{admin:{approve:1,edit:1,sales:1,guest:1,users:1},editor:{approve:0,edit:1,sales:0,guest:0,users:0},viewer:{approve:0,edit:0,sales:0,guest:0,users:0}}
};
const clone=o=>JSON.parse(JSON.stringify(o));
/* ترقية بيانات قديمة: أي حالة "معتمد" تصبح "منشور"، وأي عنصر قديم يأخذ مدة ويوم */
function norm(s){
  s.sections=s.sections||clone(DEF.sections);
  s.items=s.items||[];s.log=s.log||[];s.sales=s.sales||clone(DEF.sales);
  s.users=(Array.isArray(s.users)&&s.users.length)?s.users:clone(DEF.users);
  const p=Object.assign(clone(DEF.perms),s.perms||{});
  ["admin","editor","viewer"].forEach(r=>{p[r]=p[r]||{};PERMS.forEach(([k])=>{p[r][k]=p[r][k]?1:0})});
  PERMS.forEach(([k])=>{p.admin[k]=1});
  s.perms=p;
  s.items.forEach(i=>{
    if(i.status==="approved")i.status="published";
    if(!ST[i.status])i.status="draft";
    if(!i.dur)i.dur=ITEM_DUR;
    if(typeof i.day!=="string")i.day="";
  });
  s.log.forEach(l=>{if(!l.k)l.k="edit"});
  return s;
}
function load(){
  try{const r=localStorage.getItem(KEY);if(r)return norm(JSON.parse(r))}catch(e){}
  return norm(clone(DEF));
}
function write(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function save(s,msg,kind){
  if(msg){s.log.unshift({t:Date.now(),u:user?user.name:"-",m:msg,k:kind||"edit"});s.log=s.log.slice(0,80)}
  write(s);
}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Number(n).toLocaleString("en-US");
const when=t=>new Date(t).toLocaleString("ar-EG-u-nu-latn",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
const pad=n=>String(n).padStart(2,"0");
const todayStr=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dayLabel=d=>{const x=new Date(d+"T00:00:00");return DAYN[x.getDay()]+" "+x.getDate()+" "+x.toLocaleDateString("ar-EG-u-nu-latn",{month:"long"})};
const app=document.getElementById("app");
let user=null,timer=null,clockT=null,tab="overview";

/* ===== الشاشة الرئيسية: كل البطاقات ظاهرة معًا، والعناصر المتعددة تتبدل داخل البطاقة ===== */
const guestOn=s=>s.guestUntil>Date.now();
const ACC=["#8B7FD6","#1FC6B4","#F29A2E","#E4509B","#1FB87F","#3E7BEF"];
const TY={employee:"employee",news:"news",projects:"project",ceo:"ceo",team:"team",thanks:"thanks"};
const LB={employee:"موظف الأسبوع",news:"أخبار اليوم",projects:"مشاريعنا الجديدة",ceo:"نصيحة الرئيس التنفيذي",team:"الفريق",thanks:"شكرًا لعملائنا"};
/* ضع الشعار هنا: مسار الصورة أو data:URI. إذا تُرك فارغًا يظهر اسم الشركة نصًا */
const LOGO_SRC="assets/logo-white.png";
const LOGOHTML=LOGO_SRC?`<img src="${LOGO_SRC}" alt="منصات العقارية">`:"منصات العقارية";
const ROT=15000; /* المدة الافتراضية لتبديل العناصر داخل البطاقة */
const parts=t=>String(t).split("|").map(x=>x.trim());
const titleOf=i=>parts(i.text)[0];
/* العنصر يظهر لو كان منشورًا (أو معتمدًا في البيانات القديمة) وكان يومه اليوم أو بدون يوم */
const live=i=>(i.status==="published"||i.status==="approved")&&(!i.day||i.day===todayStr());
/* تبديل العناصر داخل البطاقة بمدة كل عنصر، والدورة تعود من البداية */
function pick(s,id,t){
  const l=s.items.filter(i=>live(i)&&i.type===TY[id]);
  if(!l.length)return null;
  const pin=l.find(i=>i.id===s.pinned);if(pin)return pin;
  const tot=l.reduce((a,i)=>a+(Number(i.dur)||ITEM_DUR/1000||ROT/1000)*1000,0);
  let q=t%tot;
  for(const i of l){const d=(Number(i.dur)||ROT/1000)*1000;if(q<d)return i;q-=d}
  return l[0];
}
function card(s,id,t){
  
  if(id==="ai")return `<div class="c"><h3>Menssat AI</h3><p>شريكك الذكي في العمل: تقارير أسرع وقرارات أدق.</p></div>`;
  if(id==="auction"){
    const ms=s.auction?new Date(s.auction)-Date.now():0,ok=ms>0;
    const d=ok?Math.floor(ms/864e5):0,h=ok?Math.floor(ms%864e5/36e5):0,m=ok?Math.floor(ms%36e5/6e4):0;
    return `<div class="c"><h3>المزاد القادم</h3><div class="cd"><div>${fmt(d)}<small>أيام</small></div><div>${fmt(h)}<small>ساعات</small></div><div>${fmt(m)}<small>دقائق</small></div></div></div>`;
  }
  const it=pick(s,id,t),[x,y]=it?parts(it.text):["",""];
  const none=`<p class="none">لا يوجد محتوى معتمد بعد.</p>`;
  if(id==="employee")return `<div class="c emp"><h3>${LB[id]}</h3>`+(it?`<div class="av">${esc(x.charAt(0))}</div><b>${esc(x)}</b><span class="by">${esc(y||"")}</span><span class="pill">شكرًا لجهودك وتميّزك الدائم</span>`:none)+`</div>`;
  if(id==="news")return `<div class="c news"><h3>${LB[id]}</h3>`+(it?`<h2>${esc(x)}</h2><p>${esc(y||"")}</p>`:`<p>لا يوجد خبر معتمد بعد.</p>`)+`</div>`;
  return `<div class="c"><h3>${LB[id]}</h3>`+(it?`<p><b>${esc(x)}</b></p>${y?`<p>${esc(y)}</p>`:""}`:none)+`</div>`;
}
function view(s,t){
  const n=new Date(),ss={on:true};
  let r1="";
  if(ss&&ss.on){
    if(guestOn(s))r1=`<div class="hello">أهلاً بكم في منصات العقارية</div>`;
    else{
      const td=s.sales.reduce((a,x)=>a+Number(x.d),0),tm=s.sales.reduce((a,x)=>a+Number(x.m),0);
      r1=`<div class="tile total"><small>إجمالي مبيعات اليوم</small><div class="n">${fmt(td)} <small>ريال</small></div><div class="s">إجمالي الشهر: ${fmt(tm)}</div></div>`+
        s.sales.map((x,i)=>`<div class="tile" style="--a:${ACC[i%6]}"><small>${esc(x.n)}</small><div class="n">${fmt(x.d)}</div><div class="s">ريال | الشهر ${fmt(x.m)}</div></div>`).join("");
    }
  }
  const col=card(s,"auction",t)+card(s,"projects",t);
  return `<div class="top"><div class="logo">${LOGOHTML}</div><div class="tag-line">معًا.. نصنع مستقبل العقار</div><div class="clock"><b>${n.toLocaleTimeString("ar-EG-u-nu-latn",{hour:"2-digit",minute:"2-digit"})}</b>${n.toLocaleDateString("ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div></div>`+
    (r1?`<div class="rw r1">${r1}</div>`:"")+
    `<div class="rw r2">${col?`<div class="col">${col}</div>`:""}${card(s,"news",t)}${card(s,"employee",t)}</div>`+
    `<div class="rw r3">${["ceo","team","ai","thanks"].map(i=>card(s,i,t)).join("")}</div>`;
}
const hdr=()=>{const n=new Date();return `<div class="top"><div class="logo">${LOGOHTML}</div><div class="tag-line">معًا.. نصنع مستقبل العقار</div><div class="clock"><b>${n.toLocaleTimeString("ar-EG-u-nu-latn",{hour:"2-digit",minute:"2-digit"})}</b>${n.toLocaleDateString("ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div></div>`};
/* هل في الشاشة محتوى معتمد يستحق العرض؟ الشاشات الفارغة تُتخطى تلقائيًا */
function has(s,id){
  if(id==="overview"||id==="ai")return true;
  if(id==="sales")return !guestOn(s);
  if(id==="auction")return !!s.auction&&new Date(s.auction)>Date.now();
  return s.items.some(i=>live(i)&&i.type===TY[id]);
}
function scene(id,s,t){
  if(id==="overview")return view(s,t);
  if(id==="sales"){
    const td=s.sales.reduce((a,x)=>a+Number(x.d),0),tm=s.sales.reduce((a,x)=>a+Number(x.m),0);
    return hdr()+`<div class="rw" style="flex:1"><div class="tile total"><small>إجمالي مبيعات اليوم</small><div class="n">${fmt(td)} <small>ريال</small></div><div class="s">إجمالي الشهر: ${fmt(tm)}</div></div></div><div class="g6">`+
      s.sales.map((x,i)=>`<div class="tile" style="--a:${ACC[i%6]}"><small>${esc(x.n)}</small><div class="n">${fmt(x.d)}</div><div class="s">ريال | الشهر ${fmt(x.m)}</div></div>`).join("")+`</div>`;
  }
  return hdr()+`<div class="rw" style="flex:1">${card(s,id,t)}</div>`;
}
/* كل شاشة تظهر مدتها (60 ثانية افتراضيًا) ثم تتبدل للتي بعدها، ومحسوبة من الساعة فتتزامن كل الأجهزة */
function showScreen(){
  clearTimeout(timer);clearInterval(clockT);
  app.innerHTML=`<div class="shell"><div class="screen" id="sc"></div><div class="tk" id="tk"></div></div>`;
  let last="",lastT="";
  const tick=()=>{
    const s=load(),t=Date.now();
    let L=s.sections.filter(x=>x.on&&has(s,x.id));
    const pin=L.find(x=>x.id===s.pinScene);if(pin)L=[pin];
    let cur=L[0];
    if(L.length>1){const tot=L.reduce((a,x)=>a+x.sec*1000,0);let q=t%tot;for(const x of L){if(q<x.sec*1000){cur=x;break}q-=x.sec*1000}}
    const sc=document.getElementById("sc");if(!sc)return;
    /* الشريط المتحرك خارج منطقة التبديل حتى لا تعاد حركته مع كل شاشة */
    const tx=s.tickerOn===false?[]:s.items.filter(i=>live(i)&&i.type==="ticker").map(i=>i.text),kk=tx.join("\u0001"),tk=document.getElementById("tk");
    if(kk!==lastT){
      lastT=kk;tk.style.display=tx.length?"flex":"none";
      if(tx.length){
        const one=tx.map(x=>`<span dir="rtl">${esc(x)}</span>`).join("<i></i>")+"<i></i>",k=Math.min(8,Math.ceil(160/kk.length)),half=one.repeat(k);
        tk.innerHTML=`<div class="tt" style="animation-duration:${Math.max(25,kk.length*k*.22)}s">${half}${half}</div>`;
      }
    }
    const h=cur?scene(cur.id,s,t):`<p style="color:#fff;padding:4vw">لا يوجد محتوى لعرضه. أضف محتوى واعتمده من لوحة التحكم.</p>`;
    const k=(cur?cur.id:"")+h;
    if(k!==last){sc.className="screen"+(cur&&cur.id!=="overview"?" big":"");sc.innerHTML=h;last=k}
  };
  tick();timer=setInterval(tick,1000);
}

/* ===== لوحة التحكم ===== */
let weekOff=0,q="",fType="",fStatus="",editId=null,newDay=null;
const TABS=[
  ["overview","نظرة عامة",null],
  ["content","المحتوى","edit"],
  ["schedule","جدول الأسبوع",null],
  ["screens","الشاشات والمدة","approve"],
  ["sales","المبيعات","sales"],
  ["guest","وضع الضيوف","guest"],
  ["users","المستخدمون والصلاحيات","users"],
  ["log","السجل",null]
];
function can(p){if(!user)return false;const s=load();return !!(s.perms[user.role]&&s.perms[user.role][p])}
function weekStart(off){
  const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-d.getDay()+off*7);return d;
}
/* العناصر المجدولة التي جاء يومها تُنشر تلقائيًا، وتُسجل في السجل */
function autoPublish(){
  const s=load();let n=0;
  const midnight=new Date();midnight.setHours(0,0,0,0);
  s.items.forEach(i=>{
    /* ينشر تلقائيًا لما يجي يومه، بشرط إنه اتجدول قبل النهارده (مش نفس اللحظة) */
    if(i.status==="scheduled"&&i.day&&i.day<=todayStr()&&(i.day<todayStr()||!i.schedAt||i.schedAt<midnight.getTime())){
      i.status="published";n++;
    }
  });
  if(n){
    s.log.unshift({t:Date.now(),u:"النظام",m:`نشر تلقائي لـ ${n} عنصر حسب الجدول`,k:"auto"});
    s.log=s.log.slice(0,80);write(s);
  }
  return s;
}

function showLogin(err){
  clearTimeout(timer);clearInterval(clockT);
  app.innerHTML=`<div class="loginwrap"><div class="card login"><h2>دخول لوحة التحكم</h2>
  <input id="em" type="email" placeholder="البريد الإلكتروني" autocomplete="username">
  <input id="pw" type="password" placeholder="كلمة السر" autocomplete="current-password">
  ${err?`<p class="err">${err}</p>`:""}
  <button class="btn" data-a="login">دخول</button>
  <p class="note">حسابات التجربة: admin@manassat.local / admin123 ، editor@manassat.local / editor123</p>
  <a class="note" href="#">← رجوع للشاشة</a></div></div>`;
}

/* ---- نظرة عامة ---- */
function overviewHTML(s){
  const pend=s.items.filter(i=>i.status==="pending");
  const sched=s.items.filter(i=>i.status==="scheduled");
  const liveToday=s.items.filter(i=>live(i)&&i.type!=="ticker");
  const g=guestOn(s);
  const loop=liveToday.reduce((a,i)=>a+(Number(i.dur)||ITEM_DUR),0);
  const st=(l,v,sub)=>`<div class="stat"><small>${l}</small><b>${v}</b><span>${sub}</span></div>`;
  return `<div class="stats">
    ${st("إجمالي المحتوى",s.items.length,`${s.items.filter(i=>i.status==="draft").length} مسودة · ${s.items.filter(i=>i.status==="published").length} منشور`)}
    ${st("بانتظار الاعتماد",pend.length,pend.length?"تحتاج قرارك":"لا شيء معلّق")}
    ${st("مجدول",sched.length,sched.length?"بانتظار يوم النشر":"لا شيء مجدول")}
    ${st("يُعرض اليوم",liveToday.length,`دورة كاملة ${fmt(loop)} ثانية`)}
    ${st("وضع الضيوف",g?"مفعّل":"متوقف",g?"حتى "+when(s.guestUntil):"الأرقام ظاهرة")}
  </div>
  <div class="grid2">
    <section class="card"><h2>بانتظار الاعتماد <span class="cnt">${pend.length}</span></h2>
      ${pend.length?pend.map(i=>`<div class="row">
        <span class="tag">${TYPES[i.type]||i.type}</span>
        <span class="grow"><b>${esc(titleOf(i))}</b><span class="sub">${i.day?dayLabel(i.day):"بدون يوم"} · ${i.dur||ITEM_DUR} ث</span></span>
        ${can("approve")?`<button class="btn sm" data-a="flow" data-i="${i.id}" data-d="scheduled">اعتماد وجدولة</button><button class="btn sm ghost" data-a="flow" data-i="${i.id}" data-d="draft">إرجاع</button>`:""}
      </div>`).join(""):`<p class="note">لا يوجد محتوى بانتظار الاعتماد.</p>`}
    </section>
    <section class="card"><h2>دوران اليوم</h2>
      ${liveToday.length?`<div class="loop">${liveToday.map(i=>`<div class="lrow"><span class="dot"></span><span class="grow">${esc(titleOf(i))}</span><span class="dur">${i.dur||ITEM_DUR} ث</span></div>`).join("")}</div><p class="note">تظهر بالترتيب وتعود من البداية بعد ${fmt(loop)} ثانية.</p>`:`<p class="note">لا يوجد محتوى منشور اليوم.</p>`}
    </section>
  </div>
  <section class="card"><h2>معاينة مباشرة للشاشة</h2><div class="prev"><iframe src="${location.pathname}" title="معاينة الشاشة" tabindex="-1"></iframe></div></section>`;
}

/* ---- المحتوى ---- */
function filterItems(s){
  const k=q.trim().toLowerCase();
  return s.items.filter(i=>(!fType||i.type===fType)&&(!fStatus||i.status===fStatus)&&(!k||i.text.toLowerCase().includes(k)));
}
function actionsFor(i,s){
  const A=can("approve"),E=can("edit"),o=[];
  if(E&&(i.status==="draft"||i.status==="pending"))o.push(`<button class="btn sm ghost" data-a="edit" data-i="${i.id}">تعديل</button>`);
  if(E&&i.status==="draft")o.push(`<button class="btn sm" data-a="flow" data-i="${i.id}" data-d="pending">إرسال للاعتماد</button>`);
  if(A&&i.status==="pending"){o.push(`<button class="btn sm" data-a="flow" data-i="${i.id}" data-d="scheduled">اعتماد وجدولة</button>`);o.push(`<button class="btn sm ghost" data-a="flow" data-i="${i.id}" data-d="draft">إرجاع</button>`)}
  if(A&&i.status==="scheduled")o.push(`<button class="btn sm" data-a="flow" data-i="${i.id}" data-d="published">نشر الآن</button>`);
  if(A&&i.status==="published"){o.push(`<button class="btn sm ghost" data-a="flow" data-i="${i.id}" data-d="scheduled">إلغاء النشر</button>`);o.push(`<button class="btn sm ghost" data-a="pin" data-i="${i.id}">${s.pinned===i.id?"إلغاء التثبيت":"تثبيت"}</button>`)}
  if(A)o.push(`<button class="btn sm ghost" data-a="dup" data-i="${i.id}">نسخ</button>`);
  if(A||(E&&i.status==="draft"))o.push(`<button class="btn sm bad" data-a="del" data-i="${i.id}">حذف</button>`);
  return o.join("");
}
function rowsHTML(s){
  const list=filterItems(s||load());
  if(!list.length)return `<tr><td colspan="6"><p class="note">لا يوجد محتوى مطابق.</p></td></tr>`;
  return list.map(i=>{
    const b=parts(i.text)[1];
    return `<tr>
      <td><div class="tname">${esc(titleOf(i))}</div>${b?`<div class="td">${esc(b)}</div>`:""}</td>
      <td><span class="tag">${TYPES[i.type]||i.type}</span></td>
      <td class="dur">${i.dur||ITEM_DUR} ث</td>
      <td class="td">${i.day?dayLabel(i.day):"—"}</td>
      <td><span class="st ${ST[i.status].c}">${ST[i.status].n}</span></td>
      <td><div class="acts">${actionsFor(i,s)}</div></td>
    </tr>`;
  }).join("");
}
function contentHTML(s){
  return `<section class="card">
    <div class="toolbar">
      <input id="q" type="text" placeholder="بحث في المحتوى" value="${esc(q)}" data-f="q">
      <select data-f="ft"><option value="">كل الأنواع</option>${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${fType===k?"selected":""}>${v}</option>`).join("")}</select>
      <select data-f="fs"><option value="">كل الحالات</option>${Object.entries(ST).map(([k,v])=>`<option value="${k}" ${fStatus===k?"selected":""}>${v.n}</option>`).join("")}</select>
      ${can("edit")?`<button class="btn" data-a="new">+ عنصر جديد</button>`:""}
    </div>
    <table class="tbl"><thead><tr><th>العنصر</th><th>النوع</th><th>المدة</th><th>اليوم</th><th>الحالة</th><th></th></tr></thead>
    <tbody id="rows">${rowsHTML(s)}</tbody></table>
    <p class="note" style="margin-top:10px">مدة العنصر = كم يبقى ظاهرًا داخل بطاقته قبل أن يتبدل مع عنصر آخر من نفس النوع.</p>
  </section>`;
}

/* ---- جدول الأسبوع ---- */
function scheduleHTML(s){
  const start=weekStart(weekOff);
  const days=[...Array(7)].map((_,k)=>{const d=new Date(start);d.setDate(start.getDate()+k);return d});
  const keys=days.map(d=>todayStr(d));
  const wk=s.items.filter(i=>i.day&&keys.includes(i.day)).length;
  const A=can("approve"),E=can("edit"),now=todayStr();
  return `<section class="card">
    <div class="wkbar">
      <div><h2 style="margin:0">${days[0].getDate()} – ${days[6].getDate()} ${days[6].toLocaleDateString("ar-EG-u-nu-latn",{month:"long",year:"numeric"})}</h2>
        <p class="note">${wk} عنصر هذا الأسبوع · مسودة ← بانتظار الموافقة ← مجدول ← منشور</p></div>
      <div class="acts">
        <button class="btn sm ghost" data-a="week" data-i="-1">الأسبوع السابق</button>
        <button class="btn sm ghost" data-a="week" data-i="0">هذا الأسبوع</button>
        <button class="btn sm ghost" data-a="week" data-i="1">الأسبوع القادم</button>
      </div>
    </div>
    <div class="week">${days.map(d=>{
      const key=todayStr(d),work=d.getDay()<=4,items=s.items.filter(i=>i.day===key);
      return `<div class="day ${work?"on":"off"}">
        <div class="dhead"><b>${DAYN[d.getDay()]}${key===now?`<i class="now">اليوم</i>`:""}</b><span>${d.getDate()} ${d.toLocaleDateString("ar-EG-u-nu-latn",{month:"short"})}</span></div>
        ${items.length?items.map(i=>`<div class="sitem" data-a="edit" data-i="${i.id}">
          <div class="sitem-top"><span class="tag">${TYPES[i.type]||i.type}</span><span class="st ${ST[i.status].c}">${ST[i.status].n}</span></div>
          <div class="sitem-t">${esc(titleOf(i))}</div>
          <div class="sitem-f"><span class="dur">${i.dur||ITEM_DUR} ث</span>
            ${i.status==="pending"&&A?`<button class="btn sm" data-a="flow" data-i="${i.id}" data-d="scheduled">اعتماد</button>`:""}
            ${i.status==="scheduled"&&A?`<button class="btn sm" data-a="flow" data-i="${i.id}" data-d="published">نشر</button>`:""}
            ${i.status==="published"?`<span class="live-dot" title="ظاهر على الشاشة"></span>`:""}
          </div></div>`).join(""):`<p class="empty">لا شيء</p>`}
        ${E?`<button class="btn sm ghost addday" data-a="newday" data-i="${key}">+ إضافة</button>`:""}
      </div>`}).join("")}
    </div>
    <div class="legend">${Object.entries(ST).map(([k,v])=>`<span class="st ${v.c}">${v.n}</span>`).join("")}<span class="note">اضغط أي عنصر لتعديله.</span></div>
  </section>`;
}

/* ---- الشاشات ---- */
function screensHTML(s){
  return `<section class="card"><h2>الشاشات ومدة كل واحدة</h2>
    <p class="note" style="margin-bottom:8px">تتبدل الشاشات بالترتيب، وكل واحدة تظهر لمدة ثوانيها ثم تنتقل للتالية.</p>
    ${s.sections.map(x=>`<div class="row">
      <label class="grow"><input type="checkbox" data-f="on" data-i="${x.id}" ${x.on?"checked":""}> ${esc(x.name)}</label>
      <label class="fld-in">مدة <input type="number" min="5" max="300" value="${x.sec}" data-f="sec" data-i="${x.id}"> ث</label>
      <button class="btn sm ${s.pinScene===x.id?"":"ghost"}" data-a="pinS" data-i="${x.id}">${s.pinScene===x.id?"إلغاء التثبيت":"تثبيت اليوم"}</button>
    </div>`).join("")}
  </section>`;
}

/* ---- المبيعات ---- */
function salesHTML(s){
  return `<section class="card"><h2>أرقام المبيعات (إدخال يدوي)</h2>
    ${s.sales.map((x,i)=>`<div class="row"><span class="grow">${esc(x.n)}</span>
      <label class="fld-in">اليوم <input type="number" min="0" value="${x.d}" data-f="sd" data-i="${i}"></label>
      <label class="fld-in">الشهر <input type="number" min="0" value="${x.m}" data-f="sm" data-i="${i}"></label></div>`).join("")}
    <div class="row"><label class="grow">موعد المزاد القادم <input type="datetime-local" value="${esc(s.auction)}" data-f="auction"></label></div>
    <p class="note">الأرقام تظهر على الشاشة كما تُدخل هنا، وتُخفى كلها عند تفعيل وضع الضيوف.</p>
  </section>`;
}

/* ---- وضع الضيوف ---- */
function guestHTML(s){
  const g=guestOn(s);
  return `<section class="card"><h2>وضع الضيوف</h2>
    <div class="guestbox ${g?"on":""}">
      <div><b>${g?"مفعّل الآن":"متوقف"}</b>
        <p class="note">${g?"حتى "+when(s.guestUntil)+" — الشاشة تعرض ترحيبًا بدل أرقام المبيعات.":"الشاشة تعرض إجمالي اليوم والشهر وأرقام كل قسم."}</p></div>
      <button class="btn ${g?"bad":""}" data-a="guest" data-i="${g?"0":"1"}">${g?"إيقاف الآن":"تفعيل بضغطة"}</button>
    </div>
    <div class="row"><span class="grow">مدة جاهزة</span>
      <button class="btn sm ghost" data-a="guest" data-i="1">ساعة</button>
      <button class="btn sm ghost" data-a="guest" data-i="3">3 ساعات</button>
      <button class="btn sm ghost" data-a="guest" data-i="eod">حتى نهاية اليوم</button>
    </div>
    <p class="note">اللي يختفي: إجمالي اليوم، إجمالي الشهر، وأرقام الأقسام الستة. الأخبار والمشاريع والمزاد تفضل ظاهرة.</p>
  </section>`;
}

/* ---- المستخدمون والصلاحيات ---- */
function usersHTML(s){
  const editable=["editor","viewer"];
  return `<section class="card"><h2>المستخدمون</h2>
    <table class="tbl"><thead><tr><th>الاسم</th><th>البريد</th><th>الدور</th><th>الحالة</th><th></th></tr></thead><tbody>
    ${s.users.map((u,k)=>`<tr>
      <td class="tname">${esc(u.name)}${u.email===user.email?` <span class="me-tag">أنت</span>`:""}</td>
      <td class="td">${esc(u.email)}</td>
      <td>${u.email===user.email?`<span class="tag">${ROLES[u.role].n}</span>`:`<select data-f="urole" data-i="${k}">${Object.entries(ROLES).map(([rk,rv])=>`<option value="${rk}" ${u.role===rk?"selected":""}>${rv.n}</option>`).join("")}</select>`}</td>
      <td>${u.active?`<span class="st published">نشط</span>`:`<span class="st draft">موقوف</span>`}</td>
      <td><div class="acts">${u.email===user.email?"":`<button class="btn sm ghost" data-a="uact" data-i="${k}">${u.active?"إيقاف":"تفعيل"}</button><button class="btn sm bad" data-a="udel" data-i="${k}">حذف</button>`}</div></td>
    </tr>`).join("")}
    </tbody></table>
    <div class="adduser">
      <h3>إضافة مستخدم</h3>
      <div class="uform">
        <input id="un" type="text" placeholder="الاسم">
        <input id="ue" type="email" placeholder="البريد الإلكتروني">
        <input id="up" type="text" placeholder="كلمة السر">
        <select id="ur">${Object.entries(ROLES).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join("")}</select>
        <button class="btn" data-a="uadd">إضافة</button>
      </div>
    </div>
  </section>
  <section class="card"><h2>صلاحيات الأدوار</h2>
    <p class="note" style="margin-bottom:8px">الأدمن كل الصلاحيات دائمًا. عدّل المحرر والمشاهد.</p>
    <div class="perm">
      <div class="perm-h">الصلاحية</div>${editable.map(r=>`<div class="perm-h">${ROLES[r].n}</div>`).join("")}
      ${PERMS.map(([k,n])=>`<div class="perm-c">${n}</div>`+editable.map(r=>`<div class="perm-c"><input type="checkbox" data-f="perm" data-r="${r}" data-p="${k}" ${s.perms[r][k]?"checked":""}></div>`).join("")).join("")}
    </div>
  </section>`;
}

/* ---- السجل ---- */
const KINDS={content:"محتوى",approve:"اعتماد",schedule:"جدولة",publish:"نشر",guest:"ضيوف",sales:"مبيعات",screens:"شاشات",users:"مستخدمون",auto:"تلقائي",edit:"عام"};
function logHTML(s){
  const L=s.log;
  return `<section class="card"><h2>آخر التعديلات <span class="cnt">${L.length}</span></h2>
    ${L.length?L.map(l=>`<div class="logrow">
      <span class="lkind k-${l.k||"edit"}">${KINDS[l.k]||KINDS.edit}</span>
      <span class="grow">${esc(l.m)}</span>
      <span class="lwho">${esc(l.u)}</span>
      <span class="lwhen">${when(l.t)}</span>
    </div>`).join(""):`<p class="note">لا توجد تعديلات بعد.</p>`}
  </section>`;
}

/* ---- محرر العنصر ---- */
function editorHTML(s){
  const isNew=editId==="new";
  const it=isNew?{type:"news",text:"",dur:ITEM_DUR,day:newDay||todayStr(),status:"draft"}:s.items.find(x=>x.id===editId);
  if(!it)return "";
  const ro=!can("edit");
  const [t,b]=parts(it.text);
  return `<div class="modal" data-a="xclose"><div class="sheet">
    <div class="sheet-head"><h2>${isNew?"عنصر جديد":(ro?"تفاصيل العنصر":"تعديل العنصر")}</h2><button class="xbtn" data-a="xclose" aria-label="إغلاق">×</button></div>
    <div class="field"><label>النوع</label><select id="eType" ${ro?"disabled":""}>${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${it.type===k?"selected":""}>${v}</option>`).join("")}${TYPES[it.type]?"":`<option value="${esc(it.type)}" selected>${esc(it.type)}</option>`}</select></div>
    <div class="field"><label>العنوان</label><input id="eTitle" type="text" value="${esc(t)}" placeholder="موظف الأسبوع: الاسم" ${ro?"disabled":""}></div>
    <div class="field"><label>التفاصيل</label><textarea id="eBody" placeholder="القسم أو التفاصيل" ${ro?"disabled":""}>${esc(b||"")}</textarea></div>
    <div class="two">
      <div class="field"><label>مدة العرض (ثانية)</label><input id="eDur" type="number" min="5" max="300" value="${it.dur||ITEM_DUR}" ${ro?"disabled":""}></div>
      <div class="field"><label>يوم العرض</label><input id="eDay" type="date" value="${it.day||""}" ${ro?"disabled":""}></div>
    </div>
    <div class="sheet-foot">
      <span class="st ${ST[it.status].c}">${ST[it.status].n}</span>
      <div class="acts">
        ${ro?"":`<button class="btn" data-a="save">حفظ</button>`}
        ${!isNew&&can("approve")?`<button class="btn bad" data-a="del" data-i="${it.id}">حذف</button>`:""}
        <button class="btn ghost" data-a="xclose">${ro?"إغلاق":"إلغاء"}</button>
      </div>
    </div>
  </div></div>`;
}

function fit(){const f=document.querySelector(".prev");if(!f)return;const k=f.clientWidth/1920;f.firstElementChild.style.transform=`scale(${k})`;f.style.height=1080*k+"px"}
window.addEventListener("resize",fit);

function showAdmin(){
  clearTimeout(timer);clearInterval(clockT);
  if(!user)return showLogin();
  const s=autoPublish();
  const T=TABS.filter(x=>!x[2]||can(x[2]));
  if(!T.some(x=>x[0]===tab))tab=T[0][0];
  const g=guestOn(s);
  let h=`<div class="dash">
  <aside class="side">
    <div class="brand">${LOGOHTML}</div>
    <div class="side-sub">لوحة التحكم</div>
    <nav>${T.map(x=>`<button class="nav ${tab===x[0]?"on":""}" data-a="tab" data-i="${x[0]}">${x[1]}</button>`).join("")}</nav>
    <div class="who">
      <div class="me"><b>${esc(user.name)}</b><span>${ROLES[user.role].n}</span></div>
      <a class="btn" href="#">فتح الشاشة</a>
      <button class="btn" data-a="out">خروج</button>
    </div>
  </aside>
  <main class="main">
    <div class="mhead">
      <h1>${T.find(x=>x[0]===tab)[1]}</h1>
      <div class="mhead-actions">
        ${can("guest")?`<button class="btn ${g?"bad":"alt"}" data-a="guest" data-i="${g?"0":"1"}">${g?"إيقاف وضع الضيوف":"وضع الضيوف بضغطة"}</button>`:""}
        <a class="btn alt" href="#">فتح الشاشة</a>
      </div>
    </div>`;
  if(tab==="overview")h+=overviewHTML(s);
  if(tab==="content")h+=contentHTML(s);
  if(tab==="schedule")h+=scheduleHTML(s);
  if(tab==="screens")h+=screensHTML(s);
  if(tab==="sales")h+=salesHTML(s);
  if(tab==="guest")h+=guestHTML(s);
  if(tab==="users")h+=usersHTML(s);
  if(tab==="log")h+=logHTML(s);
  h+="</main></div>";
  if(editId)h+=editorHTML(s);
  app.innerHTML=h;fit();
}

/* ===== الأحداث ===== */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const a=b.dataset.a,i=b.dataset.i;
  if(a==="login"){
    const em=document.getElementById("em").value.trim().toLowerCase();
    const pw=document.getElementById("pw").value;
    const s=load();
    const u=s.users.find(x=>x.email.toLowerCase()===em&&x.pass===pw&&x.active);
    if(u){user={email:u.email,name:u.name,role:u.role};try{sessionStorage.setItem(ME,u.email)}catch(e){}tab="overview";return showAdmin()}
    return showLogin("البريد أو كلمة السر غير صحيحة.");
  }
  if(a==="out"){user=null;try{sessionStorage.removeItem(ME)}catch(e){}return showLogin()}
  if(!user)return;
  if(a==="tab"){tab=i;editId=null;return showAdmin()}
  if(a==="xclose"){editId=null;newDay=null;return showAdmin()}
  if(a==="new"||a==="newday"){editId="new";newDay=a==="newday"?i:null;return showAdmin()}
  if(a==="week"){weekOff+=Number(i);return showAdmin()}
  const s=load();
  if(a==="pinS"){s.pinScene=s.pinScene===i?null:i;save(s,s.pinScene?"تثبيت شاشة: "+s.sections.find(x=>x.id===i).name:"إلغاء تثبيت الشاشة","screens");return showAdmin()}
  if(a==="pin"){s.pinned=s.pinned===i?null:i;save(s,s.pinned?"تثبيت محتوى":"إلغاء تثبيت المحتوى","content");return showAdmin()}
  if(a==="guest"){
    const n=new Date();
    s.guestUntil=i==="0"?0:i==="eod"?new Date(n.getFullYear(),n.getMonth(),n.getDate(),23,59,59).getTime():Date.now()+Number(i)*36e5;
    save(s,i==="0"?"إيقاف وضع الضيوف":"تفعيل وضع الضيوف","guest");return showAdmin();
  }
  if(a==="edit"){editId=i;newDay=null;return showAdmin()}
  if(a==="save"){
    if(!can("edit"))return;
    const type=document.getElementById("eType").value;
    const t=document.getElementById("eTitle").value.trim();
    const bd=document.getElementById("eBody").value.trim();
    const dur=Math.max(5,Math.min(300,Number(document.getElementById("eDur").value)||ITEM_DUR));
    const day=document.getElementById("eDay").value;
    if(!t){alert("اكتب عنوان العنصر أولًا.");return}
    const text=bd?t+" | "+bd:t;
    if(editId==="new"){s.items.push({id:"i"+Date.now(),type,text,status:"draft",dur,day});save(s,"عنصر جديد: "+t.slice(0,40),"content")}
    else{const it=s.items.find(x=>x.id===editId);if(it){it.type=type;it.text=text;it.dur=dur;it.day=day;save(s,"تعديل: "+t.slice(0,40),"content")}}
    editId=null;newDay=null;return showAdmin();
  }
  const it=s.items.find(x=>x.id===i);
  if(a==="flow"&&it){
    const d=b.dataset.d;
    if(d==="pending"&&can("edit")){it.status="pending";save(s,"إرسال للاعتماد: "+titleOf(it),"content")}
    else if(d==="draft"&&can("approve")){it.status="draft";save(s,"إرجاع للمحرر: "+titleOf(it),"approve")}
    else if(d==="scheduled"&&can("approve")){it.status="scheduled";if(!it.day)it.day=todayStr();it.schedAt=Date.now();save(s,"اعتماد وجدولة ("+dayLabel(it.day)+"): "+titleOf(it),"schedule")}
    else if(d==="published"&&can("approve")){it.status="published";if(!it.day)it.day=todayStr();save(s,"نشر: "+titleOf(it),"publish")}
    editId=null;return showAdmin();
  }
  if(a==="dup"&&it&&can("approve")){
    s.items.push(Object.assign({},it,{id:"i"+Date.now(),status:"draft"}));
    save(s,"نسخ: "+titleOf(it),"content");return showAdmin();
  }
  if(a==="del"&&it){
    if(!(can("approve")||(can("edit")&&it.status==="draft")))return;
    if(!confirm("حذف «"+titleOf(it)+"»؟"))return;
    s.items=s.items.filter(x=>x.id!==i);save(s,"حذف: "+titleOf(it),"content");editId=null;return showAdmin();
  }
  if(a==="uadd"){
    if(!can("users"))return;
    const n=document.getElementById("un").value.trim();
    const em=document.getElementById("ue").value.trim().toLowerCase();
    const pw=document.getElementById("up").value;
    const r=document.getElementById("ur").value;
    if(!n||!em||!pw){alert("الاسم والبريد وكلمة السر مطلوبين.");return}
    if(s.users.some(x=>x.email.toLowerCase()===em)){alert("البريد مستخدم بالفعل.");return}
    s.users.push({email:em,pass:pw,name:n,role:r,active:true});
    save(s,"إضافة مستخدم: "+n+" ("+ROLES[r].n+")","users");return showAdmin();
  }
  if(a==="uact"){
    if(!can("users"))return;
    const u=s.users[Number(i)];if(!u)return;
    u.active=!u.active;save(s,(u.active?"تفعيل":"إيقاف")+" مستخدم: "+u.name,"users");return showAdmin();
  }
  if(a==="udel"){
    if(!can("users"))return;
    const u=s.users[Number(i)];if(!u||u.email===user.email)return;
    if(!confirm("حذف المستخدم «"+u.name+"»؟"))return;
    s.users.splice(Number(i),1);save(s,"حذف مستخدم: "+u.name,"users");return showAdmin();
  }
  showAdmin();
});
document.addEventListener("change",e=>{
  const t=e.target,f=t.dataset.f;if(!f||!user)return;
  const s=load(),i=t.dataset.i;
  if(f==="ft"){fType=t.value;return showAdmin()}
  if(f==="fs"){fStatus=t.value;return showAdmin()}
  if(f==="on"||f==="sec"){
    if(!can("approve"))return;
    const x=s.sections.find(y=>y.id===i);if(!x)return;
    x[f]=f==="on"?t.checked:Math.max(5,Number(t.value)||60);
    save(s,"تعديل شاشة: "+x.name,"screens");return showAdmin();
  }
  if(f==="sd"||f==="sm"){
    if(!can("sales"))return;
    const x=s.sales[i];if(!x)return;
    x[f==="sd"?"d":"m"]=Math.max(0,Number(t.value)||0);
    save(s,"تعديل مبيعات: "+x.n,"sales");return showAdmin();
  }
  if(f==="auction"){
    if(!can("sales"))return;
    s.auction=t.value;save(s,"تعديل موعد المزاد","sales");return showAdmin();
  }
  if(f==="tk"){
    if(!can("approve"))return;
    s.tickerOn=t.checked;save(s,"الشريط المتحرك: "+(t.checked?"تشغيل":"إيقاف"),"screens");return showAdmin();
  }
  if(f==="urole"){
    if(!can("users"))return;
    const u=s.users[Number(i)];if(!u)return;
    u.role=t.value;save(s,"دور "+u.name+": "+ROLES[t.value].n,"users");return showAdmin();
  }
  if(f==="perm"){
    if(!can("users"))return;
    const r=t.dataset.r,p=t.dataset.p;
    if(r==="admin")return;
    s.perms[r][p]=t.checked?1:0;
    save(s,"صلاحية "+ROLES[r].n+": "+(PERMS.find(x=>x[0]===p)[1])+" "+(t.checked?"مفعّلة":"موقوفة"),"users");
    return showAdmin();
  }
});
document.addEventListener("input",e=>{
  if(e.target.dataset.f!=="q")return;
  q=e.target.value;
  const rows=document.getElementById("rows");
  if(rows)rows.innerHTML=rowsHTML(load());
});

/* ===== التوجيه: الشاشة على الرابط الرئيسي، واللوحة على #admin ===== */
function restore(){
  try{const em=sessionStorage.getItem(ME);if(!em)return;const u=load().users.find(x=>x.email===em&&x.active);if(u)user={email:u.email,name:u.name,role:u.role}}catch(e){}
}
function route(){autoPublish();location.hash==="#admin"?showAdmin():showScreen()}
window.addEventListener("hashchange",route);
window.addEventListener("storage",e=>{if(e.key===KEY&&location.hash!=="#admin")showScreen()});
restore();route();
