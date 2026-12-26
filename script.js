// Put your email address between the quotes to receive question reports.
const REPORT_EMAIL = "";
const topics = [
 {id:1,name:"Data representation",sub:["Number systems","Text, sound and images","Data storage and compression"],desc:"Binary, hexadecimal, character sets, media representation and compression."},
 {id:2,name:"Data transmission",sub:["Types and methods of data transmission","Methods of error detection","Encryption"],desc:"Packets, transmission methods, error detection and encryption."},
 {id:3,name:"Hardware",sub:["Computer architecture","Input and output devices","Data storage","Network hardware"],desc:"Processor components, memory, storage and peripheral devices."},
 {id:4,name:"Software",sub:["Types of software","Types of programming language"],desc:"System and application software, translators and programming languages."},
 {id:5,name:"The internet and its uses",sub:["The internet and the World Wide Web","Digital currency","Cyber security"],desc:"Internet services, web technologies and digital currency."},
 {id:6,name:"Automated and emerging technologies",sub:["Automated systems","Robotics","Artificial intelligence","Digital currency and blockchain","QR code readers"],desc:"Sensors, control systems, robots and artificial intelligence."},
 {id:7,name:"Algorithm design and problem-solving",sub:["Computational thinking","Decomposition and abstraction","Structure diagrams, flowcharts and pseudocode","Searching and sorting","Validation and verification","Test data and trace tables"],desc:"Plan, represent, test and improve algorithmic solutions."},
 {id:8,name:"Programming",sub:["Programming concepts","Arrays","File handling"],desc:"Core programming constructs, data structures and file operations."},
 {id:9,name:"Databases",sub:["Database concepts","Data types and primary keys","Structured Query Language (SQL)"],desc:"Single-table databases, fields, records, keys and SQL."},
 {id:10,name:"Boolean logic",sub:["Logic gates and symbols","Logic expressions","Truth tables and logic circuits"],desc:"Logic gates, truth tables, expressions and circuits."}
 ];

// Cambridge International AS & A Level Computer Science 9618 (2027–2029).
// Paper 1 assesses sections 1–8; Paper 3 assesses sections 13–20.
const alevelTopics = [
 {id:101,paper:1,number:1,name:"Information representation",desc:"Data representation, multimedia and compression.",sub:[{code:"1.1",name:"Data Representation"},{code:"1.2",name:"Multimedia – Graphics, Sound"},{code:"1.3",name:"Compression"}]},
 {id:102,paper:1,number:2,name:"Communication",desc:"Networks including the internet.",sub:[{code:"2.1",name:"Networks including the internet"}]},
 {id:103,paper:1,number:3,name:"Hardware",desc:"Computer components, logic gates and logic circuits.",sub:[{code:"3.1",name:"Computers and their components"},{code:"3.2",name:"Logic Gates and Logic Circuits"}]},
 {id:104,paper:1,number:4,name:"Processor Fundamentals",desc:"CPU architecture, assembly language and bit manipulation.",sub:[{code:"4.1",name:"Central Processing Unit (CPU) Architecture"},{code:"4.2",name:"Assembly Language"},{code:"4.3",name:"Bit manipulation"}]},
 {id:105,paper:1,number:5,name:"System Software",desc:"Operating systems and language translators.",sub:[{code:"5.1",name:"Operating Systems"},{code:"5.2",name:"Language Translators"}]},
 {id:106,paper:1,number:6,name:"Security, privacy and data integrity",desc:"Data security and data integrity.",sub:[{code:"6.1",name:"Data Security"},{code:"6.2",name:"Data Integrity"}]},
 {id:107,paper:1,number:7,name:"Ethics and Ownership",desc:"Ethics and ownership.",sub:[{code:"7.1",name:"Ethics and Ownership"}]},
 {id:108,paper:1,number:8,name:"Databases",desc:"Database concepts, DBMS, DDL and DML.",sub:[{code:"8.1",name:"Database Concepts"},{code:"8.2",name:"Database Management Systems (DBMS)"},{code:"8.3",name:"Data Definition Language (DDL) and Data Manipulation Language (DML)"}]},
 {id:113,paper:3,number:13,name:"Data Representation",desc:"User-defined types, file organisation and floating-point numbers.",sub:[{code:"13.1",name:"User-defined data types"},{code:"13.2",name:"File organisation and access"},{code:"13.3",name:"Floating-point numbers, representation and manipulation"}]},
 {id:114,paper:3,number:14,name:"Communication and internet technologies",desc:"Protocols, circuit switching and packet switching.",sub:[{code:"14.1",name:"Protocols"},{code:"14.2",name:"Circuit switching, packet switching"}]},
 {id:115,paper:3,number:15,name:"Hardware and Virtual Machines",desc:"Processors, parallel processing, virtual machines and logic circuits.",sub:[{code:"15.1",name:"Processors, Parallel Processing and Virtual Machines"},{code:"15.2",name:"Boolean Algebra and Logic Circuits"}]},
 {id:116,paper:3,number:16,name:"System Software",desc:"Operating systems and translation software.",sub:[{code:"16.1",name:"Purposes of an Operating System (OS)"},{code:"16.2",name:"Translation Software"}]},
 {id:117,paper:3,number:17,name:"Security",desc:"Encryption, protocols and digital certificates.",sub:[{code:"17.1",name:"Encryption, Encryption Protocols and Digital certificates"}]},
 {id:118,paper:3,number:18,name:"Artificial Intelligence (AI)",desc:"Artificial intelligence.",sub:[{code:"18.1",name:"Artificial Intelligence"}]},
 {id:119,paper:3,number:19,name:"Computational thinking and Problem-solving",desc:"Algorithms and recursion.",sub:[{code:"19.1",name:"Algorithms"},{code:"19.2",name:"Recursion"}]},
 {id:120,paper:3,number:20,name:"Further Programming",desc:"Programming paradigms, file processing and exception handling.",sub:[{code:"20.1",name:"Programming Paradigms"},{code:"20.2",name:"File Processing and Exception Handling"}]}
];
const allTopicDefinitions = [...topics,...alevelTopics.map(t=>({id:t.id,name:t.name,sub:t.sub.map(x=>x.name),desc:t.desc}))];

const allQuestions = (window.topicalQuestions || []).filter(q => q && q.type === "written" && !q.isMCQ);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const storeKey = "doomcode-prototype-v1";
let state = loadState();
let currentDrill = null;
let currentIndex = 0;
let answers = {};
let earnedMarks = {};
let clock;
let drafts={},flags={},sketches={};
const currentKey="doomcode-current";
function persistDrill(){try{if(!currentDrill){localStorage.removeItem(currentKey);return;}localStorage.setItem(currentKey,JSON.stringify({drill:{...currentDrill,questions:currentDrill.questions.map(q=>q.id)},currentIndex,answers,earnedMarks,drafts,flags,sketches}));}catch{}}
function restoreDrill(){try{const s=JSON.parse(localStorage.getItem(currentKey));if(!s)return;const qs=s.drill.questions.map(id=>allQuestions.find(q=>q.id===id)).filter(Boolean);if(!qs.length||qs.length!==s.drill.questions.length)return;currentDrill={...s.drill,questions:qs};currentIndex=s.currentIndex;answers=s.answers;earnedMarks=s.earnedMarks;drafts=s.drafts||{};flags=s.flags||{};sketches=s.sketches||{};$("#attemptTitle").textContent=currentDrill.name;$("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";renderAttempt();startClock();}catch{currentDrill=null;}}
function saveDrillCookie(){const list=state.drills.slice(0,10),pack=()=>encodeURIComponent(JSON.stringify(list));while(list.length&&pack().length>3800)list.pop();document.cookie="doomcode_drills="+pack()+"; max-age=7776000; path=/; SameSite=Lax";}
function readDrillCookie(){const m=document.cookie.match(/(?:^|; )doomcode_drills=([^;]*)/);try{const d=m&&JSON.parse(decodeURIComponent(m[1]));return Array.isArray(d)?d.filter(x=>x&&typeof x==="object"):null;}catch{return null;}}
state.drills=readDrillCookie()||state.drills;
function timeLimit(value){return Math.min(180,Math.max(1,Math.round(Number(value??$("#timeLimit").value))||10));}

function loadState(){
 const defaults={attempts:[],saved:[],drills:[]};
 try{
  const stored=JSON.parse(localStorage.getItem(storeKey)||"null");
  if(!stored||typeof stored!=="object")return defaults;
  return {
   attempts:Array.isArray(stored.attempts)?stored.attempts.filter(a=>a&&typeof a==="object") : [],
   saved:Array.isArray(stored.saved)?stored.saved.filter(id=>typeof id==="string"):[],
   drills:Array.isArray(stored.drills)?stored.drills.filter(d=>d&&typeof d==="object"):[]
  };
 }catch{return defaults;}
}
function saveState(){
 try{localStorage.setItem(storeKey,JSON.stringify(state));return true;}
 catch(error){console.warn("doomCode could not save browser data.",error);toast("Your browser could not save this change. Check its storage settings.");return false;}
}
function toast(msg){
 const el=$("#toast");if(!el)return;
 el.textContent=msg;el.classList.add("show");
 window.clearTimeout(toast.timeoutId);
 toast.timeoutId=window.setTimeout(()=>el.classList.remove("show"),2200);
}
function pageName(id){return ({home:"Home",analytics:"Analytics",skills:"Skill Practice",create:"Practise",drills:"My Drills",review:"Review Questions",attempt:"Your Drill"})[id]||"Home"}
function closeMobileNav(){
 const nav=$("#mainNav"),toggle=$("#mobileNavToggle");
 if(nav)nav.classList.remove("open");
 if(toggle){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");}
}
function showPage(id,push=true){
 if(id==="alevel")id="create"; // Backward compatibility for older bookmarks.
 if(!$("#page-"+id)||(id==="attempt"&&!currentDrill))id="home";
 const page=$("#page-"+id);if(push&&location.hash!=="#"+id)history.pushState(null,"","#"+id);
 $("#resumeDrill").hidden=!currentDrill||id==="attempt"||id==="home";
 $$(".page").forEach(p=>p.classList.remove("active-page"));
 page.classList.add("active-page");
 updateNav(id);
 closeMobileNav();
 window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 if(id==="analytics"){renderAnalytics();renderWeak();}
 if(id==="results")renderResults();
 if(id==="home")renderHome();
 if(id==="drills")renderDrills();
 if(id==="review")renderReview();
}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");
 if(nav){e.preventDefault();showPage(nav.dataset.page);}
 const bank=e.target.closest("[data-scroll-bank]");
 if(bank){e.preventDefault();showPage("home");window.setTimeout(()=>$("#question-bank")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),50);}
});
const mobileNavToggle=$("#mobileNavToggle");
if(mobileNavToggle)mobileNavToggle.addEventListener("click",()=>{
 const isOpen=$("#mainNav").classList.toggle("open");
 mobileNavToggle.setAttribute("aria-expanded",String(isOpen));
 mobileNavToggle.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMobileNav();});
