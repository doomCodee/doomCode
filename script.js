const topics = [
 {id:1,name:"Data representation",sub:["Number systems","Text, sound and images","Data storage and compression"],desc:"Binary, hexadecimal, character sets, media representation and compression."},
 {id:2,name:"Data transmission",sub:["Types and methods of data transmission","Methods of error detection","Encryption"],desc:"Packets, transmission methods, error detection and encryption."},
 {id:3,name:"Hardware",sub:["Computer architecture","Input and output devices","Data storage"],desc:"Processor components, memory, storage and peripheral devices."},
 {id:4,name:"Software",sub:["Types of software","Types of programming language"],desc:"System and application software, translators and programming languages."},
 {id:5,name:"The internet and its uses",sub:["The internet and the World Wide Web","Digital currency"],desc:"Internet services, web technologies and digital currency."},
 {id:6,name:"Automated and emerging technologies",sub:["Automated systems","Robotics","Artificial intelligence"],desc:"Sensors, control systems, robots and artificial intelligence."},
 {id:7,name:"Algorithm design and problem-solving",sub:["Computational thinking","Decomposition and abstraction","Structure diagrams, flowcharts and pseudocode","Searching and sorting","Validation and verification","Test data and trace tables"],desc:"Plan, represent, test and improve algorithmic solutions."},
 {id:8,name:"Programming",sub:["Programming concepts","Arrays","File handling"],desc:"Core programming constructs, data structures and file operations."},
 {id:9,name:"Databases",sub:["Database concepts","Data types and primary keys","Structured Query Language (SQL)"],desc:"Single-table databases, fields, records, keys and SQL."},
 {id:10,name:"Boolean logic",sub:["Logic gates and symbols","Logic expressions","Truth tables and logic circuits"],desc:"Logic gates, truth tables, expressions and circuits."}
];

const alevelTopicsByPaper = {
  "1": [
    {
      "id": 1,
      "name": "Information representation",
      "slug": "information-representation"
    },
    {
      "id": 2,
      "name": "Communication and networks",
      "slug": "networks"
    },
    {
      "id": 3,
      "name": "Hardware and logic gates",
      "slug": "hardware"
    },
    {
      "id": 4,
      "name": "Processor fundamentals and assembly language",
      "slug": "processor-fundamentals"
    },
    {
      "id": 5,
      "name": "System software",
      "slug": "system-software"
    },
    {
      "id": 6,
      "name": "Security, privacy and data integrity",
      "slug": "security-integrity"
    },
    {
      "id": 7,
      "name": "Ethics and ownership",
      "slug": "ethics-ownership"
    },
    {
      "id": 8,
      "name": "Databases and SQL",
      "slug": "databases"
    }
  ],
  "2": [
    {
      "id": 9,
      "name": "Algorithm design and problem-solving",
      "slug": "algorithm-design"
    },
    {
      "id": 10,
      "name": "Data types, records, arrays and ADTs",
      "slug": "data-types-structures"
    },
    {
      "id": 11,
      "name": "Programming",
      "slug": "programming"
    },
    {
      "id": 12,
      "name": "Software development and testing",
      "slug": "software-development"
    }
  ],
  "3": [
    {
      "id": 13,
      "name": "Data representation: user-defined types, files and floating point",
      "slug": "data-representation-a2"
    },
    {
      "id": 14,
      "name": "Communication and internet technologies",
      "slug": "protocols-switching"
    },
    {
      "id": 15,
      "name": "Hardware, Boolean algebra and virtual machines",
      "slug": "hardware-virtual-machines"
    },
    {
      "id": 16,
      "name": "Operating systems and translation software",
      "slug": "os-translation"
    },
    {
      "id": 17,
      "name": "Security and encryption",
      "slug": "security-encryption"
    },
    {
      "id": 18,
      "name": "Artificial intelligence",
      "slug": "artificial-intelligence"
    },
    {
      "id": 19,
      "name": "Computational thinking: searching, sorting, ADTs and recursion",
      "slug": "computational-thinking"
    },
    {
      "id": 20,
      "name": "Further programming: paradigms, OOP, files and exceptions",
      "slug": "further-programming"
    }
  ]
};