document.addEventListener("click",e=>{
 if($("#mainNav")?.classList.contains("open")&&!e.target.closest("#mainNav")&&!e.target.closest("#mobileNavToggle"))closeMobileNav();
});

function topicCard(t){const questionCount=allQuestions.filter(q=>q.syllabus!=="9618"&&Number(q.topic)===t.id).length;return `<button class="topic-card" data-topic-open="${t.id}"><div class="topic-card-top"><span class="topic-number">TOPIC ${String(t.id).padStart(2,"0")}</span><span class="topic-arrow">↗</span></div><h3>${escapeHtml(t.name)}</h3><p>${escapeHtml(t.desc)}</p><small>${questionCount} written questions · ${t.sub.length} subtopics</small></button>`}
function alevelTopicCard(t){const questionCount=allQuestions.filter(q=>q.syllabus==="9618"&&Number(q.topic)===t.id).length;return `<button class="topic-card alevel-topic-card" data-alevel-topic-open="${t.id}" data-paper="${t.paper}"><div class="topic-card-top"><span class="topic-number">TOPIC ${String(t.number).padStart(2,"0")}</span><span class="topic-arrow">↗</span></div><h3>${escapeHtml(t.name)}</h3><p>${escapeHtml(t.desc)}</p><small>${questionCount} written questions · ${t.sub.length} subtopics</small></button>`}
function matchesTopicSearch(t,value){return !value||(t.name+" "+t.desc+" "+t.sub.map(x=>typeof x==="string"?x:x.code+" "+x.name).join(" ")).toLowerCase().includes(value)}
function renderSkillTopicCards(value=""){
 const query=value.trim().toLowerCase();
 const olevel=topics.filter(t=>matchesTopicSearch(t,query));
 const p1=alevelTopics.filter(t=>t.paper===1&&matchesTopicSearch(t,query));
 const p3=alevelTopics.filter(t=>t.paper===3&&matchesTopicSearch(t,query));
 $("#skillTopicGrid").innerHTML=olevel.map(topicCard).join("")||'<div class="empty-state">No O Level / IGCSE topics match that search.</div>';
 $("#skillAlevelPaper1Grid").innerHTML=p1.map(alevelTopicCard).join("")||'<div class="empty-state">No Paper 1 topics match that search.</div>';
 $("#skillAlevelPaper3Grid").innerHTML=p3.map(alevelTopicCard).join("")||'<div class="empty-state">No Paper 3 topics match that search.</div>';
}
function renderTopicCards(){const html=topics.map(topicCard).join("");$("#homeTopicGrid").innerHTML=html;renderSkillTopicCards();}
function selectAlevelTopic(id){
 const def=alevelTopics.find(t=>t.id===id);if(!def)return;
 $("#alevelPaper").value=String(def.paper);
 setPracticeLevel("alevel");
 $$("#alevelTopicList [data-a-topic-parent]").forEach(x=>x.checked=false);
 $$("#alevelTopicList [data-a-sub]").forEach(x=>x.checked=false);
 const parent=$("#alevelTopicList [data-a-topic-parent=\""+def.id+"\"]");if(parent)parent.checked=true;
 const codes=new Set(def.sub.map(x=>x.code));
 $$("#alevelTopicList [data-a-sub]").forEach(x=>{const [topicId,code]=x.dataset.aSub.split("|");if(Number(topicId)===def.id&&codes.has(code))x.checked=true;});
 $("#alevelDrillName").value=`9618 Paper ${def.paper} · ${def.name}`;
 updateALevelCount();
}
renderTopicCards();
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-alevel-topic-open]");
 if(a){showPage("create");selectAlevelTopic(Number(a.dataset.alevelTopicOpen));return;}
 const t=e.target.closest("[data-topic-open]");
 if(t){showPage("create");selectTopic(Number(t.dataset.topicOpen));}
});

const previewReveal=$("#previewRevealMarkScheme");
if(previewReveal)previewReveal.addEventListener("click",()=>{
 const panel=$("#previewMarkScheme");panel.hidden=!panel.hidden;
 previewReveal.innerHTML=panel.hidden?"Reveal mark scheme <span>＋</span>":"Hide mark scheme <span>−</span>";
});

// O Level/IGCSE topical labels are mapped onto the selectable subtopics below.
// A question can belong to more than one subtopic when its source topical label combines them.
const olevelSubtopicMatchers = {
  1: [
    /binary|denary|hexadecimal|number systems?|number representation|two.?s complement|\bBCD\b|overflow|logical shifts?|binary arithmetic|bit shifts?/i,
    /character|ASCII|Unicode|text|sound|sampling|MIDI|image|bitmap|pixel|resolution|colour depth|graphic/i,
    /data storage|storage units?|\bbytes?\b|compression|lossy|lossless|file size|backup|data loss|capacity/i
  ],
  2: [
    /transmission|packet|router|routing|USB|serial|parallel|duplex|simplex|bandwidth|broadband|streaming|ethernet|MAC address|IP address|network|wireless|wired/i,
    /error|parity|checksum|check digit|ARQ|automatic repeat request|block check/i,
    /encrypt|crypt|cipher|plaintext|ciphertext|key|symmetric|asymmetric/i
  ],
  3: [
    /CPU|processor|fetch|decode|execute|FDE|register|MAR|MDR|ALU|CU|bus|clock speed|cache|interrupt|Von Neumann|architecture|embedded systems/i,
    /input|output|printer|scanner|keyboard|mouse|touchscreen|monitor|display|speaker|microphone|barcode|QR|camera|sensor|preventing accidental data loss/i,
    /storage|memory|RAM|ROM|magnetic|solid.?state|optical|SSD|hard disk|flash|backup|virtual memory|cloud storage|accidental data loss/i,
    /network|router|switch|modem|NIC|WNIC|WAP|bridge|repeater|cable|hub|wireless|Ethernet/i
  ],
  4: [
    /system software|application software|operating system|\bOS\b|utility|firmware|driver|software|IDE|integrated development environment|shareware|interrupt signals/i,
    /programming language|high.?level|low.?level|compiler|interpreter|assembler|assembly|translator|translation|machine code|source code/i
  ],
  5: [
    /internet|world wide web|\bWWW\b|web|DNS|URL|browser|HTTP|HTTPS|HTML|TLS|SSL|IP address|IPv4|cookies|search engine|web server|proxy|cloud storage/i,
    /digital currency|cryptocurrency|blockchain|bitcoin/i,
    /cyber|security|phishing|pharming|malware|virus|firewall|DDoS|denial.of.service|brute.force|password|encryption|hacker|attack|data interception|protecting stored data/i
  ],
  6: [
    /automated|automation|sensor|microprocessor|control system|monitoring|actuator|feedback|embedded system/i,
    /robot|robotic/i,
    /artificial intelligence|\bAI\b|expert system|machine learning|neural network/i,
    /digital currency|cryptocurrency|blockchain|bitcoin/i,
    /QR code|other emerging technology/i
  ],
  7: [
    /computational thinking|problem.solving|analysis|requirements|program development life cycle|PDLC|program life cycle/i,
    /decomposition|abstraction/i,
    /structure diagram|flowchart|pseudocode|algorithm design|algorithm representations|design representation/i,
    /search|sort|bubble|linear search|binary search/i,
    /validation|verification|length check|range check|presence check|type check|format check|check digit/i,
    /test data|trace table|tracing|dry run|normal data|abnormal data|extreme|boundary data/i
  ],
  8: [
    /programming|algorithm|trace table|flowchart|pseudocode|loop|iteration|selection|procedure|function|parameter|variable|constant|data type|operator|debug|validation|test data|program design|CASE|DIV|MOD|maintainability|string handling|booking|ticket|vote|totalling|counting|candidate capacity/i,
    /array|1D|2D|parallel array|indexing|candidate capacity/i,
    /file|text file|file handling|file storage|file input|file output|OPENFILE|READFILE|WRITEFILE|CLOSEFILE/i
  ],
  9: [
    /database|table|record|field|query|QBE|query.by.example|DBMS/i,
    /data type|primary key|foreign key|field type|key/i,
    /SQL|SELECT|WHERE|ORDER BY|INSERT|UPDATE|DELETE|COUNT|SUM|AVG|MIN|MAX|GROUP BY|LIKE|FROM/i
  ],
  10: [
    /logic gate|AND gate|OR gate|NOT gate|NAND|NOR|XOR|symbol/i,
    /logic expression|Boolean expression|Boolean algebra|simplify|simplification/i,
    /truth table|logic circuit|Boolean logic|logic gate|Karnaugh/i
  ]
};
function olevelSubtopicIndexes(question){
 const rules=olevelSubtopicMatchers[Number(question.topic)]||[];
 const label=String(question.sub||"");
 const matches=[];
 rules.forEach((pattern,index)=>{if(pattern.test(label))matches.push(index);});
 // Keep any unusual source label available under the final subtopic rather than silently dropping it.
 if(!matches.length&&rules.length)matches.push(rules.length-1);
 return matches;
}
function selectedOLevelSubtopicKeys(){
 return $$("#drillTopicList [data-o-sub]:checked").map(input=>input.dataset.oSub);
}
function currentOLevelSelection(){
 const subtopics=new Set(selectedOLevelSubtopicKeys());
 const topicIds=[...new Set([...subtopics].map(key=>Number(key.split("|")[0])))];
 return {subtopics:[...subtopics],topics:topicIds};
}
function olevelFilteredQuestions(topicIds,subtopicKeys){
 const selected=new Set(subtopicKeys||[]);
 return allQuestions.filter(q=>q.syllabus!=="9618"&&topicIds.includes(Number(q.topic))&&olevelSubtopicIndexes(q).some(index=>selected.has(`${q.topic}|${index}`)));
}
function syncOLevelTopicParent(topicId){
 const children=$$(`#drillTopicList [data-o-sub^="${topicId}|"]`),parent=$(`#drillTopicList [data-o-topic-parent="${topicId}"]`);
 if(!parent)return;
 const checked=children.filter(input=>input.checked).length;
 parent.checked=checked===children.length;
 parent.indeterminate=checked>0&&checked<children.length;
}
function renderDrillTopics(){
 const box=$("#drillTopicList");
 box.innerHTML=topics.map(t=>`<section class="olevel-topic-group">
   <label class="olevel-topic-parent"><input type="checkbox" class="topic-select" data-o-topic-parent="${t.id}" value="${t.id}">
     <span><strong>${t.id}. ${escapeHtml(t.name)}</strong><small>${escapeHtml(t.desc)}</small></span></label>
   <div class="olevel-subtopic-list">${t.sub.map((sub,index)=>`<label class="olevel-subtopic"><input type="checkbox" data-o-sub="${t.id}|${index}"><span>${escapeHtml(sub)}</span></label>`).join("")}</div>
 </section>`).join("");
 box.querySelectorAll("[data-o-topic-parent]").forEach(input=>input.addEventListener("change",()=>{
   box.querySelectorAll(`[data-o-sub^="${input.dataset.oTopicParent}|"]`).forEach(child=>child.checked=input.checked);
   input.indeterminate=false;updateSummary();
 }));
 box.querySelectorAll("[data-o-sub]").forEach(input=>input.addEventListener("change",()=>{
   syncOLevelTopicParent(input.dataset.oSub.split("|")[0]);updateSummary();
 }));
 box.querySelectorAll("[data-o-topic-parent]").forEach(input=>syncOLevelTopicParent(input.dataset.oTopicParent));
}
renderDrillTopics();
function selectedTopics(){return [...new Set(selectedOLevelSubtopicKeys().map(key=>Number(key.split("|")[0])))];}
function syncSelectAllButton(){
 const all=$$("#drillTopicList [data-o-sub]"),button=$("#toggleAllTopics");
 if(button)button.textContent=all.length&&all.every(x=>x.checked)?"Deselect all":"Select all";
}
function updateSummary(){
 const selection=currentOLevelSelection(),selected=selection.topics;
 syncSelectAllButton();
 const timed=$( 'input[name="mode"]:checked').value==="timed";$("#timeSetting").hidden=!timed;$("#timeLimit").value=timeLimit();
 $("#summaryTopics").textContent=selected.length+" topics · "+selection.subtopics.length+" subtopics";
 $("#summaryMode").textContent=$( 'input[name="mode"]:checked').value==="timed"?"Timed, "+timeLimit()+" min":"Practice";
 const count=Math.min(30,Math.max(1,Number($("#questionCount").value)||1));
 $("#questionCount").value=count;
 const available=olevelFilteredQuestions(selected,selection.subtopics);
 $("#matchCount").textContent=selection.subtopics.length?available.length+" questions currently available for these subtopics":"Choose at least one topic or subtopic to configure your drill.";
 $("#startDrill").disabled=!selection.subtopics.length||!available.length;
 $("#startDrill").textContent="Start drill →";
}
$$( 'input[name="mode"]').forEach(x=>x.addEventListener("change",()=>{ $$( '.choice-card').forEach(c=>{const i=c.querySelector("input");if(i?.name==="mode")c.classList.toggle("selected",i.checked)});updateSummary()}));