const allQuestions = (window.topicalQuestions || []).filter(q => q && q.type === "written" && !q.isMCQ);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const storeKey = "doomcode-prototype-v1";
let state = loadState();
let currentDrill = null;
let currentIndex = 0;
let answers = {};
let earnedMarks = {};

function loadState(){try{return JSON.parse(localStorage.getItem(storeKey))||{attempts:[],saved:[],drills:[]}}catch{return {attempts:[],saved:[],drills:[]}}}
function saveState(){localStorage.setItem(storeKey,JSON.stringify(state))}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function pageName(id){return ({home:"Home",analytics:"Analytics",skills:"Skill Practice",create:"Create Drill",drills:"My Drills",review:"Review Questions",attempt:"Your Drill"})[id]||"Home"}
function showPage(id){$$(".page").forEach(p=>p.classList.remove("active-page"));const page=$("#page-"+id);if(page)page.classList.add("active-page");$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===id));$("#mainNav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(id==="analytics")renderAnalytics();if(id==="drills")renderDrills();if(id==="review")renderReview()}
document.addEventListener("click",e=>{const nav=e.target.closest("[data-page]");if(nav){e.preventDefault();showPage(nav.dataset.page)}const bank=e.target.closest("[data-scroll-bank]");if(bank){e.preventDefault();showPage("home");setTimeout(()=>$("#question-bank").scrollIntoView({behavior:"smooth"}),50)}});
$("#mobileNavToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));

function topicCard(t){return `<button class="topic-card" data-topic-open="${t.id}"><div class="topic-card-top"><span class="topic-number">TOPIC ${String(t.id).padStart(2,"0")}</span><span class="topic-arrow">↗</span></div><h3>${t.name}</h3><p>${t.desc}</p><small>${t.sub.length} subtopics</small></button>`}
function renderTopicCards(){const html=topics.map(topicCard).join("");$("#homeTopicGrid").innerHTML=html;$("#skillTopicGrid").innerHTML=html}
renderTopicCards();
document.addEventListener("click",e=>{const t=e.target.closest("[data-topic-open]");if(t){showPage("create");selectTopic(Number(t.dataset.topicOpen))}});

const previewReveal=$("#previewRevealMarkScheme");
if(previewReveal)previewReveal.addEventListener("click",()=>{
 const panel=$("#previewMarkScheme");panel.hidden=!panel.hidden;
 previewReveal.innerHTML=panel.hidden?"Reveal mark scheme <span>＋</span>":"Hide mark scheme <span>−</span>";
});

function renderDrillTopics(){ $("#drillTopicList").innerHTML=topics.map(t=>`<label class="topic-check-card"><input type="checkbox" class="topic-select" value="${t.id}"><span><strong>${t.id}. ${t.name}</strong><small>${t.sub.join(" · ")}</small></span></label>`).join("");$$(".topic-select").forEach(x=>x.addEventListener("change",updateSummary))}
renderDrillTopics();
function selectedTopics(){return $$(".topic-select:checked").map(x=>Number(x.value))}
function selectedDifficulties(){return $$(".difficulty-row input:checked").map(x=>x.value)}
function updateSummary(){
 const qualification=$('input[name="qualification"]:checked')?.value||"olevel";
 const isAlevel=qualification==="alevel";
 ["#standardModePanel","#standardTopicsPanel","#standardDifficultyPanel","#standardDrillFields"].forEach(id=>{const el=$(id);if(el)el.hidden=isAlevel;});
 $("#alevelDrillOptions").hidden=!isAlevel;
 $("#summaryQualification").textContent=isAlevel?"AS & A Level · 9618":"O Level / IGCSE";
 $("#summaryModeRow").hidden=isAlevel;
 $("#summaryDifficultyRow").hidden=isAlevel;
 $("#toggleAllTopics").disabled=isAlevel;
 if(isAlevel){
  const paper=$("#alevelPaper").value,items=alevelTopicsByPaper[paper]||[];
  const selected=items.find(t=>t.slug===$("#alevelTopic").value)||items[0];
  $("#summaryTopics").textContent=selected?selected.name:"Choose a topic";
  $("#matchCount").textContent=selected?"Ready to load real Dynamic Papers questions for Paper "+paper+".":"Choose a paper and topic.";
  $("#startDrill").disabled=!selected;
  $("#startDrill").textContent="Load questions inside DoomCode →";
  return;
 }
 const selected=selectedTopics(),diff=selectedDifficulties();
 $("#summaryTopics").textContent=selected.length+" selected";
 $("#summaryDifficulty").textContent=diff.length+" selected";
 $("#summaryMode").textContent=$('input[name="mode"]:checked').value==="timed"?"Timed":"Practice";
 const count=Math.min(30,Math.max(1,Number($("#questionCount").value)||1));
 $("#questionCount").value=count;
 const available=allQuestions.filter(q=>selected.includes(q.topic)&&diff.includes(q.difficulty));
 $("#matchCount").textContent=selected.length?available.length+" questions currently available for this selection":"Choose at least one topic to configure your drill.";
 $("#startDrill").disabled=!selected.length||!diff.length||!available.length;
 $("#startDrill").textContent="Start drill →";
}
function populateAlevelTopics(){
 const paper=$("#alevelPaper").value,items=alevelTopicsByPaper[paper]||[];
 $("#alevelTopic").innerHTML=items.map(t=>'<option value="'+t.slug+'">'+t.id+'. '+t.name+'</option>').join("");
 updateSummary();
}
$$('input[name="mode"]').forEach(x=>x.addEventListener("change",()=>{ $$('.choice-card').forEach(c=>{const i=c.querySelector("input");if(i?.name==="mode")c.classList.toggle("selected",i.checked)});updateSummary()}));
$(".difficulty-row input").forEach(x=>x.addEventListener("change",updateSummary));
$$('input[name="qualification"]').forEach(x=>x.addEventListener("change",()=>{
 $$('.qualification-choice-row .choice-card').forEach(card=>{
  const input=card.querySelector('input[name="qualification"]');
  card.classList.toggle("selected",!!input&&input.checked);
 });
 updateSummary();
}));
$("#alevelPaper").addEventListener("change",populateAlevelTopics);
$("#alevelTopic").addEventListener("change",updateSummary);
populateAlevelTopics();
$("#questionCount").addEventListener("change",updateSummary);
$("#toggleAllTopics").addEventListener("click",()=>{const all=$$(".topic-select"),select=all.some(x=>!x.checked);all.forEach(x=>x.checked=select);$("#toggleAllTopics").textContent=select?"Deselect all":"Select all";updateSummary()});
function selectTopic(id){$$(".topic-select").forEach(x=>x.checked=Number(x.value)===id);updateSummary();$("#page-create").scrollIntoView({behavior:"smooth"})}
updateSummary();

function startDrill(savedConfig){
 const qualification=$('input[name="qualification"]:checked')?.value||"olevel";
 if(qualification==="alevel"){startAlevelQuestions();return;}
 const config=savedConfig||{topics:selectedTopics(),difficulties:selectedDifficulties(),mode:$('input[name="mode"]:checked').value,count:Number($("#questionCount").value)||10,name:$("#drillName").value.trim()||"Untitled drill"};
 const pool=allQuestions.filter(q=>config.topics.includes(q.topic)&&config.difficulties.includes(q.difficulty));
 if(!pool.length){toast("No questions match those settings yet.");return}
 const qs=[...pool].sort(()=>Math.random()-.5).slice(0,Math.min(config.count,30));
 if(qs.length<config.count)toast("Only "+qs.length+" unique questions match this selection.");
 currentDrill={...config,count:qs.length,questions:qs,started:Date.now()};
 currentIndex=0;answers={};earnedMarks={};
 $("#alevelAttemptView").hidden=true;
 $("#olevelAttemptView").hidden=false;
 $("#finishDrill").style.display="";
 $("#attemptDifficulty").style.display="";
 $("#attemptTitle").textContent=currentDrill.name;
 $("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";
 showPage("attempt");renderAttempt();
}
function startAlevelQuestions(){
 const paper=$("#alevelPaper").value;
 const topic=(alevelTopicsByPaper[paper]||[]).find(t=>t.slug===$("#alevelTopic").value);
 if(!topic){toast("Choose a valid AS/A Level topic.");return;}
 const base="https://dynamicpapers.com/topical-questions/a-level-computer-science-9618/";
 const url=base+topic.slug+"/?paper="+paper;
 currentDrill=null;
 $("#attemptTitle").textContent="AS & A Level · Paper "+paper;
 $("#attemptKicker").textContent="CAMBRIDGE 9618 · "+(paper==="3"?"A2 LEVEL":"AS LEVEL");
 $("#attemptProgress").textContent=topic.id+". "+topic.name+" · Dynamic Papers questions";
 $("#attemptTopic").textContent=topic.name.toUpperCase();
 $("#attemptDifficulty").style.display="none";
 $("#finishDrill").style.display="none";
 $("#olevelAttemptView").hidden=true;
 $("#alevelAttemptView").hidden=false;
 $("#alevelQuestionFrame").src=url;
 $("#alevelSourceFallback").href=url;
 $("#alevelAttemptDescription").textContent="Paper "+paper+" · "+topic.name+" · Real 9618 topical questions and mark schemes";
 showPage("attempt");
}
$("#startDrill").addEventListener("click",()=>startDrill());
$("#exitAlevelView").addEventListener("click",()=>{
 $("#alevelQuestionFrame").removeAttribute("src");
 $("#alevelAttemptView").hidden=true;
 $("#olevelAttemptView").hidden=false;
 $("#finishDrill").style.display="";
 $("#attemptDifficulty").style.display="";
 showPage("create");
});
function saveCurrentMark(){
 const field=$("#earnedMarks");
 if(!field||!currentDrill)return true;
 const q=currentDrill.questions[currentIndex],total=Math.max(0,Number(q.marks)||0),raw=field.value.trim(),feedback=$("#markEntryFeedback");
 if(raw===""){delete earnedMarks[currentIndex];field.removeAttribute("aria-invalid");feedback.classList.remove("mark-entry-error");feedback.textContent="No mark entered for this question.";return true;}
 const value=Number(raw);
 if(!Number.isInteger(value)){field.setAttribute("aria-invalid","true");feedback.textContent="Enter a whole number of marks.";feedback.classList.add("mark-entry-error");field.focus();return false;}
 if(value<0||value>total){field.setAttribute("aria-invalid","true");feedback.textContent="Your mark must be between 0 and "+total+".";feedback.classList.add("mark-entry-error");field.focus();return false;}
 earnedMarks[currentIndex]=value;field.removeAttribute("aria-invalid");feedback.classList.remove("mark-entry-error");feedback.textContent="Saved mark: "+value+" / "+total;
 const nav=$("[data-goto=\""+currentIndex+"\"]");if(nav)nav.classList.add("marked");
 return true;
}
function formatQuestionText(value){
 return String(value||"")
  .replace(/\r\n?/g,"\n")
  // Put each Cambridge sub-question on its own clearly separated paragraph.
  .replace(/([^\n])\s+(\([a-h]\)(?:\([ivx]+\))?)(?=\s)/gi,"$1\n\n$2")
  .replace(/([^\n])\s+(\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\))(?=\s)/g,"$1\n\n$2")
  .replace(/\n(?=(?:\([a-h]\)|\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\)))/g,"\n\n")
  .replace(/\n{3,}/g,"\n\n")
  .trim();
}

function formatMarkScheme(value){
 return String(value||"Mark scheme not available for this question yet.")
  .replace(/\r\n?/g,"\n")
  // Split separate marking points so they are not buried in one paragraph.
  .replace(/;\s*/g,";\n  • ")
  // Give each part its own visual section.
  .replace(/([^\n])\s+(\([a-h]\)(?:\([ivx]+\))?)(?=\s)/gi,"$1\n\n$2")
  .replace(/([^\n])\s+(\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\))(?=\s)/g,"$1\n\n$2")
  .replace(/\n(?=(?:\([a-h]\)|\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\)))/g,"\n\n")
  .replace(/\n(?=Example(?: pseudocode)?\s*:)/gi,"\n\n")
  .replace(/\n{3,}/g,"\n\n")
  .trim();
}

function renderAttempt(){
 const q=currentDrill.questions[currentIndex],topic=topics.find(t=>t.id===q.topic);
 const alreadyRevealed=answers[currentIndex]===true,total=Math.max(0,Number(q.marks)||0);
 const hasMark=Object.prototype.hasOwnProperty.call(earnedMarks,currentIndex),savedMark=hasMark?earnedMarks[currentIndex]:"";
 $("#attemptProgress").textContent=`Question ${currentIndex+1} of ${currentDrill.questions.length}`;
 $("#attemptTopic").textContent=(topic?topic.name:"Computer Science").toUpperCase()+" · "+(q.sub||"TOPICAL QUESTION").toUpperCase();
 $("#attemptDifficulty").textContent=(q.difficulty||"PAPER").toUpperCase();
 $("#attemptQuestion").textContent=formatQuestionText(q.text);
 const sourceLinks=`<div class="source-links"><span>${escapeHtml(q.paper||q.sourceName||"Cambridge past paper")}</span>${q.sourceQuestion?`<a href="${escapeHtml(q.sourceQuestion)}" target="_blank" rel="noopener">Question paper ↗</a>`:""}${q.sourceMarkScheme?`<a href="${escapeHtml(q.sourceMarkScheme)}" target="_blank" rel="noopener">Source mark scheme ↗</a>`:""}</div>`;
 $("#attemptAnswers").innerHTML=`<div class="question-mark-area">
   <div class="question-mark-meta">${total} marks available</div>
   <section class="self-marking-panel" aria-label="Mark your answer">
    <label class="self-marking-label" for="earnedMarks">Mark your answer</label>
    <div class="self-marking-controls"><input id="earnedMarks" class="earned-marks-input" type="number" inputmode="numeric" min="0" max="${total}" step="1" value="${savedMark}" placeholder="0" aria-describedby="markEntryFeedback"><span class="earned-marks-total">/ ${total}</span><button class="btn btn-primary save-earned-mark" type="button" id="saveEarnedMark">Save mark</button></div>
    <p class="mark-entry-feedback" id="markEntryFeedback" role="status">${hasMark?`Saved mark: ${savedMark} / ${total}`:`Enter a whole number from 0 to ${total}. Leave blank to skip marking.`}</p>
   </section>
   <button class="btn btn-outline reveal-mark-scheme" type="button" id="revealMarkScheme" aria-expanded="${alreadyRevealed}">${alreadyRevealed?"Hide mark scheme":"Reveal mark scheme"} <span>${alreadyRevealed?"−":"＋"}</span></button>
   <section class="markscheme-panel readable-markscheme" id="markSchemePanel" ${alreadyRevealed?"":"hidden"} aria-label="Mark scheme"><div class="markscheme-heading">MARK SCHEME</div><pre class="markscheme-content">${escapeHtml(formatMarkScheme(q.markScheme))}</pre></section>
   ${sourceLinks}
 </div>`;
 $("#earnedMarks").addEventListener("input",()=>{$("#earnedMarks").removeAttribute("aria-invalid");$("#markEntryFeedback").classList.remove("mark-entry-error");$("#markEntryFeedback").textContent="Enter a whole number from 0 to "+total+".";});
 $("#saveEarnedMark").addEventListener("click",()=>{if(saveCurrentMark())toast(Object.prototype.hasOwnProperty.call(earnedMarks,currentIndex)?"Mark saved":"Mark cleared");});
 $("#revealMarkScheme").addEventListener("click",()=>{const panel=$("#markSchemePanel");panel.hidden=!panel.hidden;answers[currentIndex]=!panel.hidden;const isOpen=!panel.hidden;$("#revealMarkScheme").setAttribute("aria-expanded",String(isOpen));$("#revealMarkScheme").innerHTML=isOpen?"Hide mark scheme <span>−</span>":"Reveal mark scheme <span>＋</span>";const nav=$("[data-goto=\""+currentIndex+"\"]");if(nav)nav.classList.toggle("answered",isOpen);});
 $("#questionNav").innerHTML=currentDrill.questions.map((item,i)=>`<button class="${i===currentIndex?"current":""} ${answers[i]?"answered":""} ${Object.prototype.hasOwnProperty.call(earnedMarks,i)?"marked":""}" data-goto="${i}">${i+1}</button>`).join("");
 $$("[data-goto]").forEach(b=>b.addEventListener("click",()=>{if(!saveCurrentMark())return;currentIndex=Number(b.dataset.goto);renderAttempt();}));
 $("#nextQuestion").textContent=currentIndex===currentDrill.questions.length-1?"Finish drill →":"Next question →";
 const saved=state.saved.includes(q.id);$("#bookmarkQuestion").textContent=saved?"★ Saved":"☆ Save question";
}
$("#bookmarkQuestion").addEventListener("click",()=>{if(!saveCurrentMark())return;const id=currentDrill.questions[currentIndex].id;if(state.saved.includes(id))state.saved=state.saved.filter(x=>x!==id);else state.saved.push(id);saveState();renderAttempt();toast(state.saved.includes(id)?"Question saved":"Bookmark removed")});
$("#nextQuestion").addEventListener("click",()=>{if(currentIndex===currentDrill.questions.length-1){finishDrill();return;}if(!saveCurrentMark())return;currentIndex++;renderAttempt();});
$("#finishDrill").addEventListener("click",finishDrill);
function finishDrill(){
 if(!currentDrill||!saveCurrentMark())return;
 const total=currentDrill.questions.length,revealed=currentDrill.questions.filter((q,i)=>answers[i]===true).length;
 const answerRecords=currentDrill.questions.map((q,i)=>({id:q.id,revealed:answers[i]===true,awarded:Object.prototype.hasOwnProperty.call(earnedMarks,i)?earnedMarks[i]:null,maxMarks:Math.max(0,Number(q.marks)||0)}));
 const marked=answerRecords.filter(a=>a.awarded!==null),marksAwarded=marked.reduce((n,a)=>n+a.awarded,0),maxMarks=marked.reduce((n,a)=>n+a.maxMarks,0);
 const record={name:currentDrill.name,topics:currentDrill.topics,mode:currentDrill.mode,total,revealed,marked:marked.length,marksAwarded,maxMarks,date:new Date().toISOString(),answers:answerRecords};
 state.attempts.unshift(record);
 state.drills.unshift({name:currentDrill.name,topics:currentDrill.topics,difficulties:currentDrill.difficulties,mode:currentDrill.mode,count:currentDrill.count});
 saveState();currentDrill=null;earnedMarks={};
 toast(marked.length?"Drill complete: "+marksAwarded+" / "+maxMarks+" marks recorded":"Drill complete: "+revealed+" / "+total+" mark schemes revealed");showPage("analytics");
}
function renderAnalytics(){
 const attempted=state.attempts.reduce((n,a)=>n+a.total,0),revealed=state.attempts.reduce((n,a)=>n+(a.revealed||0),0);
 const marked=state.attempts.flatMap(a=>a.answers||[]).filter(a=>Number.isFinite(a.awarded)&&Number.isFinite(a.maxMarks));
 const marksAwarded=marked.reduce((n,a)=>n+a.awarded,0),maxMarks=marked.reduce((n,a)=>n+a.maxMarks,0);
 const markDisplay=marked.length?marksAwarded+" / "+maxMarks:"—";
 $("#analyticsStats").innerHTML=[["Questions reviewed",attempted],["Mark schemes revealed",revealed],["Completed drills",state.attempts.length],["Marks awarded",markDisplay]].map(x=>`<div class="analytics-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
 $("#analyticsTopics").innerHTML=topics.map(t=>{
   const qs=allQuestions.filter(q=>q.topic===t.id);let tries=0,opens=0;
   state.attempts.forEach(a=>(a.answers||[]).forEach(ans=>{if(qs.some(q=>q.id===ans.id)){tries++;if(ans.revealed)opens++;}}));
   const pct=tries?Math.round(opens/tries*100):0;
   return `<div class="analytics-topic"><span>${t.name}</span><div class="bar-track"><span style="width:${pct}%"></span></div><b>${tries?pct+"%":"—"}</b></div>`;
 }).join("");
}
function renderDrills(){if(!state.drills.length){$("#myDrillsList").innerHTML='<div class="empty-state">No drills created yet. Build your first custom drill to see it here.</div>';return}$("#myDrillsList").innerHTML=state.drills.map((d,i)=>`<div class="saved-item"><div><strong>${escapeHtml(d.name)}</strong><small>${d.topics.length} topics · ${d.mode} mode · ${d.count} questions planned</small></div><button data-restart="${i}">Use this setup</button></div>`).join("");$$("[data-restart]").forEach(b=>b.addEventListener("click",()=>{const d=state.drills[Number(b.dataset.restart)];$$(".topic-select").forEach(x=>x.checked=d.topics.includes(Number(x.value)));$$(".difficulty-row input").forEach(x=>x.checked=d.difficulties.includes(x.value));$('input[name="mode"][value="'+d.mode+'"]').checked=true;$("#questionCount").value=d.count;$("#drillName").value=d.name;$$('.choice-card').forEach(c=>{const i=c.querySelector('input[name="mode"]');if(i)c.classList.toggle("selected",i.checked)});updateSummary();showPage("create")}))}
function renderReview(){
 const qs=allQuestions.filter(q=>state.saved.includes(q.id));
 if(!qs.length){
  $("#reviewList").innerHTML='<div class="empty-state">No saved questions yet. Save a question during a drill to collect it here.</div>';
  return;
 }
 $("#reviewList").innerHTML=qs.map(q=>{
  const topic=topics.find(t=>t.id===q.topic);
  return `<article class="saved-question-card">
   <div class="saved-question-meta">${escapeHtml(q.paper||q.sourceName||"Cambridge past paper")} · ${escapeHtml(topic?topic.name:"Computer Science")} · ${q.marks??"—"} marks</div>
   <pre class="saved-question-text">${escapeHtml(formatQuestionText(q.text))}</pre>
   <button class="btn btn-outline review-reveal-button" type="button" data-review-reveal="${escapeHtml(q.id)}" aria-expanded="false">Reveal mark scheme <span>＋</span></button>
   <section class="markscheme-panel readable-markscheme review-mark-panel" data-review-panel="${escapeHtml(q.id)}" hidden>
    <div class="markscheme-heading">MARK SCHEME</div>
    <pre class="markscheme-content">${escapeHtml(formatMarkScheme(q.markScheme))}</pre>
   </section>
   <div class="saved-question-actions"><button class="small-outline" type="button" data-remove="${escapeHtml(q.id)}">Remove from saved</button>${q.sourceQuestion?`<a href="${escapeHtml(q.sourceQuestion)}" target="_blank" rel="noopener">Question paper ↗</a>`:""}</div>
  </article>`;
 }).join("");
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
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#skillSearch").addEventListener("input",()=>{const v=$("#skillSearch").value.toLowerCase();$("#skillTopicGrid").innerHTML=topics.filter(t=>(t.name+" "+t.sub.join(" ")).toLowerCase().includes(v)).map(topicCard).join("")});