$("#questionCount").addEventListener("change",updateSummary);
$("#timeLimit").addEventListener("change",updateSummary);
$("#toggleAllTopics").addEventListener("click",()=>{
 const all=$$("#drillTopicList [data-o-sub]"),select=all.some(x=>!x.checked);
 all.forEach(x=>x.checked=select);
 $$("#drillTopicList [data-o-topic-parent]").forEach(p=>syncOLevelTopicParent(p.dataset.oTopicParent));
 updateSummary();
});
function selectTopic(id){
 setPracticeLevel("olevel");
 $$("#drillTopicList [data-o-sub]").forEach(x=>x.checked=Number(x.dataset.oSub.split("|")[0])===id);
 $$("#drillTopicList [data-o-topic-parent]").forEach(p=>syncOLevelTopicParent(p.dataset.oTopicParent));
 updateSummary();
}
updateSummary();

function shuffleQuestions(items){
 const shuffled=[...items];
 for(let i=shuffled.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
 }
 return shuffled;
}
function renderALevelTopicChoices(){
 const paper=Number($("#alevelPaper").value),defs=alevelTopics.filter(t=>t.paper===paper),box=$("#alevelTopicList");
 box.innerHTML=defs.map(t=>`<section class="alevel-topic-group"><label class="alevel-topic-parent"><input type="checkbox" data-a-topic-parent="${t.id}" checked><span><b>${t.number}. ${escapeHtml(t.name)}</b><small>${escapeHtml(t.desc)}</small></span></label><div class="alevel-subtopic-list">${t.sub.map(sub=>`<label class="alevel-subtopic"><input type="checkbox" data-a-sub="${t.id}|${sub.code}" checked><span><b>${sub.code}</b> ${escapeHtml(sub.name)}</span></label>`).join("")}</div></section>`).join("");
 box.querySelectorAll("[data-a-topic-parent]").forEach(input=>input.addEventListener("change",()=>{box.querySelectorAll(`[data-a-sub^="${input.dataset.aTopicParent}|"]`).forEach(x=>x.checked=input.checked);updateALevelCount();}));
 box.querySelectorAll("[data-a-sub]").forEach(input=>input.addEventListener("change",()=>{const id=input.dataset.aSub.split("|")[0],children=[...box.querySelectorAll(`[data-a-sub^="${id}|"]`)],parent=box.querySelector(`[data-a-topic-parent="${id}"]`);if(parent)parent.checked=children.every(x=>x.checked);updateALevelCount();}));
 syncAlevelTopicButton();updateALevelCount();
}
function selectedAlevelSubcodes(){return $$("#alevelTopicList [data-a-sub]:checked").map(x=>x.dataset.aSub.split("|")[1]);}
function alevelFilteredQuestions(){
 const paper=Number($("#alevelPaper").value),session=$("#alevelSession").value,subs=new Set(selectedAlevelSubcodes());
 // Year and variant are intentionally not user filters: include every supplied
 // year and variant within the selected paper/session and chosen subtopics.
 return allQuestions.filter(q=>q.syllabus==="9618"&&Number(q.paperNo)===paper&&(session==="all"||q.session===session)&&subs.has(q.subCode));
}
function syncAlevelTopicButton(){const btn=$("#alevelToggleTopics");if(!btn)return;const checks=$$("#alevelTopicList [data-a-sub]");btn.textContent=checks.length&&checks.every(x=>x.checked)?"Deselect all":"Select all";}
function updateALevelCount(){
 const pool=alevelFilteredQuestions(),count=Math.min(30,Math.max(1,Number($("#alevelCount").value)||10));
 $("#alevelCount").value=count;
 $("#alevelMatchCount").textContent=`${pool.length} matching questions · ${pool.filter(q=>q.paperNo===1).length} Paper 1 / ${pool.filter(q=>q.paperNo===3).length} Paper 3 in the current bank`;
 $("#alevelStartDrill").disabled=!pool.length;
 $("#alevelStartDrill").textContent=pool.length?`Start A Level drill · ${Math.min(count,pool.length)} questions →`:"No questions match these filters";
 syncAlevelTopicButton();
}
function renderALevelFilters(){if(!$("#alevelTopicList"))return;renderALevelTopicChoices();updateALevelCount();}

function setPracticeLevel(level){
 const isAlevel=level==="alevel";
 $("#olevelBuilderPanel").hidden=isAlevel;
 $("#alevelBuilderPanel").hidden=!isAlevel;
 $$("[data-qualification]").forEach(button=>{
   const active=button.dataset.qualification===(isAlevel?"alevel":"olevel");
   button.classList.toggle("active",active);
   button.setAttribute("aria-pressed",String(active));
 });
 if(isAlevel)renderALevelFilters();
 else updateSummary();
}
$$("[data-qualification]").forEach(button=>button.addEventListener("click",()=>setPracticeLevel(button.dataset.qualification)));
setPracticeLevel("olevel");

["alevelPaper","alevelSession","alevelCount"].forEach(id=>$("#"+id)?.addEventListener("change",()=>{if(id==="alevelPaper")renderALevelTopicChoices();else updateALevelCount();}));
$("#alevelCount")?.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();updateALevelCount();}});
$("#alevelToggleTopics")?.addEventListener("click",()=>{const checks=$$("#alevelTopicList [data-a-sub]"),select=checks.some(x=>!x.checked);checks.forEach(x=>x.checked=select);$$("#alevelTopicList [data-a-topic-parent]").forEach(p=>p.checked=select);updateALevelCount();});
$("#alevelMode")?.addEventListener("change",()=>{$("#alevelMinutesField").hidden=$("#alevelMode").value!=="timed";});
$("#alevelStartDrill")?.addEventListener("click",()=>{
 const pool=alevelFilteredQuestions();if(!pool.length)return;
 const count=Math.min(30,Math.max(1,Number($("#alevelCount").value)||10));
 const paper=Number($("#alevelPaper").value),mode=$("#alevelMode").value;
 const filters=["9618",`Paper ${paper}`,$("#alevelSession").value==="all"?"All sessions":$("#alevelSession").value];
 const name=$("#alevelDrillName").value.trim()||filters.slice(0,2).join(" ")+" practice";
 startDrill({ids:pool.map(q=>q.id),topics:[...new Set(pool.map(q=>q.topic))],mode,count,name,minutes:Number($("#alevelMinutes").value)||20});
});

function startDrill(savedConfig){
 if(currentDrill&&!confirm("Start a new drill? Your unfinished one will be discarded."))return;
 const olevelSelection=currentOLevelSelection();
 const raw=savedConfig||{
  topics:olevelSelection.topics,
  subtopics:olevelSelection.subtopics,
  mode:$('input[name="mode"]:checked')?.value||"practice",
  count:Number($("#questionCount").value)||10,
  name:$("#drillName").value.trim()||"Untitled drill",
  minutes:timeLimit()
 };
 const source=raw.ids?allQuestions.filter(q=>raw.ids.includes(q.id)):allQuestions;
 const selected=Array.isArray(raw.topics)?[...new Set(raw.topics.map(Number).filter(id=>allTopicDefinitions.some(t=>t.id===id)))]:[];
 if(!selected.length){toast("Choose at least one Cambridge Computer Science topic first.");return;}
 const requested=Number(raw.count);
 const count=Math.min(30,Math.max(1,Number.isFinite(requested)?Math.floor(requested):10));
 const config={topics:selected,subtopics:Array.isArray(raw.subtopics)?[...new Set(raw.subtopics.map(String))]:[],mode:raw.mode==="timed"?"timed":"practice",count,name:String(raw.name||"Untitled drill").trim().slice(0,80)||"Untitled drill",minutes:timeLimit(raw.minutes)};
 const subtopicFilter=raw.ids?null:(config.subtopics.length?new Set(config.subtopics):null);
 const pool=source.filter(q=>selected.includes(Number(q.topic))&&(!subtopicFilter||olevelSubtopicIndexes(q).some(index=>subtopicFilter.has(`${q.topic}|${index}`))));
 if(!pool.length){toast("No questions match those settings yet.");return;}
 const seen={};state.attempts.forEach(a=>(a.answers||[]).forEach(x=>seen[x.id]=(seen[x.id]||0)+1));
 const qs=shuffleQuestions(pool).sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0)).slice(0,count);
 if(qs.length<count)toast("Only "+qs.length+" unique questions match this selection.");
 currentDrill={...config,count:qs.length,questions:qs,started:Date.now()};
 currentIndex=0;answers={};earnedMarks={};drafts={};flags={};sketches={};
 const setup={name:config.name,topics:config.topics,subtopics:config.subtopics,mode:config.mode,count:config.count,minutes:config.minutes};
 currentDrill.setupKey=JSON.stringify(setup);
 if(!raw.ids){state.drills=[setup,...state.drills.filter(d=>JSON.stringify(d)!==JSON.stringify(setup))];saveState();saveDrillCookie();}

 $("#olevelAttemptView").hidden=false;
 $("#finishDrill").style.display="";
  $("#attemptTitle").textContent=currentDrill.name;
 $("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";
 showPage("attempt");renderAttempt();startClock();
}
window.addEventListener("pagehide",()=>{if(currentDrill){saveCurrentMark();persistDrill();}});
function startClock(){
 const running=currentDrill.mode==="timed"&&!currentDrill.review;clearInterval(clock);$("#timer").hidden=!running;
 if(!running)return;
 const end=currentDrill.end||(currentDrill.end=Date.now()+currentDrill.minutes*60000);persistDrill();
 const tick=()=>{const t=Math.max(0,Math.ceil((end-Date.now())/1000));$("#timer").textContent="Time left "+Math.floor(t/60)+":"+String(t%60).padStart(2,"0");$("#timer").classList.toggle("warn",t<=60);if(t===300||t===60)toast(t/60+(t===60?" minute left":" minutes left"));if(!t){showPage("attempt");finishDrill(true);}};
 clock=setInterval(tick,500);tick();
}
$("#startDrill").addEventListener("click",()=>startDrill());
function saveCurrentMark(){
 const field=$("#earnedMarks");
 if(!field||!currentDrill)return true;
 const q=currentDrill.questions[currentIndex],total=Math.max(0,Number(q.marks)||0),raw=field.value.trim(),feedback=$("#markEntryFeedback");
 if(raw===""){delete earnedMarks[currentIndex];field.removeAttribute("aria-invalid");feedback.classList.remove("mark-entry-error");feedback.textContent="No mark entered for this question.";return true;}
 const value=Number(raw);
 if(!Number.isInteger(value)){field.setAttribute("aria-invalid","true");feedback.textContent="Enter a whole number of marks.";feedback.classList.add("mark-entry-error");field.focus();return false;}
 if(value<0||value>total){field.setAttribute("aria-invalid","true");feedback.textContent="Your mark must be between 0 and "+total+".";feedback.classList.add("mark-entry-error");field.focus();return false;}
 earnedMarks[currentIndex]=value;persistDrill();field.removeAttribute("aria-invalid");feedback.classList.remove("mark-entry-error");feedback.textContent="Saved mark: "+value+" / "+total;
 const nav=$("[data-goto=\""+currentIndex+"\"]");if(nav)nav.classList.add("marked");
 return true;
}
function normalizeExamText(value){
 value=String(value??"").replace(/\*\*([^*\n]+?)\*\*/g,"$1");
 return String(value??"")
  .replace(/\r\n?/g,"\n")
  // Match the two-character sequence backslash+n only; never match ordinary letters.
  .replace(/\\n/g,"\n")
  .replace(/[ \t]+/g," ")
  .replace(/[ \t]*\n[ \t]*/g,"\n")
  .trim();
}
function splitExamBlocks(value){
 const text=normalizeExamText(value)
  // Start a new block when a Cambridge part label follows existing text.
  .replace(/([^\n])\s+(?=(?:\d+\s*)?\([a-h]\)(?:\([ivx]+\))?\s)/gi,"$1\n")
  .replace(/([^\n])\s+(?=\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\)\s)/gi,"$1\n")
  .replace(/([^\n])\s+(?=\d+\s*(?:\([a-h]\)|\([ivx]+\)))/gi,"$1\n");
 return text.split(/\n+/).map(line=>line.trim()).filter(Boolean);
}
function emphasizeExamLine(line){
 let safe=escapeHtml(line);
 // Bold Cambridge question/part labels at the beginning of a line.
 safe=safe.replace(/^((?:(?:\d+\s*)?(?:\([a-h]\)(?:\([ivx]+\))?|\([ivx]+\))|\d+))(?=\s|[.):])/i,
  '<strong class="exam-part-label">$1</strong>');
 // Bold mark allocations wherever they occur.
 safe=safe.replace(/(\[\s*\d+\s*\])/g,'<strong class="exam-marks">$1</strong>');
 // Bold common mark-scheme headings and labels.
 safe=safe.replace(/^(Question|Answer|Marks|Guidance|Total)\s*:/i,
  '<strong class="exam-section-label">$1:</strong>');
 return safe;
}
function examTableCells(line){
 const trimmed=line.trim();
 const withoutStart=trimmed.startsWith('|')?trimmed.slice(1):trimmed;
 const inner=withoutStart.endsWith('|')?withoutStart.slice(0,-1):withoutStart;
 return inner.split('|').map(cell=>cell.trim());
}
function isExamTableRow(line){
 const trimmed=line.trim();
 return trimmed.startsWith('|')&&trimmed.endsWith('|')&&trimmed.split('|').length>=3;
}
function formatExamTable(lines){
 const rows=lines.map(examTableCells);
 const isDivider=rows.length>1&&rows[1].every(cell=>/^:?-{3,}:?$/.test(cell));
 const headers=rows[0];
 const body=isDivider?rows.slice(2):rows.slice(1);
 const headHtml=headers.map(cell=>'<th scope="col">'+(cell?escapeHtml(cell):'&nbsp;')+'</th>').join('');
 const bodyHtml=body.map(row=>'<tr>'+headers.map((_,i)=>'<td>'+(row[i]?escapeHtml(row[i]):'&nbsp;')+'</td>').join('')+'</tr>').join('');
 return '<div class="exam-table-wrap" role="region" aria-label="Question table" tabindex="0"><table class="exam-table"><thead><tr>'+headHtml+'</tr></thead><tbody>'+bodyHtml+'</tbody></table></div>';
}
function formatQuestionHtml(value){
 const blocks=splitExamBlocks(value),html=[];
 for(let i=0;i<blocks.length;i++){
  if(isExamTableRow(blocks[i])){
   const tableRows=[];
   while(i<blocks.length&&isExamTableRow(blocks[i]))tableRows.push(blocks[i++]);
   i--;
   if(tableRows.length>1){html.push(formatExamTable(tableRows));continue;}
  }
  html.push('<p class="exam-paragraph">'+emphasizeExamLine(blocks[i])+'</p>');
 }
 return html.join('');
}
function formatMarkSchemeDiagram(line){
 const match=line.match(/^\[\[(FLOW|GATES|SHAPES)\|([\s\S]+)\]\]$/);
 if(!match)return "";
 const kind=match[1],items=match[2].split("|").map(item=>item.trim()).filter(Boolean);
 if(kind==="SHAPES"){
  return '<div class="exam-diagram-wrap exam-symbol-diagram" role="group" aria-label="Flowchart symbols">'+items.map(item=>{
   const parts=item.split("~"),shape=(parts[0]||"").toLowerCase(),label=parts[1]||"";
   return '<div class="exam-symbol-item"><span class="exam-symbol-shape exam-shape-'+escapeHtml(shape)+'">'+(shape==="diamond"?'◇':shape==="parallelogram"?'▱':shape==="terminator"?'':'▭')+'</span><strong>'+escapeHtml(label)+'</strong></div>';
  }).join("")+'</div>';
 }
 const gate=kind==="GATES";
 return '<div class="exam-diagram-wrap '+(gate?'exam-gate-diagram':'exam-flow-diagram')+'" role="group" aria-label="'+(gate?'Logic gate connections':'Process diagram')+'"><div class="exam-diagram-track">'+items.map((item,index)=>{
  const parts=item.split("~");
  const main=parts[0]||"",detail=parts[1]||"",output=parts[2]||"";
  return (!gate&&index?'<span class="exam-diagram-arrow" aria-hidden="true">→</span>':'')+
   '<div class="exam-diagram-step">'+(gate?'<span class="exam-diagram-kicker">GATE '+(index+1)+'</span>':'<span class="exam-diagram-kicker">STEP '+(index+1)+'</span>')+
   '<strong>'+escapeHtml(main)+'</strong>'+
   (detail?'<span>'+escapeHtml(detail)+'</span>':'')+
   (output?'<small>Output: '+escapeHtml(output)+'</small>':'')+
   '</div>';
 }).join("")+'</div></div>';
}
function formatMarkSchemeHtml(value){
 const blocks=splitExamBlocks(value||"Mark scheme not available for this question yet.");
 const html=[];
 for(let i=0;i<blocks.length;i++){
  if(isExamTableRow(blocks[i])){
   const rows=[];
   while(i<blocks.length&&isExamTableRow(blocks[i]))rows.push(blocks[i++]);
   i--;
   if(rows.length>1){html.push(formatExamTable(rows));continue;}
  }
  const diagram=formatMarkSchemeDiagram(blocks[i]);
  if(diagram){html.push(diagram);continue;}
  blocks[i].split(/;\\s*/).filter(Boolean).forEach(line=>{
   const safe=emphasizeExamLine(line).replace(/^•\s*/,'<span class="exam-bullet">•</span> ');
   html.push('<p class="exam-paragraph">'+safe+'</p>');
  });
 }
 return html.join("");
}

function renderAttempt(){
 const q=currentDrill.questions[currentIndex],topic=allTopicDefinitions.find(t=>t.id===q.topic);
 const alreadyRevealed=answers[currentIndex]===true,total=Math.max(0,Number(q.marks)||0);
 const hasMark=Object.prototype.hasOwnProperty.call(earnedMarks,currentIndex),savedMark=hasMark?earnedMarks[currentIndex]:"";
 $("#attemptProgress").textContent=`Question ${currentIndex+1} of ${currentDrill.questions.length}`;
 $("#attemptTopic").textContent=(topic?topic.name:"Computer Science").toUpperCase()+" · "+(q.sub||"TOPICAL QUESTION").toUpperCase();
  $("#attemptQuestion").innerHTML=qHtml(q);
 $("#attemptAnswers").innerHTML=`<div class="question-mark-area">
   <div class="question-mark-meta">${total} marks available</div>
   <section class="self-marking-panel" aria-label="Mark your answer">
    <label class="self-marking-label" for="earnedMarks">Mark your answer</label>
    <div class="self-marking-controls"><input id="earnedMarks" class="earned-marks-input" type="number" inputmode="numeric" min="0" max="${total}" step="1" value="${savedMark}" placeholder="0" aria-describedby="markEntryFeedback"><span class="earned-marks-total">/ ${total}</span><button class="btn btn-primary save-earned-mark" type="button" id="saveEarnedMark">Save mark</button></div>
    <p class="mark-entry-feedback" id="markEntryFeedback" role="status">${hasMark?`Saved mark: ${savedMark} / ${total}`:`Enter a whole number from 0 to ${total}. Leave blank to skip marking.`}</p>
   </section>
   <button class="btn btn-outline reveal-mark-scheme" type="button" id="revealMarkScheme" aria-expanded="${alreadyRevealed}">${alreadyRevealed?"Hide mark scheme":"Reveal mark scheme"} <span>${alreadyRevealed?"−":"＋"}</span></button>
   <section class="markscheme-panel readable-markscheme" id="markSchemePanel" ${alreadyRevealed?"":"hidden"} aria-label="Mark scheme"><div class="markscheme-heading">MARK SCHEME</div><div class="markscheme-content exam-content">${msHtml(q)}</div></section>
 </div>`;
 $("#earnedMarks").addEventListener("input",()=>{$("#earnedMarks").removeAttribute("aria-invalid");$("#markEntryFeedback").classList.remove("mark-entry-error");$("#markEntryFeedback").textContent="Enter a whole number from 0 to "+total+".";});
 $("#saveEarnedMark").addEventListener("click",()=>{if(saveCurrentMark())toast(Object.prototype.hasOwnProperty.call(earnedMarks,currentIndex)?"Mark saved":"Mark cleared");});
 $("#revealMarkScheme").addEventListener("click",()=>{const panel=$("#markSchemePanel");panel.hidden=!panel.hidden;answers[currentIndex]=!panel.hidden;persistDrill();const isOpen=!panel.hidden;$("#revealMarkScheme").setAttribute("aria-expanded",String(isOpen));$("#revealMarkScheme").innerHTML=isOpen?"Hide mark scheme <span>−</span>":"Reveal mark scheme <span>＋</span>";const nav=$("[data-goto=\""+currentIndex+"\"]");if(nav)nav.classList.toggle("answered",isOpen);});
 $("#questionNav").innerHTML=currentDrill.questions.map((item,i)=>`<button class="${i===currentIndex?"current":""} ${answers[i]?"answered":""} ${Object.prototype.hasOwnProperty.call(earnedMarks,i)?"marked":""}" data-goto="${i}">${i+1}</button>`).join("");
 $$("[data-goto]").forEach(b=>b.addEventListener("click",()=>{if(!saveCurrentMark())return;currentIndex=Number(b.dataset.goto);renderAttempt();}));
 $("#nextQuestion").textContent=currentIndex===currentDrill.questions.length-1?"Finish drill →":"Next question →";
 enhanceAttempt(q);persistDrill();
 const saved=state.saved.includes(q.id);$("#bookmarkQuestion").textContent=saved?"★ Saved":"☆ Save question";
}
$("#bookmarkQuestion").addEventListener("click",()=>{if(!saveCurrentMark())return;const id=currentDrill.questions[currentIndex].id;if(state.saved.includes(id))state.saved=state.saved.filter(x=>x!==id);else state.saved.push(id);const persisted=saveState();renderAttempt();if(persisted)toast(state.saved.includes(id)?"Question saved":"Bookmark removed")});
$("#nextQuestion").addEventListener("click",()=>{if(currentIndex===currentDrill.questions.length-1){finishDrill();return;}if(!saveCurrentMark())return;currentIndex++;renderAttempt();});
$("#finishDrill").addEventListener("click",()=>finishDrill());
function finishDrill(timeUp){
 if(!currentDrill||(!saveCurrentMark()&&timeUp!==true))return;
 if(timeUp!==true&&showCheck())return;
 $("#finishCheck").hidden=true;clearInterval(clock);
 if(currentDrill.mode==="timed"&&!currentDrill.review){currentDrill.review=true;currentDrill.doneAt=Math.min(Date.now(),currentDrill.end);currentIndex=0;$("#timer").hidden=true;renderAttempt();toast("Time to mark your answers. Press Finish drill when done.");return;}
 const total=currentDrill.questions.length,revealed=currentDrill.questions.filter((q,i)=>answers[i]===true).length;
 const answerRecords=currentDrill.questions.map((q,i)=>({id:q.id,revealed:answers[i]===true,awarded:Object.prototype.hasOwnProperty.call(earnedMarks,i)?earnedMarks[i]:null,typed:(drafts[i]||[]).filter(v=>v&&v.trim()).join("\n"),maxMarks:Math.max(0,Number(q.marks)||0)}));
 const marked=answerRecords.filter(a=>a.awarded!==null),marksAwarded=marked.reduce((n,a)=>n+a.awarded,0),maxMarks=marked.reduce((n,a)=>n+a.maxMarks,0);
 const record={name:currentDrill.name,topics:currentDrill.topics,mode:currentDrill.mode,total,revealed,marked:marked.length,marksAwarded,maxMarks,date:new Date().toISOString(),answers:answerRecords,setupKey:currentDrill.setupKey,seconds:Math.round(((currentDrill.doneAt||Date.now())-currentDrill.started)/1000)};
 state.attempts.unshift(record);state.attempts.slice(20).forEach(a=>(a.answers||[]).forEach(x=>delete x.typed));resultIndex=0;
 const persisted=saveState();currentDrill=null;earnedMarks={};persistDrill();
 toast(persisted?(marked.length?"Drill complete: "+marksAwarded+" / "+maxMarks+" marks recorded":"Drill complete: "+revealed+" / "+total+" mark schemes revealed"):"Drill finished, but this browser could not save the result.");showPage("results");
}
function renderAnalytics(){
 const attempts=Array.isArray(state.attempts)?state.attempts:[];
 const attempted=attempts.reduce((n,a)=>n+(Number(a.total)||0),0),revealed=attempts.reduce((n,a)=>n+(Number(a.revealed)||0),0);
 const marked=attempts.flatMap(a=>Array.isArray(a.answers)?a.answers:[]).filter(a=>Number.isFinite(a.awarded)&&Number.isFinite(a.maxMarks));
 const marksAwarded=marked.reduce((n,a)=>n+a.awarded,0),maxMarks=marked.reduce((n,a)=>n+a.maxMarks,0);
 const markDisplay=marked.length?marksAwarded+" / "+maxMarks:"—";
 $("#analyticsStats").innerHTML=[["Questions reviewed",attempted],["Mark schemes revealed",revealed],["Completed drills",state.attempts.length],["Marks awarded",markDisplay]].map(x=>`<div class="analytics-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
 $("#analyticsTopics").innerHTML=allTopicDefinitions.map(t=>{
   const qs=allQuestions.filter(q=>q.topic===t.id);let got=0,max=0;
   const ids=new Set(qs.map(q=>q.id));
   attempts.forEach(a=>(Array.isArray(a.answers)?a.answers:[]).forEach(ans=>{if(ids.has(ans.id)&&Number.isFinite(ans.awarded)){got+=ans.awarded;max+=ans.maxMarks;}}));
   const pct=max?Math.round(got/max*100):0;
   return `<div class="analytics-topic"><span>${t.name}</span><div class="bar-track"><span style="width:${pct}%"></span></div><b>${max?pct+"%":"—"}</b></div>`;
 }).join("");
}
function subtopicScores(records){
 const map={};
 records.forEach(r=>{const q=allQuestions.find(x=>x.id===r.id);if(!q||!Number.isFinite(r.awarded))return;const k=q.topic+"|"+q.sub,s=map[k]||(map[k]={topic:q.topic,sub:q.sub,got:0,max:0});s.got+=r.awarded;s.max+=r.maxMarks;});
 return Object.values(map).map(s=>({...s,pct:s.max?Math.round(s.got/s.max*100):0})).sort((a,b)=>a.pct-b.pct);
}
function scoreRow(s){return `<div class="analytics-topic"><span>${escapeHtml(s.sub)}</span><div class="bar-track"><span style="width:${s.pct}%"></span></div><b>${s.pct}%</b></div>`;}
let resultIndex=0;
function renderResults(){
 const a=state.attempts[resultIndex]||state.attempts[0],box=$("#resultsBody");
 if(!a){box.innerHTML='<div class="empty-state">Finish a drill to see its results here.</div>';return;}
 const marked=a.answers.filter(r=>Number.isFinite(r.awarded)),lost=a.answers.filter(r=>Number.isFinite(r.awarded)&&r.awarded<r.maxMarks);
 const got=marked.reduce((n,r)=>n+r.awarded,0),max=marked.reduce((n,r)=>n+r.maxMarks,0);
 const time=s=>Number.isFinite(s)?Math.floor(s/60)+"m "+Math.round(s%60)+"s":"—";
 const stats=[["Score",max?got+" / "+max:"—"],["Percentage",max?Math.round(got/max*100)+"%":"—"],["Unmarked questions",a.answers.length-marked.length],["Time taken",time(a.seconds)],["Average per question",time(a.seconds/a.answers.length)]];
 const lostHtml=a.answers.map(r=>{const q=allQuestions.find(x=>x.id===r.id);if(!q)return "";return `<article class="saved-question-card"><div class="saved-question-meta">${escapeHtml(q.sub)} · ${Number.isFinite(r.awarded)?r.awarded+" / "+r.maxMarks+" marks":"Not marked"}</div><div class="saved-question-text exam-content">${qHtml(q)}</div><p class="your-answer"><b>Your answer</b><br>${escapeHtml(r.typed||"No answer saved")}</p><details><summary>Show mark scheme</summary><div class="exam-content">${msHtml(q)}</div></details><button class="small-outline" type="button" data-report="${escapeHtml(q.id)}">Report a problem</button></article>`;}).join("");
 const picker=`<select id="resultPicker" class="search-input" aria-label="Choose a past drill">${state.attempts.map((x,i)=>`<option value="${i}" ${x===a?"selected":""}>${escapeHtml(x.name)}, ${new Date(x.date).toLocaleString()}</option>`).join("")}</select>`;
 box.innerHTML=picker+`<div class="analytics-stats">${stats.map(x=>`<div class="analytics-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</div>`
  +(marked.length?`<section class="builder-panel analytics-panel"><h2>By subtopic</h2><div class="analytics-topic-list">${subtopicScores(a.answers).map(scoreRow).join("")}</div></section>`:'<div class="empty-state">No questions were marked, so there is no score to break down.</div>')
  +(lost.length?'<button class="btn btn-primary" type="button" id="retryLost">Retry questions where you lost marks</button>':"")+`<h2>Your answers</h2><div class="saved-list">${lostHtml}</div>`;
 $("#resultPicker").addEventListener("change",e=>{resultIndex=Number(e.target.value);renderResults();});
 $("#retryLost")?.addEventListener("click",()=>practise(lost.map(r=>r.id),"Retry lost marks"));
}
function practise(ids,name){
 const qs=allQuestions.filter(q=>ids.includes(q.id));
 startDrill({ids,topics:qs.map(q=>q.topic),mode:"practice",count:Math.min(30,qs.length),name});
}
function renderWeak(){
 const weak=subtopicScores(state.attempts.flatMap(a=>a.answers||[])).filter(s=>s.max>=10).slice(0,3);
 $("#weakList").innerHTML=weak.length?weak.map((s,i)=>scoreRow(s)+`<button class="small-outline" type="button" data-weak="${i}">Practise this subtopic</button>`).join(""):'<p class="muted-note">Mark at least 10 marks in a subtopic to see it here.</p>';
 $$("[data-weak]").forEach(b=>b.addEventListener("click",()=>{const s=weak[Number(b.dataset.weak)];practise(allQuestions.filter(q=>q.topic===s.topic&&q.sub===s.sub).map(q=>q.id),s.sub);}));
}
function setupKey(d){return JSON.stringify({name:d.name,topics:d.topics,subtopics:d.subtopics||[],mode:d.mode,count:d.count,minutes:d.minutes});}
function setupStats(d){
 const runs=state.attempts.filter(a=>a.setupKey?a.setupKey===setupKey(d):a.name===d.name&&a.mode===d.mode&&String(a.topics)===String(d.topics));
 if(!runs.length)return "Not finished yet";
 const pcts=runs.filter(a=>a.maxMarks).map(a=>Math.round(a.marksAwarded/a.maxMarks*100));
 const last=runs[0].maxMarks?pcts[0]+"%":"unmarked";
 return "Last score: "+last+(pcts.length?" · Best: "+Math.max(...pcts)+"%":"")+" · Finished "+runs.length+(runs.length===1?" time":" times")+" · "+new Date(runs[0].date).toLocaleDateString();
}
function saveDrills(){saveState();saveDrillCookie();renderDrills();}
function renderDrills(){
 const drills=state.drills,box=$("#myDrillsList");
 let top="";
 if(currentDrill){const left=currentDrill.end?Math.max(0,Math.ceil((currentDrill.end-Date.now())/60000)):null;top=`<div class="saved-item continue-item"><div><strong>Unfinished: ${escapeHtml(currentDrill.name)}</strong><small>Question ${currentIndex+1} of ${currentDrill.questions.length}${currentDrill.mode==="timed"&&left!==null?" · about "+left+" min left":""}</small></div><button type="button" data-page="attempt">Continue</button></div>`;}
 box.innerHTML=top+(drills.length?drills.map((d,i)=>`<div class="saved-item"><div><strong>${escapeHtml(d.name||"Untitled drill")}</strong><small>${(d.topics||[]).length} topics · ${d.mode==="timed"?"timed ("+timeLimit(d.minutes||10)+" min)":"practice"} · ${Number(d.count)||10} questions</small><small>${setupStats(d)}</small></div><div class="drill-actions"><button type="button" data-drill="start" data-i="${i}">Start now</button><button type="button" data-drill="edit" data-i="${i}">Edit</button><button type="button" data-drill="rename" data-i="${i}">Rename</button><button type="button" data-drill="delete" data-i="${i}">Delete</button></div></div>`).join(""):'<div class="empty-state">No saved drills yet. Create one and it will appear here.</div>');
 $$("[data-drill]").forEach(b=>b.addEventListener("click",()=>{
  const i=Number(b.dataset.i),d=state.drills[i],action=b.dataset.drill;if(!d)return;
  if(action==="start")return startDrill(d);
  if(action==="delete"){if(confirm('Delete "'+d.name+'"? Your past scores are kept.')){state.drills.splice(i,1);saveDrills();}return;}
  if(action==="rename"){
   const name=(prompt("New name for this drill",d.name)||"").trim().slice(0,40);if(!name)return;
   const old=setupKey(d),runs=state.attempts.filter(a=>a.setupKey===old||(!a.setupKey&&a.name===d.name&&a.mode===d.mode&&String(a.topics)===String(d.topics)));
   d.name=name;runs.forEach(a=>{a.name=name;a.setupKey=setupKey(d);});
   if(currentDrill?.setupKey===old){currentDrill.name=name;currentDrill.setupKey=setupKey(d);$("#attemptTitle").textContent=name;persistDrill();}
   return saveDrills();
  }
  setPracticeLevel("olevel");
  const savedSubtopics=Array.isArray(d.subtopics)&&d.subtopics.length?new Set(d.subtopics.map(String)):null;
  $$("#drillTopicList [data-o-sub]").forEach(x=>{
   const topicId=Number(x.dataset.oSub.split("|")[0]);
   x.checked=savedSubtopics?savedSubtopics.has(x.dataset.oSub):(d.topics||[]).includes(topicId);
  });
  $$("#drillTopicList [data-o-topic-parent]").forEach(p=>syncOLevelTopicParent(p.dataset.oTopicParent));
  const mode=d.mode==="timed"?"timed":"practice";$('input[name="mode"][value="'+mode+'"]').checked=true;
  $$(".choice-card").forEach(c=>{const input=c.querySelector('input[name="mode"]');if(input)c.classList.toggle("selected",input.checked)});
  $("#questionCount").value=Number(d.count)||10;$("#timeLimit").value=timeLimit(d.minutes||10);$("#drillName").value=d.name||"";
  updateSummary();showPage("create");
 }));
}
function renderReview(){
 const qs=allQuestions.filter(q=>state.saved.includes(q.id));
 if(!qs.length){
  $("#reviewList").innerHTML='<div class="empty-state">No saved questions yet. Save a question during a drill to collect it here.</div>';
  return;
 }
 $("#reviewList").innerHTML=`<button class="btn btn-primary" type="button" id="practiseSaved">Practise ${Math.min(30,qs.length)} saved questions</button>`+qs.map(q=>{
  const topic=allTopicDefinitions.find(t=>t.id===q.topic);
  return `<article class="saved-question-card">
   <div class="saved-question-meta">${escapeHtml(q.paper||"Cambridge past paper")} · ${escapeHtml(topic?topic.name:"Computer Science")} · ${q.marks??"—"} marks</div>
   <div class="saved-question-text exam-content">${qHtml(q)}</div>
   <button class="btn btn-outline review-reveal-button" type="button" data-review-reveal="${escapeHtml(q.id)}" aria-expanded="false">Reveal mark scheme <span>＋</span></button>
   <section class="markscheme-panel readable-markscheme review-mark-panel" data-review-panel="${escapeHtml(q.id)}" hidden>
    <div class="markscheme-heading">MARK SCHEME</div>
    <div class="markscheme-content exam-content">${msHtml(q)}</div>
   </section>
   <div class="saved-question-actions"><button class="small-outline" type="button" data-remove="${escapeHtml(q.id)}">Remove from saved</button></div>
  </article>`;
 }).join("");
 $("#practiseSaved").addEventListener("click",()=>startDrill({ids:qs.map(q=>q.id),topics:qs.map(q=>q.topic),mode:"practice",count:30,name:"Saved questions"}));
 $$("[data-review-reveal]").forEach(button=>button.addEventListener("click",()=>{
  const id=button.dataset.reviewReveal,panel=$(`[data-review-panel="${id}"]`);
  panel.hidden=!panel.hidden;
  const open=!panel.hidden;
  button.setAttribute("aria-expanded",String(open));
  button.innerHTML=open?"Hide mark scheme <span>−</span>":"Reveal mark scheme <span>＋</span>";
 }));
 $$("[data-remove]").forEach(button=>button.addEventListener("click",()=>{
  state.saved=state.saved.filter(id=>id!==button.dataset.remove);
  saveState();
  renderReview();
 }));
}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#skillSearch").addEventListener("input",()=>renderSkillTopicCards($("#skillSearch").value));
window.addEventListener("popstate",()=>showPage(location.hash.slice(1)||"home",false));
function hasAnswer(i){return !!sketches[i]||(drafts[i]||[]).some(v=>v&&v.trim());}
function enhanceAttempt(q){
 const box=$("#attemptQuestion"),locked=currentDrill.mode==="timed"&&!currentDrill.review,values=drafts[currentIndex]||(drafts[currentIndex]=[]);
 const code=/pseudocode|program code|SQL|algorithm/i.test(q.text),segments=[];let part=[];
 splitExamBlocks(q.text).forEach(line=>{part.push(line);if(/\[\s*\d+\s*\]/.test(line)){segments.push(part);part=[];}});
 if(part.length)segments.push(part);
 const answerable=segments.filter(p=>/\[\s*\d+\s*\]/.test(p.join(" ")));
 box.innerHTML="";
 const original=window.paperImages?.[q.id]||needPaper(q);
 if(original===true){box.innerHTML=qHtml(q);}
 else if(original){
  box.innerHTML=qHtml(q);
  const marks=[...q.text.matchAll(/\[\s*(\d+)\s*\]/g)].map(m=>Number(m[1]));
  (marks.length?marks:[q.marks||2]).forEach((n,i,all)=>{const area=document.createElement("textarea");area.className="answer-field";area.rows=Math.min(10,Math.max(2,n+1));area.placeholder=(all.length>1?"Answer "+(i+1)+" of "+all.length+", ":"Your answer, ")+n+(n===1?" mark":" marks");area.setAttribute("aria-label",area.placeholder);box.append(area);});
 } else segments.forEach((p,n)=>{
  const div=document.createElement("div");div.innerHTML=formatQuestionHtml(p.join("\n"));box.append(div);
  const cells=[...div.querySelectorAll("td")].filter(td=>!td.textContent.trim());
  cells.forEach(td=>{td.innerHTML='<input class="answer-field cell-input" aria-label="Table answer">';});
  if(!cells.length&&(answerable.includes(p)||(!answerable.length&&n===segments.length-1))){
   const marks=Number((p.join(" ").match(/\[\s*(\d+)\s*\]/)||[])[1])||Number(q.marks)||2;
   const area=document.createElement("textarea");area.className="answer-field"+(code?" code-answer":"");area.rows=Math.min(10,Math.max(code?5:2,marks+1));area.placeholder="Type your answer";area.setAttribute("aria-label","Your answer");area.spellcheck=!code;div.append(area);
  }
 });
 if(!original)box.firstElementChild?.insertAdjacentHTML("beforeend",diagramHtml(q.id));
 const reveal=$("#revealMarkScheme"),lock=()=>{reveal.disabled=!currentDrill.review&&!answers[currentIndex]&&!hasAnswer(currentIndex);reveal.title=reveal.disabled?"Type an answer first":"";};
 box.querySelectorAll(".answer-field").forEach((f,k)=>{f.value=values[k]||"";f.readOnly=!!currentDrill.review;
  f.addEventListener("input",()=>{values[k]=f.value;lock();persistDrill();});
  if(code)f.addEventListener("keydown",e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();f.setRangeText("    ",f.selectionStart,f.selectionEnd,"end");f.dispatchEvent(new Event("input"));}});
 });
 if(/\bdraw\b|complete the (flowchart|logic circuit|diagram)/i.test(q.text))addSketch(box,lock);
 lock();
 $("#saveEarnedMark").hidden=true;$("#earnedMarks").addEventListener("input",saveCurrentMark);
 if(locked){reveal.hidden=true;$(".self-marking-panel").hidden=true;$("#markSchemePanel").hidden=true;}
 $("#flagQuestion").textContent=flags[currentIndex]?"Flagged for later":"Come back later";
 $$("[data-goto]").forEach(b=>b.classList.toggle("flagged",!!flags[b.dataset.goto]));
 $("#finishCheck").hidden=true;
}
function diagramHtml(id){const src=window.diagrams?.[id];return src?`<figure class="diagram"><img loading="lazy" decoding="async" src="${src}" alt="Diagram for this question"><figcaption>Tap to zoom</figcaption></figure>`:"";}
document.addEventListener("click",e=>{const f=e.target.closest(".diagram");if(f)f.classList.toggle("zoom");});
function paperImg(src,alt){return `<figure class="diagram paper"><img loading="lazy" decoding="async" src="${src}" alt="${alt}"><figcaption>Tap to zoom</figcaption></figure>`;}
const paperLoads={};
function needPaper(q){
 const key=window.paperIndex?.[q.id];
 if(!key||window.paperImages?.[q.id]||paperLoads[key]==="failed")return false;
 if(!paperLoads[key]){
  paperLoads[key]="loading";
  const el=document.createElement("script");el.src="paper-images/"+key+".js";
  const redraw=()=>{const id=$(".page.active-page").id;if(id==="page-attempt"&&currentDrill){if(saveCurrentMark())renderAttempt();}else if(id==="page-results")renderResults();else if(id==="page-review")renderReview();};
  el.onload=redraw;el.onerror=()=>{paperLoads[key]="failed";redraw();};
  document.head.append(el);
 }
 return true;
}
function qHtml(q){if(needPaper(q))return '<p class="muted-note">Loading the original question…</p>';const p=window.paperImages?.[q.id];return p?paperImg(p.q,"Question from the original paper"):formatQuestionHtml(q.text)+diagramHtml(q.id);}
function msHtml(q){if(needPaper(q))return '<p class="muted-note">Loading the mark scheme…</p>';const p=window.paperImages?.[q.id];return p?paperImg(p.ms,"Official mark scheme"):formatMarkSchemeHtml(q.markScheme);}
function addSketch(box,lock){
 const wrap=document.createElement("div");wrap.className="sketch";
 wrap.innerHTML='<p>Sketch your diagram</p><canvas width="800" height="500" aria-label="Drawing area"></canvas><div><button type="button" class="small-outline">Pen</button> <button type="button" class="small-outline">Eraser</button> <button type="button" class="small-outline">Clear</button></div>';
 box.append(wrap);
 const canvas=wrap.querySelector("canvas"),ctx=canvas.getContext?.("2d"),index=currentIndex;if(!ctx)return;
 let drawing=false,erasing=false;ctx.lineCap=ctx.lineJoin="round";ctx.strokeStyle="#17251d";
 if(sketches[index]){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0);img.src=sketches[index];}
 const point=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height];};
 canvas.addEventListener("pointerdown",e=>{if(currentDrill.review)return;drawing=true;canvas.setPointerCapture(e.pointerId);ctx.globalCompositeOperation=erasing?"destination-out":"source-over";ctx.lineWidth=erasing?28:3;ctx.beginPath();ctx.moveTo(...point(e));});
 canvas.addEventListener("pointermove",e=>{if(drawing){ctx.lineTo(...point(e));ctx.stroke();}});
 const stop=()=>{if(!drawing)return;drawing=false;sketches[index]=canvas.toDataURL();lock();persistDrill();};
 canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);
 const [pen,eraser,clear]=wrap.querySelectorAll("button");
 pen.addEventListener("click",()=>erasing=false);eraser.addEventListener("click",()=>erasing=true);
 clear.addEventListener("click",()=>{if(currentDrill.review)return;ctx.clearRect(0,0,canvas.width,canvas.height);delete sketches[index];lock();persistDrill();});
}
function showCheck(){
 const timedRun=currentDrill.mode==="timed"&&!currentDrill.review;
 const rows=currentDrill.questions.map((q,i)=>{const why=[];if(!hasAnswer(i))why.push("unanswered");if(!timedRun&&!(i in earnedMarks))why.push("unmarked");if(flags[i])why.push("flagged");return why.length?`<button type="button" class="small-outline" data-jump="${i}">Question ${i+1}: ${why.join(", ")}</button>`:"";}).join("");
 if(!rows)return false;
 const box=$("#finishCheck");box.hidden=false;box.innerHTML=`<h2>Before you finish</h2><div class="check-list">${rows}</div><button type="button" class="btn btn-primary" id="finishAnyway">Finish anyway</button>`;
 $$("[data-jump]").forEach(b=>b.addEventListener("click",()=>{currentIndex=Number(b.dataset.jump);renderAttempt();}));
 $("#finishAnyway").addEventListener("click",()=>finishDrill(true));
 box.scrollIntoView?.({block:"nearest"});return true;
}
$("#flagQuestion").addEventListener("click",()=>{flags[currentIndex]=!flags[currentIndex];saveCurrentMark();renderAttempt();});
document.addEventListener("keydown",e=>{
 if(!currentDrill||!$("#page-attempt").classList.contains("active-page")||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 const go=n=>{if(n>=0&&n<currentDrill.questions.length&&saveCurrentMark()){currentIndex=n;renderAttempt();}};
 if(e.key==="ArrowRight")go(currentIndex+1);
 if(e.key==="ArrowLeft")go(currentIndex-1);
 if(e.key.toLowerCase()==="r"&&!$("#revealMarkScheme").hidden)$("#revealMarkScheme").click();
 if(e.key.toLowerCase()==="f")$("#flagQuestion").click();
});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-report],#reportQuestion");if(!b)return;
 const id=b.dataset.report||currentDrill?.questions[currentIndex].id,q=allQuestions.find(x=>x.id===id);if(!q)return;
 const text="Question: "+q.id+"\nPaper: "+q.paper+"\nProblem: ";
 if(REPORT_EMAIL)location.href="mailto:"+REPORT_EMAIL+"?subject="+encodeURIComponent("doomCode question report")+"&body="+encodeURIComponent(text);
 else prompt("Copy this and send it to your teacher or the site owner:",q.id+" | "+q.paper);
});
$("#exportData").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:"application/json"})),a=document.createElement("a");a.href=url;a.download="doomcode-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
function readBackup(text){
 const d=JSON.parse(text);if(!d||![d.attempts,d.saved,d.drills].every(Array.isArray))throw new Error("bad file");
 const num=v=>v===null||v===undefined?null:Number(v)||0;
 return {attempts:d.attempts.filter(a=>a&&Array.isArray(a.answers)).map(a=>({...a,total:num(a.total),revealed:num(a.revealed),marksAwarded:num(a.marksAwarded),maxMarks:num(a.maxMarks),answers:a.answers.filter(Boolean).map(x=>({...x,awarded:num(x.awarded),maxMarks:num(x.maxMarks)}))})),saved:d.saved.filter(x=>typeof x==="string"),drills:d.drills.filter(x=>x&&Array.isArray(x.topics))};
}
$("#importData").addEventListener("change",async e=>{
 const file=e.target.files[0];e.target.value="";if(!file)return;
 try{const data=readBackup(await file.text());if(!confirm("Replace the progress in this browser with the backup?"))return;state=data;resultIndex=0;saveState();saveDrillCookie();renderAnalytics();renderWeak();toast("Progress restored");}
 catch{toast("That file isn't a doomCode backup.");}
});
function updateNav(id){
 const groups={create:[["create","Build a drill"],["skills","Topics"]],drills:[["drills","Saved drills"],["results","Past results"]],analytics:[["analytics","Overview"],["review","Saved questions"]]};
 const tab=Object.keys(groups).find(k=>groups[k].some(x=>x[0]===id))||id;
 $$(".nav-link").forEach(b=>{const on=b.dataset.page===tab;b.classList.toggle("active",on);on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current");});
 document.body.classList.toggle("in-drill",id==="attempt");
 $$(".sub-tabs").forEach(n=>n.remove());
 if(groups[tab])$("#page-"+id).insertAdjacentHTML("afterbegin",'<nav class="sub-tabs" aria-label="Section">'+groups[tab].map(x=>`<button type="button" data-page="${x[0]}" class="${x[0]===id?"active":""}">${x[1]}</button>`).join("")+"</nav>");
 const name={home:"Home",skills:"Practise",create:"Practise",drills:"My Drills",results:"Past results",analytics:"Progress",review:"Saved questions",attempt:"Drill",revise:"Revise"}[id];
 document.title=name+" | doomCode";
}
function renderHome(){
 const box=$("#homeProgress");let html="";
 if(currentDrill)html+=`<div class="saved-item continue-item"><div><strong>Continue: ${escapeHtml(currentDrill.name)}</strong><small>Question ${currentIndex+1} of ${currentDrill.questions.length}</small></div><button type="button" data-page="attempt">Continue</button></div>`;
 const weak=subtopicScores(state.attempts.flatMap(a=>a.answers||[])).filter(x=>x.max>=10).slice(0,3);
 if(weak.length)html+=`<section class="builder-panel"><h2>Work on these next</h2><div class="analytics-topic-list">${weak.map(scoreRow).join("")}</div><p><button type="button" class="btn btn-primary" data-page="analytics">See your progress</button></p></section>`;
 box.innerHTML=html;box.hidden=!html;
}
const cards=Object.entries(window.flashcards||{}).flatMap(([t,text])=>text.split("\n").map(line=>{const [q,a]=line.split("|");return {topic:Number(t),q,a};}));
let known=[];try{known=JSON.parse(localStorage.getItem("doomcode-known"))||[];}catch{}
let deck=[],cardAt=0,flipped=false;
const cardTopics=[...topics,...alevelTopics];
const cardGroup=(label,all,key,list)=>`<optgroup label="${label}"><option value="${key}">${all}</option>`+list.map(t=>`<option value="${t.id}">${t.number||t.id}. ${t.name}</option>`).join("")+"</optgroup>";
$("#cardTopic").innerHTML='<option value="all">All cards (every level)</option>'
 +cardGroup("O Level / IGCSE · Paper 1","All Paper 1 (topics 1–6)","p1",topics.filter(t=>t.id<=6))
 +cardGroup("O Level / IGCSE · Paper 2","All Paper 2 (topics 7–10)","p2",topics.filter(t=>t.id>=7))
 +cardGroup("A Level 9618 · Paper 1","All Paper 1 (sections 1–8)","a1",alevelTopics.filter(t=>t.paper===1))
 +cardGroup("A Level 9618 · Paper 3","All Paper 3 (sections 13–20)","a3",alevelTopics.filter(t=>t.paper===3));
function saveKnown(){try{localStorage.setItem("doomcode-known",JSON.stringify(known));}catch{}}
function inTopic(c){const v=$("#cardTopic").value;return v==="all"||(v==="p1"?c.topic<=6:v==="p2"?c.topic>=7&&c.topic<100:v==="a1"?c.topic>100&&c.topic<=108:v==="a3"?c.topic>=113:c.topic===Number(v));}
function buildDeck(){const status=$("#cardStatus").value;deck=cards.filter(c=>inTopic(c)&&(status==="all"||known.includes(c.q)===(status==="known")));cardAt=0;showCard(1);}
function showCard(dir){
 const c=deck[cardAt],el=$("#flashcard");flipped=false;
 el.classList.add("no-flip");el.classList.remove("flipped");
 $("#cardFront").textContent=c?c.q:"No cards in this group. Choose another filter above.";
 $("#cardBack").textContent=c?c.a:"";
 void el.offsetWidth;el.classList.remove("no-flip");
 if(dir)el.animate?.([{opacity:0,transform:"translateX("+dir*40+"px)"},{opacity:1,transform:"none"}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:260,easing:"ease-out"});
 const all=cards.filter(inTopic),done=all.filter(x=>known.includes(x.q)).length;
 $("#cardCount").textContent=(c?`Card ${cardAt+1} of ${deck.length} · ${cardTopics.find(t=>t.id===c.topic).name} · `:"")+`${done} of ${all.length} known`;
 $("#cardBar").style.width=(all.length?done/all.length*100:0)+"%";
}
function moveCard(step){if(!deck.length)return;cardAt=(cardAt+step+deck.length)%deck.length;showCard(step);}
$("#flashcard").addEventListener("click",()=>{if(!deck.length)return;flipped=!flipped;$("#flashcard").classList.toggle("flipped",flipped);});
$("#cardTopic").addEventListener("change",buildDeck);$("#cardStatus").addEventListener("change",buildDeck);
$$("[data-card]").forEach(b=>b.addEventListener("click",()=>{
 const action=b.dataset.card,c=deck[cardAt];
 if(action==="prev")return moveCard(-1);
 if(action==="next")return moveCard(1);
 if(action==="shuffle"){deck=shuffleQuestions(deck);cardAt=0;return showCard(1);}
 if(action==="reset"){if(confirm("Mark ALL flashcards as not known?")){known=[];saveKnown();$("#cardStatus").value="all";buildDeck();toast("All cards reset");}return;}
 if(!c)return;
 const isKnown=action==="known",status=$("#cardStatus").value;
 known=known.filter(q=>q!==c.q);if(isKnown)known.push(c.q);saveKnown();
 if(status!=="all"&&isKnown!==(status==="known")){deck.splice(cardAt,1);if(cardAt>=deck.length)cardAt=0;showCard(1);}else moveCard(1);
}));
document.addEventListener("keydown",e=>{if(!$("#page-revise").classList.contains("active-page")||/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==="ArrowRight")moveCard(1);if(e.key==="ArrowLeft")moveCard(-1);});
buildDeck();
const motionOK=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches;
// ripple from the tap point
document.addEventListener("pointerdown",e=>{
 const b=e.target.closest(".btn,.header-cta,.nav-link,.sub-tabs button");if(!b||b.disabled||!motionOK())return;
 const r=b.getBoundingClientRect(),d=document.createElement("i");d.className="ripple";d.style.left=e.clientX-r.left+"px";d.style.top=e.clientY-r.top+"px";b.append(d);setTimeout(()=>d.remove(),600);
});
// drill progress bar and question slide
const drillBar=document.createElement("div");drillBar.className="bar-track drill-progress";drillBar.innerHTML="<span></span>";$("#olevelAttemptView").before(drillBar);
let lastQuestion="";
new MutationObserver(()=>{
 const text=$("#attemptProgress").textContent,m=text.match(/(\d+) of (\d+)/);if(!m)return;
 drillBar.firstChild.style.width=m[1]/m[2]*100+"%";
 if(text!==lastQuestion&&motionOK())$(".attempt-card").animate?.([{opacity:0,transform:"translateX(24px)"},{opacity:1,transform:"none"}],{duration:280,easing:"ease-out"});
 lastQuestion=text;
}).observe($("#attemptProgress"),{childList:true,characterData:true,subtree:true});
// count up whole numbers in the stat tiles
function countUp(el){
 const m=el.textContent.match(/^(\d+)(%?)$/);if(!m||!motionOK())return;
 const end=Number(m[1]),start=performance.now();
 const step=now=>{const p=Math.min(1,(now-start)/600);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+m[2];if(p<1)requestAnimationFrame(step);};
 requestAnimationFrame(step);
}
["#analyticsStats","#resultsBody"].forEach(id=>new MutationObserver(()=>$$(id+" .analytics-stat strong").forEach(countUp)).observe($(id),{childList:true}));
// sections rise into view as you scroll
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
 const seen=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in-view");seen.unobserve(x.target);}}),{threshold:.15});
 $$(".lower-strip,.site-footer .wrap,.drill-summary").forEach(el=>{el.classList.add("reveal");seen.observe(el);});
}
addEventListener("scroll",()=>$(".site-header").classList.toggle("scrolled",scrollY>8),{passive:true});
restoreDrill();
showPage(location.hash.slice(1)||"home",false);
