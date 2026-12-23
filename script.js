// Put your email address between the quotes to receive question reports.
const REPORT_EMAIL = "";
const topics = [
 {id:1,name:"Data representation",sub:["Number systems","Text, sound and images","Data storage and compression"],desc:"Binary, hexadecimal, character sets, media representation and compression."},
 {id:2,name:"Data transmission",sub:["Types and methods of data transmission","Methods of error detection","Encryption"],desc:"Packets, transmission methods, error detection and encryption."},
 {id:3,name:"Hardware",sub:["Computer architecture","Input and output devices","Data storage","Network hardware"],desc:"Processor components, memory, storage and peripheral devices."},
 {id:4,name:"Software",sub:["Types of software","Types of programming language"],desc:"System and application software, translators and programming languages."},
 {id:5,name:"The internet and its uses",sub:["The internet and the World Wide Web","Digital currency","Cyber security"],desc:"Internet services, web technologies and digital currency."},
 {id:6,name:"Automated and emerging technologies",sub:["Automated systems","Robotics","Artificial intelligence"],desc:"Sensors, control systems, robots and artificial intelligence."},
 {id:7,name:"Algorithm design and problem-solving",sub:["Computational thinking","Decomposition and abstraction","Structure diagrams, flowcharts and pseudocode","Searching and sorting","Validation and verification","Test data and trace tables"],desc:"Plan, represent, test and improve algorithmic solutions."},
 {id:8,name:"Programming",sub:["Programming concepts","Arrays","File handling"],desc:"Core programming constructs, data structures and file operations."},
 {id:9,name:"Databases",sub:["Database concepts","Data types and primary keys","Structured Query Language (SQL)"],desc:"Single-table databases, fields, records, keys and SQL."},
 {id:10,name:"Boolean logic",sub:["Logic gates and symbols","Logic expressions","Truth tables and logic circuits"],desc:"Logic gates, truth tables, expressions and circuits."}
];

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
let drafts={},flags={};
const currentKey="doomcode-current";
function persistDrill(){try{if(!currentDrill){localStorage.removeItem(currentKey);return;}localStorage.setItem(currentKey,JSON.stringify({drill:{...currentDrill,questions:currentDrill.questions.map(q=>q.id)},currentIndex,answers,earnedMarks,drafts,flags}));}catch{}}
function restoreDrill(){try{const s=JSON.parse(localStorage.getItem(currentKey));if(!s)return;const qs=s.drill.questions.map(id=>allQuestions.find(q=>q.id===id)).filter(Boolean);if(!qs.length||qs.length!==s.drill.questions.length)return;currentDrill={...s.drill,questions:qs};currentIndex=s.currentIndex;answers=s.answers;earnedMarks=s.earnedMarks;drafts=s.drafts||{};flags=s.flags||{};$("#attemptTitle").textContent=currentDrill.name;$("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";renderAttempt();startClock();}catch{currentDrill=null;}}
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
function pageName(id){return ({home:"Home",analytics:"Analytics",skills:"Skill Practice",create:"Create Drill",drills:"My Drills",review:"Review Questions",attempt:"Your Drill"})[id]||"Home"}
function closeMobileNav(){
 const nav=$("#mainNav"),toggle=$("#mobileNavToggle");
 if(nav)nav.classList.remove("open");
 if(toggle){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");}
}
function showPage(id,push=true){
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

function topicCard(t){const questionCount=allQuestions.filter(q=>Number(q.topic)===t.id).length;return `<button class="topic-card" data-topic-open="${t.id}"><div class="topic-card-top"><span class="topic-number">TOPIC ${String(t.id).padStart(2,"0")}</span><span class="topic-arrow">↗</span></div><h3>${t.name}</h3><p>${t.desc}</p><small>${questionCount} written questions · ${t.sub.length} subtopics</small></button>`}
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
function syncSelectAllButton(){
 const all=$$(".topic-select"),button=$("#toggleAllTopics");
 if(button)button.textContent=all.length&&all.every(x=>x.checked)?"Deselect all":"Select all";
}
function updateSummary(){
  const selected=selectedTopics();
  syncSelectAllButton();
  const timed=$('input[name="mode"]:checked').value==="timed";$("#timeSetting").hidden=!timed;$("#timeLimit").value=timeLimit();
  $("#summaryTopics").textContent=selected.length+" selected";
  $("#summaryMode").textContent=$('input[name="mode"]:checked').value==="timed"?"Timed, "+timeLimit()+" min":"Practice";
  const available=allQuestions.filter(q=>selected.includes(q.topic));
  const count=Math.max(1,Math.min(available.length||1,Number($("#questionCount").value)||1));
  $("#questionCount").max=String(Math.max(1,available.length));
  $("#questionCount").value=count;
  $("#matchCount").textContent=selected.length?available.length+" questions currently available for this selection":"Choose at least one topic to configure your drill.";
  $("#startDrill").disabled=!selected.length||!available.length;
  $("#startDrill").textContent="Start drill →";
}
$$('input[name="mode"]').forEach(x=>x.addEventListener("change",()=>{ $$('.choice-card').forEach(c=>{const i=c.querySelector("input");if(i?.name==="mode")c.classList.toggle("selected",i.checked)});updateSummary()}));

$("#questionCount").addEventListener("change",updateSummary);
$("#timeLimit").addEventListener("change",updateSummary);
$("#toggleAllTopics").addEventListener("click",()=>{const all=$$(".topic-select"),select=all.some(x=>!x.checked);all.forEach(x=>x.checked=select);updateSummary()});
function selectTopic(id){$$(".topic-select").forEach(x=>x.checked=Number(x.value)===id);updateSummary();}
updateSummary();

function shuffleQuestions(items){
 const shuffled=[...items];
 for(let i=shuffled.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
 }
 return shuffled;
}
function startDrill(savedConfig){
 if(currentDrill&&!confirm("Start a new drill? Your unfinished one will be discarded."))return;
 const raw=savedConfig||{
  topics:selectedTopics(),
  mode:$('input[name="mode"]:checked')?.value||"practice",
  count:Number($("#questionCount").value)||10,
  name:$("#drillName").value.trim()||"Untitled drill",
  minutes:timeLimit()
 };
 const source=raw.ids?allQuestions.filter(q=>raw.ids.includes(q.id)):allQuestions;
 const selected=Array.isArray(raw.topics)?[...new Set(raw.topics.map(Number).filter(id=>topics.some(t=>t.id===id)))]:[];
 if(!selected.length){toast("Choose at least one Cambridge Computer Science topic first.");return;}
 const requested=Number(raw.count);
 const count=Math.max(1,Number.isFinite(requested)?Math.floor(requested):10);
 const config={topics:selected,mode:raw.mode==="timed"?"timed":"practice",count,name:String(raw.name||"Untitled drill").trim().slice(0,80)||"Untitled drill",minutes:timeLimit(raw.minutes)};
 const pool=source.filter(q=>selected.includes(Number(q.topic)));
 if(!pool.length){toast("No questions match those settings yet.");return;}
 const seen={};state.attempts.forEach(a=>(a.answers||[]).forEach(x=>seen[x.id]=(seen[x.id]||0)+1));
 const qs=shuffleQuestions(pool).sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0)).slice(0,count);
 if(qs.length<count)toast("Only "+qs.length+" unique questions match this selection.");
 currentDrill={...config,count:qs.length,questions:qs,started:Date.now()};
 currentIndex=0;answers={};earnedMarks={};drafts={};flags={};
 const setup={name:config.name,topics:config.topics,mode:config.mode,count:config.count,minutes:config.minutes};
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
 const q=currentDrill.questions[currentIndex],topic=topics.find(t=>t.id===q.topic);
 const alreadyRevealed=answers[currentIndex]===true,total=Math.max(0,Number(q.marks)||0);
 const hasMark=Object.prototype.hasOwnProperty.call(earnedMarks,currentIndex),savedMark=hasMark?earnedMarks[currentIndex]:"";
 $("#attemptProgress").textContent=`Question ${currentIndex+1} of ${currentDrill.questions.length}`;
 $("#attemptTopic").textContent=(topic?topic.name:"Computer Science").toUpperCase()+" · "+(q.sub||"TOPICAL QUESTION").toUpperCase();
  $("#attemptQuestion").innerHTML=formatQuestionHtml(q.text);
 $("#attemptAnswers").innerHTML=`<div class="question-mark-area">
   <div class="question-mark-meta">${total} marks available</div>
   <section class="self-marking-panel" aria-label="Mark your answer">
    <label class="self-marking-label" for="earnedMarks">Mark your answer</label>
    <div class="self-marking-controls"><input id="earnedMarks" class="earned-marks-input" type="number" inputmode="numeric" min="0" max="${total}" step="1" value="${savedMark}" placeholder="0" aria-describedby="markEntryFeedback"><span class="earned-marks-total">/ ${total}</span><button class="btn btn-primary save-earned-mark" type="button" id="saveEarnedMark">Save mark</button></div>
    <p class="mark-entry-feedback" id="markEntryFeedback" role="status">${hasMark?`Saved mark: ${savedMark} / ${total}`:`Enter a whole number from 0 to ${total}. Leave blank to skip marking.`}</p>
   </section>
   <button class="btn btn-outline reveal-mark-scheme" type="button" id="revealMarkScheme" aria-expanded="${alreadyRevealed}">${alreadyRevealed?"Hide mark scheme":"Reveal mark scheme"} <span>${alreadyRevealed?"−":"＋"}</span></button>
   <section class="markscheme-panel readable-markscheme" id="markSchemePanel" ${alreadyRevealed?"":"hidden"} aria-label="Mark scheme"><div class="markscheme-heading">MARK SCHEME</div><div class="markscheme-content exam-content">${formatMarkSchemeHtml(q.markScheme)}</div></section>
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
 $("#analyticsTopics").innerHTML=topics.map(t=>{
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
 const lostHtml=a.answers.map(r=>{const q=allQuestions.find(x=>x.id===r.id);if(!q)return "";return `<article class="saved-question-card"><div class="saved-question-meta">${escapeHtml(q.sub)} · ${Number.isFinite(r.awarded)?r.awarded+" / "+r.maxMarks+" marks":"Not marked"}</div><div class="saved-question-text exam-content">${formatQuestionHtml(q.text)}</div><p class="your-answer"><b>Your answer</b><br>${escapeHtml(r.typed||"No answer saved")}</p><details><summary>Show mark scheme</summary><div class="exam-content">${formatMarkSchemeHtml(q.markScheme)}</div></details><button class="small-outline" type="button" data-report="${escapeHtml(q.id)}">Report a problem</button></article>`;}).join("");
 const picker=`<select id="resultPicker" class="search-input" aria-label="Choose a past drill">${state.attempts.map((x,i)=>`<option value="${i}" ${x===a?"selected":""}>${escapeHtml(x.name)}, ${new Date(x.date).toLocaleString()}</option>`).join("")}</select>`;
 box.innerHTML=picker+`<div class="analytics-stats">${stats.map(x=>`<div class="analytics-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</div>`
  +(marked.length?`<section class="builder-panel analytics-panel"><h2>By subtopic</h2><div class="analytics-topic-list">${subtopicScores(a.answers).map(scoreRow).join("")}</div></section>`:'<div class="empty-state">No questions were marked, so there is no score to break down.</div>')
  +(lost.length?'<button class="btn btn-primary" type="button" id="retryLost">Retry questions where you lost marks</button>':"")+`<h2>Your answers</h2><div class="saved-list">${lostHtml}</div>`;
 $("#resultPicker").addEventListener("change",e=>{resultIndex=Number(e.target.value);renderResults();});
 $("#retryLost")?.addEventListener("click",()=>practise(lost.map(r=>r.id),"Retry lost marks"));
}
function practise(ids,name){
 const qs=allQuestions.filter(q=>ids.includes(q.id));
 startDrill({ids,topics:qs.map(q=>q.topic),mode:"practice",count:qs.length,name});
}
function renderWeak(){
 const weak=subtopicScores(state.attempts.flatMap(a=>a.answers||[])).filter(s=>s.max>=10).slice(0,3);
 $("#weakList").innerHTML=weak.length?weak.map((s,i)=>scoreRow(s)+`<button class="small-outline" type="button" data-weak="${i}">Practise this subtopic</button>`).join(""):'<p class="muted-note">Mark at least 10 marks in a subtopic to see it here.</p>';
 $$("[data-weak]").forEach(b=>b.addEventListener("click",()=>{const s=weak[Number(b.dataset.weak)];practise(allQuestions.filter(q=>q.topic===s.topic&&q.sub===s.sub).map(q=>q.id),s.sub);}));
}
function setupKey(d){return JSON.stringify({name:d.name,topics:d.topics,mode:d.mode,count:d.count,minutes:d.minutes});}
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
  $$(".topic-select").forEach(x=>x.checked=(d.topics||[]).includes(Number(x.value)));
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
 $("#reviewList").innerHTML=`<button class="btn btn-primary" type="button" id="practiseSaved">Practise ${qs.length} saved questions</button>`+qs.map(q=>{
  const topic=topics.find(t=>t.id===q.topic);
  return `<article class="saved-question-card">
   <div class="saved-question-meta">${escapeHtml(q.paper||"Cambridge past paper")} · ${escapeHtml(topic?topic.name:"Computer Science")} · ${q.marks??"—"} marks</div>
   <div class="saved-question-text exam-content">${formatQuestionHtml(q.text)}</div>
   <button class="btn btn-outline review-reveal-button" type="button" data-review-reveal="${escapeHtml(q.id)}" aria-expanded="false">Reveal mark scheme <span>＋</span></button>
   <section class="markscheme-panel readable-markscheme review-mark-panel" data-review-panel="${escapeHtml(q.id)}" hidden>
    <div class="markscheme-heading">MARK SCHEME</div>
    <div class="markscheme-content exam-content">${formatMarkSchemeHtml(q.markScheme)}</div>
   </section>
   <div class="saved-question-actions"><button class="small-outline" type="button" data-remove="${escapeHtml(q.id)}">Remove from saved</button></div>
  </article>`;
 }).join("");
 $("#practiseSaved").addEventListener("click",()=>startDrill({ids:qs.map(q=>q.id),topics:qs.map(q=>q.topic),mode:"practice",count:qs.length,name:"Saved questions"}));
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
$("#skillSearch").addEventListener("input",()=>{const v=$("#skillSearch").value.toLowerCase();$("#skillTopicGrid").innerHTML=topics.filter(t=>(t.name+" "+t.sub.join(" ")).toLowerCase().includes(v)).map(topicCard).join("")||'<div class="empty-state">No topics match that search.</div>'});
window.addEventListener("popstate",()=>showPage(location.hash.slice(1)||"home",false));
function hasAnswer(i){return (drafts[i]||[]).some(v=>v&&v.trim());}
function makeQrCodeQuestionSvg(){
 const size=25,cell=10,grid=Array.from({length:size},()=>Array(size).fill(false)),reserved=Array.from({length:size},()=>Array(size).fill(false));
 const finder=(x,y)=>{
  for(let r=-1;r<=7;r++)for(let col=-1;col<=7;col++){
   const xx=x+col,yy=y+r;if(xx<0||yy<0||xx>=size||yy>=size)continue;
   reserved[yy][xx]=true;
   if(r>=0&&r<7&&col>=0&&col<7){
    const edge=r===0||r===6||col===0||col===6,core=r>=2&&r<=4&&col>=2&&col<=4;
    grid[yy][xx]=edge||core;
   }
  }
 };
 finder(0,0);finder(size-7,0);finder(0,size-7);
 // Timing modules between the finder patterns.
 for(let i=8;i<size-8;i++){reserved[6][i]=true;reserved[i][6]=true;grid[6][i]=i%2===0;grid[i][6]=i%2===0;}
 // A small alignment target in the lower-right region.
 for(let y=16;y<=20;y++)for(let x=16;x<=20;x++){reserved[y][x]=true;grid[y][x]=y===16||y===20||x===16||x===20|| (x===18&&y===18);}
 // Deterministic data-like modules; these are illustrative, not an encoded payload.
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!reserved[y][x])grid[y][x]=((x*7+y*11+x*y*3+Math.floor((x+y)/3))%13)<6;
 const cells=[];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(grid[y][x])cells.push('<rect x="'+(x*cell)+'" y="'+(y*cell)+'" width="'+cell+'" height="'+cell+'"/>');
 return '<figure class="question-diagram"><figcaption>Source-paper barcode (QR code; vector recreation)</figcaption><svg viewBox="-10 -10 '+(size*cell+20)+' '+(size*cell+20)+'" role="img" aria-label="Two-dimensional QR code barcode with three large finder squares and smaller black and white modules"><rect x="-10" y="-10" width="'+(size*cell+20)+'" height="'+(size*cell+20)+'" fill="#fff"/><g fill="#111827">'+cells.join("")+'</g></svg></figure>';
}
function renderSupplementalQuestionDiagram(kind){
 const diagrams={"median-bubble-sort-mj24-21":{"w":1080,"h":1240,"nodes":[{"id":"s","x":360,"y":20,"w":300,"h":56,"t":"term","v":"START"},{"id":"in","x":360,"y":105,"w":300,"h":66,"t":"io","v":"INPUT Limit"},{"id":"c1","x":360,"y":195,"w":300,"h":66,"v":"Count ← 1"},{"id":"arr","x":360,"y":285,"w":300,"h":66,"t":"io","v":"INPUT Numbers[Count]"},{"id":"inc","x":360,"y":375,"w":300,"h":66,"v":"Count ← Count + 1"},{"id":"d1","x":360,"y":470,"w":300,"h":106,"t":"decision","v":"Count > Limit?"},{"id":"flag","x":360,"y":615,"w":300,"h":66,"v":"Flag ← TRUE"},{"id":"d2","x":360,"y":710,"w":300,"h":106,"t":"decision","v":"Flag = TRUE?"},{"id":"reset","x":700,"y":730,"w":300,"h":72,"v":"Flag ← FALSE\\nCount ← 1"},{"id":"d3","x":700,"y":835,"w":300,"h":106,"t":"decision","v":"Count > Limit − 1?"},{"id":"comp","x":700,"y":970,"w":300,"h":100,"t":"decision","v":"Numbers[Count] >\\nNumbers[Count + 1]?"},{"id":"swap","x":30,"y":950,"w":300,"h":120,"v":"Swap adjacent values\\nFlag ← TRUE"},{"id":"adv","x":360,"y":970,"w":280,"h":66,"v":"Count ← Count + 1"},{"id":"res","x":360,"y":1080,"w":300,"h":60,"v":"Result ← Limit DIV 2 + 1\\nOUTPUT Numbers[Result]","t":"io"},{"id":"stop","x":360,"y":1160,"w":300,"h":58,"t":"term","v":"STOP"}],"links":[{"d":"M510 76 V105"},{"d":"M510 171 V195"},{"d":"M510 261 V285"},{"d":"M510 351 V375"},{"d":"M510 441 V470"},{"d":"M510 576 V615","label":"YES","x":530,"y":603},{"d":"M360 523 H190 V318 H360","label":"NO","x":205,"y":510},{"d":"M510 681 V710"},{"d":"M660 763 H700","label":"YES","x":675,"y":748},{"d":"M510 816 V1080","label":"NO","x":530,"y":850},{"d":"M850 802 V835"},{"d":"M850 941 V970","label":"NO","x":875,"y":958},{"d":"M700 888 H650 V760 H660","label":"YES","x":660,"y":875},{"d":"M700 1020 H640 V1003 H640","label":"NO","x":655,"y":1000},{"d":"M700 1020 H330","label":"YES","x":475,"y":1005},{"d":"M330 1010 H360","label":"SWAP","x":340,"y":992},{"d":"M330 1060 H360 V1003"},{"d":"M500 1036 V1080"},{"d":"M510 1140 V1160"}]},"linear-search-phonetic-mj23-21":{"w":900,"h":800,"nodes":[{"id":"s","x":300,"y":20,"w":300,"h":58,"t":"term","v":"START"},{"id":"p","x":300,"y":100,"w":300,"h":66,"v":"Pointer ← 1"},{"id":"letter","x":300,"y":190,"w":300,"h":66,"t":"io","v":"INPUT Letter"},{"id":"found","x":300,"y":285,"w":300,"h":110,"t":"decision","v":"Word[Pointer, 1]\\n= Letter?"},{"id":"inc","x":30,"y":315,"w":230,"h":70,"v":"Pointer ← Pointer + 1"},{"id":"out","x":300,"y":430,"w":300,"h":72,"t":"io","v":"OUTPUT Letter and\\nWord[Pointer, 2]"},{"id":"again","x":300,"y":535,"w":300,"h":66,"t":"io","v":"INPUT Choice (Y or N)"},{"id":"yn","x":300,"y":630,"w":300,"h":110,"t":"decision","v":"Choice = 'Y'?"},{"id":"stop","x":650,"y":660,"w":220,"h":60,"t":"term","v":"STOP"}],"links":[{"d":"M450 78 V100"},{"d":"M450 166 V190"},{"d":"M450 256 V285"},{"d":"M300 340 H260","label":"NO","x":275,"y":325},{"d":"M145 315 V223 H300","label":"LOOP","x":155,"y":210},{"d":"M450 395 V430","label":"YES","x":475,"y":415},{"d":"M450 502 V535"},{"d":"M450 601 V630"},{"d":"M600 685 H650","label":"NO","x":623,"y":668},{"d":"M300 685 H170 V223 H300","label":"YES","x":190,"y":670}]},"pass-fail-blank-flowchart-mj22-21":{"w":900,"h":970,"nodes":[{"id":"s","x":310,"y":20,"w":280,"h":58,"t":"term","v":"START"},{"id":"p","x":310,"y":100,"w":280,"h":64,"v":"PassCount ← 0"},{"id":"f","x":310,"y":180,"w":280,"h":64,"v":"FailCount ← 0"},{"id":"c","x":310,"y":260,"w":280,"h":64,"v":"Count ← 0"},{"id":"in","x":310,"y":350,"w":280,"h":68,"t":"io","v":"INPUT Score"},{"id":"d","x":310,"y":450,"w":280,"h":120,"t":"decision","v":"Score >= 50?"},{"id":"yes","x":35,"y":475,"w":225,"h":72,"v":""},{"id":"no","x":640,"y":475,"w":225,"h":72,"v":""},{"id":"cnt","x":310,"y":625,"w":280,"h":64,"v":"Count ← Count + 1"},{"id":"end","x":310,"y":870,"w":280,"h":58,"t":"term","v":"END"},{"id":"loop","x":310,"y":720,"w":280,"h":100,"t":"decision","v":"Count = 60?"}],"links":[{"d":"M450 78 V100"},{"d":"M450 164 V180"},{"d":"M450 244 V260"},{"d":"M450 324 V350"},{"d":"M450 418 V450"},{"d":"M310 510 H260","label":"YES","x":283,"y":493},{"d":"M590 510 H640","label":"NO","x":612,"y":493},{"d":"M147 547 V590 H450 V625"},{"d":"M752 547 V590 H450 V625"},{"d":"M450 689 V720"},{"d":"M450 820 V870","label":"YES","x":475,"y":850},{"d":"M310 770 H170 V384 H310","label":"NO: NEXT SCORE","x":180,"y":750}]},"codestore-flowchart-on25-22":{"w":1000,"h":1180,"nodes":[{"id":"s","x":360,"y":20,"w":280,"h":58,"t":"term","v":"START"},{"id":"in","x":360,"y":100,"w":280,"h":66,"t":"io","v":"INPUT Code"},{"id":"len","x":360,"y":195,"w":280,"h":110,"t":"decision","v":"LENGTH(Code) = 4?"},{"id":"bad","x":20,"y":220,"w":260,"h":65,"t":"io","v":"OUTPUT Length must be 4"},{"id":"init","x":360,"y":350,"w":280,"h":70,"v":"Store ← FALSE\\nCount ← 1"},{"id":"same","x":360,"y":445,"w":280,"h":110,"t":"decision","v":"CodeStore[Count] = Code?"},{"id":"used","x":20,"y":465,"w":260,"h":65,"t":"io","v":"OUTPUT Code used before"},{"id":"empty","x":360,"y":600,"w":280,"h":110,"t":"decision","v":"CodeStore[Count] = \"\"?"},{"id":"save","x":700,"y":610,"w":280,"h":78,"v":"Store ← TRUE\\nCodeStore[Count] ← Code"},{"id":"inc","x":360,"y":750,"w":280,"h":65,"v":"Count ← Count + 1"},{"id":"full","x":360,"y":845,"w":280,"h":110,"t":"decision","v":"Count > 6?"},{"id":"fullout","x":700,"y":865,"w":280,"h":65,"t":"io","v":"OUTPUT CodeStore full"},{"id":"stored","x":360,"y":995,"w":280,"h":110,"t":"decision","v":"Store = FALSE?"},{"id":"stop","x":360,"y":1120,"w":280,"h":58,"t":"term","v":"STOP"}],"links":[{"d":"M500 78 V100"},{"d":"M500 166 V195"},{"d":"M360 250 H280","label":"NO","x":320,"y":233},{"d":"M150 285 V130 H360","label":"RETRY","x":165,"y":120},{"d":"M500 305 V350","label":"YES","x":525,"y":330},{"d":"M500 420 V445"},{"d":"M360 500 H280","label":"YES","x":320,"y":483},{"d":"M150 530 V130","label":"RETRY","x":165,"y":545},{"d":"M500 555 V600","label":"NO","x":525,"y":580},{"d":"M640 655 H700","label":"YES","x":670,"y":637},{"d":"M500 710 V750","label":"NO","x":525,"y":732},{"d":"M840 688 V750 H640"},{"d":"M500 815 V845"},{"d":"M640 900 H700","label":"YES","x":670,"y":883},{"d":"M500 955 V995","label":"NO","x":525,"y":975},{"d":"M840 930 V1120 H640","label":"STOP","x":850,"y":1085},{"d":"M360 1050 H150 V655 H360","label":"YES: CHECK NEXT","x":165,"y":1000},{"d":"M500 1105 H950 V133 H640","label":"NO: NEW CODE","x":790,"y":118}]},"group-total-average-flowchart-on23-22":{"w":900,"h":1000,"nodes":[{"id":"s","x":300,"y":20,"w":300,"h":58,"t":"term","v":"START"},{"id":"init","x":300,"y":100,"w":300,"h":66,"v":"Total ← 0\\nCount ← 0"},{"id":"in","x":300,"y":195,"w":300,"h":66,"t":"io","v":"INPUT Value"},{"id":"stop","x":300,"y":290,"w":300,"h":110,"t":"decision","v":"Value = −1?"},{"id":"zero","x":300,"y":440,"w":300,"h":110,"t":"decision","v":"Value = 0?"},{"id":"sum","x":300,"y":590,"w":300,"h":68,"v":"Total ← Total + Value\\nCount ← Count + 1"},{"id":"avg","x":650,"y":450,"w":230,"h":86,"v":"Average ← Total / Count"},{"id":"ot","x":650,"y":560,"w":230,"h":70,"t":"io","v":"OUTPUT Total and Average"},{"id":"end","x":300,"y":830,"w":300,"h":58,"t":"term","v":"STOP"},{"id":"reset","x":650,"y":680,"w":230,"h":68,"v":"Total ← 0\\nCount ← 0"}],"links":[{"d":"M450 78 V100"},{"d":"M450 166 V195"},{"d":"M450 261 V290"},{"d":"M450 400 V440","label":"NO","x":475,"y":422},{"d":"M450 550 V590","label":"NO","x":475,"y":570},{"d":"M450 658 V195","label":"NEXT VALUE","x":470,"y":680},{"d":"M600 345 H860 V858 H600","label":"YES: STOP","x":625,"y":327},{"d":"M600 495 H650","label":"YES","x":625,"y":478},{"d":"M765 536 V560"},{"d":"M765 630 V680"},{"d":"M650 714 H610 V228 H600","label":"NEXT GROUP","x":625,"y":730}]},"two-list-totals-flowchart-on21-22":{"w":1050,"h":1120,"nodes":[{"id":"s","x":360,"y":20,"w":280,"h":58,"t":"term","v":"START"},{"id":"init","x":360,"y":100,"w":280,"h":70,"v":"List1 ← 0\\nList2 ← 0"},{"id":"in","x":360,"y":195,"w":280,"h":64,"t":"io","v":"INPUT List"},{"id":"stop","x":360,"y":285,"w":280,"h":110,"t":"decision","v":"List = −1?"},{"id":"value","x":360,"y":430,"w":280,"h":64,"t":"io","v":"INPUT Value"},{"id":"is1","x":360,"y":520,"w":280,"h":110,"t":"decision","v":"List = 1?"},{"id":"add1","x":20,"y":545,"w":280,"h":68,"v":"List1 ← List1 + Value"},{"id":"is2","x":360,"y":675,"w":280,"h":110,"t":"decision","v":"List = 2?"},{"id":"add2","x":20,"y":700,"w":280,"h":68,"v":"List2 ← List2 + Value"},{"id":"err","x":700,"y":700,"w":300,"h":68,"t":"io","v":"OUTPUT Input Error"},{"id":"totals","x":360,"y":820,"w":280,"h":70,"t":"io","v":"OUTPUT List1 and List2"},{"id":"greater","x":360,"y":915,"w":280,"h":110,"t":"decision","v":"List1 > List2?"},{"id":"out1","x":20,"y":940,"w":280,"h":65,"t":"io","v":"OUTPUT List 1 greatest"},{"id":"out2","x":700,"y":940,"w":300,"h":65,"t":"io","v":"OUTPUT List 2 greatest"},{"id":"end","x":360,"y":1060,"w":280,"h":58,"t":"term","v":"END"}],"links":[{"d":"M500 78 V100"},{"d":"M500 170 V195"},{"d":"M500 259 V285"},{"d":"M500 395 V430","label":"NO","x":525,"y":414},{"d":"M640 340 H850 V855 H640","label":"YES","x":665,"y":325},{"d":"M500 494 V520"},{"d":"M360 575 H300","label":"YES","x":330,"y":558},{"d":"M160 613 V195","label":"LOOP","x":175,"y":630},{"d":"M500 630 V675","label":"NO","x":525,"y":650},{"d":"M360 730 H300","label":"YES","x":330,"y":714},{"d":"M160 768 V195","label":"LOOP","x":175,"y":780},{"d":"M640 730 H700","label":"NO","x":670,"y":712},{"d":"M850 768 V195","label":"LOOP","x":860,"y":785},{"d":"M500 785 V820","label":"YES","x":525,"y":805},{"d":"M500 890 V915"},{"d":"M360 970 H300","label":"YES","x":330,"y":955},{"d":"M750 970 H700","label":"NO","x":680,"y":955},{"d":"M160 1005 V1060 H360"},{"d":"M850 1005 V1060 H640"}]},"rope-batch-flowchart-on19-22":{"w":900,"h":1050,"nodes":[{"id":"s","x":300,"y":20,"w":300,"h":58,"t":"term","v":"START"},{"id":"init","x":300,"y":100,"w":300,"h":66,"v":"Reject ← 0\\nCount ← 0"},{"id":"d1","x":300,"y":195,"w":300,"h":110,"t":"decision","v":"Count = 10?"},{"id":"in","x":300,"y":345,"w":300,"h":64,"t":"io","v":"INPUT Length"},{"id":"d2","x":300,"y":435,"w":300,"h":120,"t":"decision","v":"Length < 25.1 AND\\nLength > 24.9?"},{"id":"rej","x":650,"y":465,"w":220,"h":70,"v":"Reject ← Reject + 1"},{"id":"inc","x":300,"y":605,"w":300,"h":66,"v":"Count ← Count + 1"},{"id":"d3","x":300,"y":700,"w":300,"h":110,"t":"decision","v":"Reject <= 1?"},{"id":"accept","x":20,"y":840,"w":260,"h":65,"t":"io","v":"OUTPUT Batch accepted"},{"id":"reject","x":620,"y":840,"w":250,"h":65,"t":"io","v":"OUTPUT Batch rejected"},{"id":"end","x":300,"y":970,"w":300,"h":58,"t":"term","v":"END"}],"links":[{"d":"M450 78 V100"},{"d":"M450 166 V195"},{"d":"M450 305 V345","label":"NO","x":475,"y":327},{"d":"M600 250 H760 V755 H600","label":"YES","x":625,"y":235},{"d":"M450 409 V435"},{"d":"M450 555 V605","label":"YES","x":475,"y":585},{"d":"M600 495 H650","label":"NO","x":625,"y":478},{"d":"M760 535 V572 H600 V638"},{"d":"M450 671 V700"},{"d":"M300 755 H150 V840","label":"YES","x":165,"y":740},{"d":"M600 755 H745 V840","label":"NO","x":635,"y":740},{"d":"M150 905 V940 H450 V970"},{"d":"M745 905 V940 H450 V970"}]},"mod-divisibility-flowchart-on20-23":{"w":1000,"h":960,"nodes":[{"id":"s","x":360,"y":20,"w":280,"h":58,"t":"term","v":"START"},{"id":"in","x":360,"y":100,"w":280,"h":66,"t":"io","v":"INPUT Y, Z"},{"id":"zero","x":360,"y":195,"w":280,"h":110,"t":"decision","v":"Y = 0?"},{"id":"greater","x":360,"y":345,"w":280,"h":110,"t":"decision","v":"Y > Z?"},{"id":"mod1","x":20,"y":370,"w":280,"h":66,"v":"A ← Y MOD Z"},{"id":"mod2","x":700,"y":370,"w":280,"h":66,"v":"A ← Z MOD Y"},{"id":"d","x":360,"y":500,"w":280,"h":110,"t":"decision","v":"A = 0?"},{"id":"valid","x":20,"y":650,"w":280,"h":66,"t":"io","v":"OUTPUT Valid"},{"id":"invalid","x":700,"y":650,"w":280,"h":66,"t":"io","v":"OUTPUT Invalid"},{"id":"end","x":360,"y":830,"w":280,"h":58,"t":"term","v":"END"}],"links":[{"d":"M500 78 V100"},{"d":"M500 166 V195"},{"d":"M500 305 V345","label":"NO","x":525,"y":327},{"d":"M360 250 H150 V830 H360","label":"YES: STOP","x":175,"y":235},{"d":"M360 400 H300","label":"YES","x":330,"y":384},{"d":"M640 400 H700","label":"NO","x":670,"y":384},{"d":"M160 436 V555 H360"},{"d":"M840 436 V555 H640"},{"d":"M500 455 V500"},{"d":"M360 555 H300 V650","label":"YES","x":325,"y":585},{"d":"M640 555 H700 V650","label":"NO","x":675,"y":585},{"d":"M160 716 V780 H500 V166","label":"LOOP","x":180,"y":765},{"d":"M840 716 V780 H500"}]},"identical-three-values-flowchart-on24-23":{"w":1150,"h":1020,"nodes":[{"id":"s","x":420,"y":20,"w":280,"h":58,"t":"term","v":"START"},{"id":"d1","x":420,"y":100,"w":280,"h":120,"t":"decision","v":"A = B AND B = C?"},{"id":"d2","x":420,"y":280,"w":280,"h":120,"t":"decision","v":"A >= B OR A >= C?"},{"id":"p1","x":800,"y":300,"w":320,"h":90,"v":"B ← A\\nC ← A"},{"id":"d3","x":420,"y":455,"w":280,"h":120,"t":"decision","v":"B >= A AND B >= C?"},{"id":"p2","x":800,"y":475,"w":320,"h":90,"v":"A ↔ B\\nC ← B"},{"id":"p3","x":420,"y":650,"w":280,"h":90,"t":"io","v":"A ← C\\nB ← C"},{"id":"stop","x":420,"y":850,"w":280,"h":58,"t":"term","v":"STOP"}],"links":[{"d":"M560 78 V100"},{"d":"M560 220 V280","label":"NO","x":585,"y":258},{"d":"M700 160 H940 V850 H700","label":"YES","x":725,"y":144},{"d":"M700 340 H800","label":"YES","x":755,"y":322},{"d":"M940 390 V850 H700"},{"d":"M560 400 V455","label":"NO","x":585,"y":435},{"d":"M700 515 H800","label":"YES","x":755,"y":496},{"d":"M560 575 V650","label":"NO","x":585,"y":625},{"d":"M940 565 V850 H700"},{"d":"M560 740 V850"},{"d":"M800 520 H760 V850 H700"}]},"instruction-decode-blank-on24-13":{"w":900,"h":430,"nodes":[{"id":"mdr","x":50,"y":140,"w":210,"h":100,"t":"rect","v":"MDR"},{"id":"cu","x":580,"y":60,"w":270,"h":260,"t":"rect","v":"Control unit"},{"id":"cir","x":630,"y":150,"w":170,"h":90,"t":"rect","v":""}],"links":[]},"two-input-nand-nor-source-mj20-12":{"w":950,"h":520,"nodes":[],"raw":true},"logic-circuit-source-mj17-11":{"w":950,"h":440,"nodes":[],"raw":true},"range-check-flowchart-mj21-21":{"w":940,"h":980,"nodes":[{"id":"s","x":320,"y":20,"w":300,"h":58,"t":"term","v":"START"},{"id":"in","x":320,"y":100,"w":300,"h":66,"t":"io","v":"INPUT Value"},{"id":"stop","x":320,"y":195,"w":300,"h":110,"t":"decision","v":"Value = −1?"},{"id":"range","x":320,"y":345,"w":300,"h":125,"t":"decision","v":"Value >= 50 AND\\nValue <= 100?"},{"id":"diff1","x":320,"y":510,"w":300,"h":66,"v":"Diff1 ← 100 − Value"},{"id":"diff2","x":320,"y":600,"w":300,"h":66,"v":"Diff2 ← Value − 50"},{"id":"ext","x":320,"y":695,"w":300,"h":115,"t":"decision","v":"Diff1 < 1 OR\\nDiff2 < 1?"},{"id":"ab","x":20,"y":370,"w":250,"h":70,"t":"io","v":"OUTPUT Reject:\\nAbnormal"},{"id":"normal","x":680,"y":650,"w":240,"h":70,"t":"io","v":"OUTPUT Accept:\\nNormal"},{"id":"extout","x":320,"y":830,"w":300,"h":60,"t":"io","v":"OUTPUT Accept: Extreme"},{"id":"end","x":20,"y":195,"w":260,"h":58,"t":"term","v":"END"}],"links":[{"d":"M470 78 V100"},{"d":"M470 166 V195"},{"d":"M470 305 V345","label":"NO","x":495,"y":327},{"d":"M320 250 H280","label":"YES","x":292,"y":233},{"d":"M470 470 V510","label":"YES","x":495,"y":495},{"d":"M470 576 V600"},{"d":"M470 666 V695"},{"d":"M320 405 H270","label":"NO","x":292,"y":389},{"d":"M145 440 V500 H30 V133 H320","label":"REPEAT","x":42,"y":483},{"d":"M620 750 H680","label":"NO","x":648,"y":732},{"d":"M470 810 V830","label":"YES","x":495,"y":820},{"d":"M800 720 V770 H920 V133 H620","label":"REPEAT","x":820,"y":755},{"d":"M470 890 V940 H920 V133 H620","label":"REPEAT","x":490,"y":925}]}};
 const d=diagrams[kind]; if(!d)return "";
 if(d.raw){
  const raw=kind==="two-input-nand-nor-source-mj20-12"?`<svg viewBox="0 0 900 360" role="img" aria-label="Two supplied logic circuits: AND followed by NOT with output X; OR followed by NOT with output X">
   <g class="qd-source-circuit">
    <text x="28" y="78">A</text><text x="28" y="155">B</text>
    <path d="M55 72 H180 M55 149 H180 M55 72 V149" />
    <path d="M180 58 H255 Q310 110 255 162 H180 Z" /><path d="M255 58 Q310 110 255 162" />
    <path d="M310 110 H380" />
    <path d="M380 75 L450 110 L380 145 Z" /><circle cx="462" cy="110" r="8"/>
    <path d="M470 110 H540" /><text x="548" y="118">X</text>
    <text x="270" y="40" text-anchor="middle">AND</text><text x="416" y="50" text-anchor="middle">NOT</text>
    <text x="28" y="258">A</text><text x="28" y="335">B</text>
    <path d="M55 252 H180 M55 329 H180" />
    <path d="M180 238 Q230 292 180 345 Q265 345 305 292 Q265 238 180 238 Z" />
    <path d="M305 292 H380" />
    <path d="M380 257 L450 292 L380 327 Z" /><circle cx="462" cy="292" r="8"/>
    <path d="M470 292 H540" /><text x="548" y="300">X</text>
    <text x="250" y="220" text-anchor="middle">OR</text><text x="416" y="232" text-anchor="middle">NOT</text>
    
   </g>
  </svg>`: `<svg viewBox="0 0 900 420" role="img" aria-label="Source logic circuit for 2210/11/M/J/17 Q10(b): A and B feed an AND gate; B also feeds a NOT gate; NOT B and C feed an OR gate; outputs feed a final AND gate X">
   <g class="qd-source-circuit">
    <text x="24" y="92">A</text><text x="24" y="205">B</text><text x="24" y="330">C</text>
    <path d="M55 86 H210 M55 198 H210 M55 198 H105 V280 H315" />
    <circle cx="105" cy="198" r="5" fill="#17211d"/>
    <path d="M210 55 H270 A55 55 0 0 1 270 165 H210 Z" />
    <path d="M270 110 H450 V175 H590" />
    <path d="M105 280 L175 315 L105 350 Z"/><circle cx="187" cy="315" r="8"/><path d="M195 315 H315" />
    <path d="M315 280 Q365 315 315 350 Q400 350 435 315 Q400 280 315 280 Z"/>
    <path d="M435 315 H590" />
    <path d="M590 145 H650 A65 65 0 0 1 650 275 H590 Z" />
    <path d="M650 210 H820" /><text x="830" y="218">X</text>
    
   </g>
  </svg>`;
  return '<figure class="question-diagram"><figcaption>Source-paper logic circuit (vector recreation)</figcaption>'+raw+'</figure>';
 }
 const shape=n=>{
  const x=n.x,y=n.y,w=n.w,h=n.h,cx=x+w/2,cy=y+h/2;
  if(n.t==="decision")return '<polygon points="'+cx+','+y+' '+(x+w)+','+cy+' '+cx+','+(y+h)+' '+x+','+cy+'"/>';
  if(n.t==="io")return '<polygon points="'+(x+28)+','+y+' '+(x+w)+','+y+' '+(x+w-28)+','+(y+h)+' '+x+','+(y+h)+'"/>';
  if(n.t==="term")return '<rect class="qd-term" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(30,h/2)+'"/>';
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2"/>';
 };
 const textNode=n=>{
  if(!n.v)return "";
  const lines=String(n.v).split("\\n"), cy=n.y+n.h/2;
  const size=(n.w<240?14:16), lh=size+4, start=cy-((lines.length-1)*lh/2)+5;
  return lines.map((line,i)=>'<text style="font-size:'+size+'px" x="'+(n.x+n.w/2)+'" y="'+(start+i*lh)+'">'+escapeHtml(line)+'</text>').join("");
 };
 const ns=d.nodes.map(n=>'<g>'+shape(n)+textNode(n)+'</g>').join("");
 const ls=d.links.map(e=>'<path class="qd-line" d="'+e.d+'"/>'+(e.label?'<text class="qd-branch" x="'+e.x+'" y="'+e.y+'">'+escapeHtml(e.label)+'</text>':"")).join("");
 return '<figure class="question-diagram"><figcaption>Source-paper flowchart (vector recreation)</figcaption><svg viewBox="0 0 '+d.w+' '+d.h+'" role="img" aria-label="Source-paper algorithm flowchart">'+
  '<defs><marker id="qd-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#17211d" stroke-width="1.2"/></marker></defs><g class="qd-flow">'+ls+ns+'</g></svg></figure>';
}
function renderQuestionDiagram(kind){
 const blankCircuitWorkspaces={
  "blank-circuit-rstz":{inputs:["R","S","T"],output:"Z"},
  "blank-circuit-abcz":{inputs:["A","B","C"],output:"Z"},
  "blank-circuit-abcx":{inputs:["A","B","C"],output:"X"},
  "blank-circuit-jklx":{inputs:["J","K","L"],output:"X"},
  "blank-circuit-pqrx":{inputs:["P","Q","R"],output:"X"},
  "blank-circuit-atpx":{inputs:["A","T","P"],output:"X"}
 };
 const blankCircuit=blankCircuitWorkspaces[kind];
 if(blankCircuit){
  const ys=[105,210,315];
  const inputParts=blankCircuit.inputs.map((label,i)=>
   '<path d="M70 '+ys[i]+' H250" fill="none" stroke="#17211d" stroke-width="2"/>'+
   '<text x="48" y="'+(ys[i]+8)+'" text-anchor="middle" font-size="22" fill="#17211d">'+label+'</text>'
  ).join("");
  const outputY=210;
  const svg='<figure class="question-diagram"><figcaption>Source-paper blank logic-circuit workspace</figcaption>'+
   '<svg viewBox="0 0 900 430" role="img" aria-label="Blank logic circuit drawing area with inputs '+blankCircuit.inputs.join(", ")+' and output '+blankCircuit.output+'">'+
   '<rect x="165" y="30" width="590" height="360" fill="#fff" stroke="#17211d" stroke-width="2"/>'+
   inputParts+
   '<path d="M680 '+outputY+' H850" fill="none" stroke="#17211d" stroke-width="2"/>'+
   '<text x="875" y="'+(outputY+8)+'" text-anchor="middle" font-size="22" fill="#17211d">'+blankCircuit.output+'</text>'+
   '</svg></figure>';
  return svg;
 }
 const diagrams={
  "temp-highflowchart-mj17-21":`<svg viewBox="0 0 1100 1300" role="img" aria-label="Source-paper flowchart for finding the highest Fahrenheit temperature and its approximate Celsius equivalent">
   <defs><marker id="qd-temp-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6" fill="none" stroke="#17211d" stroke-width="1.5"/></marker></defs>
   <g fill="white" stroke="#17211d" stroke-width="2.2" stroke-linejoin="round">
    <rect x="400" y="15" width="300" height="58" rx="29"/>
    <rect x="350" y="105" width="400" height="100" rx="2"/>
    <polygon points="430,250 670,250 700,287 670,324 430,324 400,287"/>
    <polygon points="550,375 700,432 550,490 400,432"/>
    <polygon points="830,560 980,617 830,675 680,617"/>
    <rect x="680" y="720" width="300" height="74" rx="2"/>
    <rect x="680" y="815" width="300" height="74" rx="2"/>
    <polygon points="350,1040 770,1040 810,1095 770,1150 350,1150 310,1095"/>
    <rect x="410" y="1200" width="280" height="58" rx="29"/>
   </g>
   <g fill="none" stroke="#17211d" stroke-width="2.2" marker-end="url(#qd-temp-arrow)">
    <path d="M550 73 V105"/>
    <path d="M550 205 V250"/>
    <path d="M550 324 V375"/>
    <path d="M550 490 V1030"/>
    <path d="M700 432 H830 V560 H680"/>
    <path d="M830 675 V720"/>
    <path d="M830 794 V815"/>
    <path d="M830 889 H1040 V287 H700"/>
    <path d="M980 617 H1080 V287 H700"/>
    <path d="M560 1150 V1200"/>
   </g>
   <g fill="#17211d" font-family="Arial, sans-serif" font-size="19" text-anchor="middle">
    <text x="550" y="51">START</text>
    <text x="550" y="145">HighF ← −100</text><text x="550" y="177">HighC ← −100</text>
    <text x="550" y="294">INPUT TempF</text>
    <text x="550" y="438">TempF = −1?</text>
    <text x="830" y="623">TempF &gt; HighF?</text>
    <text x="830" y="764">HighF ← TempF</text>
    <text x="830" y="859">HighC ← (TempF − 32) / 2</text>
    <text x="560" y="1080">OUTPUT "The highest temperature is, "</text>
    <text x="560" y="1110">HighF, " Fahrenheit, " + HighC + " Celsius."</text>
    <text x="550" y="1237">END</text>
   </g>
   <g fill="#17211d" font-family="Arial, sans-serif" font-size="17" font-weight="bold">
    <text x="575" y="520">YES</text>
    <text x="760" y="418">NO</text>
    <text x="850" y="704">YES</text>
    <text x="1005" y="601">NO</text>
   </g>
  </svg>`,
  
  "ssl-process-diagram":`<svg viewBox="0 0 820 340" role="img" aria-label="Original SSL question template showing a web browser box and a web server box">
   <g class="qd-source-template">
    <rect x="35" y="90" width="260" height="180"/><text x="165" y="185">web browser</text>
    <rect x="525" y="90" width="260" height="180"/><text x="655" y="185">web server</text>
   </g>
  </svg>`,
  "patient-dns-process-mj25-12":`<svg viewBox="0 0 900 480" role="img" aria-label="Blank Cambridge question diagram template with a patient computer containing www.cihospital.com and an upward arrow labelled URL input into patient's computer; remaining space is left blank for the student to complete">
   <defs><marker id="qd-dns-up" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0 0 L8 3 L0 6" fill="none" stroke="#17211d" stroke-width="1.7"/></marker></defs>
   <g class="qd-source-template">
    <rect x="295" y="60" width="310" height="150" rx="2"/>
    <text x="450" y="112">Patient's computer</text>
    <text x="450" y="157">www.cihospital.com</text>
    <path d="M450 370 V220" class="qd-line" marker-end="url(#qd-dns-up)"/>
    <text x="450" y="408">URL input into patient's computer</text>
   </g>
  </svg>`,
  "logic-circuit-mj26-21-q8":`<svg viewBox="0 0 900 430" role="img" aria-label="The supplied logic circuit: A and B enter an XOR gate; B and NOT C enter an AND gate; the two outputs enter an OR gate to produce X">
   <g class="qd-source-circuit">
    <rect x="100" y="40" width="670" height="350" fill="none"/>
    <path d="M50 105 H280 M150 220 V150 H280 M50 220 H150 M150 220 H350 V292 H390 M50 330 H280"/>
    <path d="M270 78 Q330 120 270 162" fill="none"/>
    <path d="M285 78 Q355 120 285 162 Q345 162 385 120 Q345 78 285 78 Z"/>
    <path d="M385 120 H530 V210 H620"/>
    <path d="M280 300 L330 330 L280 360 Z"/><circle cx="339" cy="330" r="8"/>
    <path d="M347 330 H390"/>
    <path d="M390 285 H440 A45 45 0 0 1 440 375 H390 Z"/>
    <path d="M485 330 H545 V255 H620"/>
    <path d="M620 195 Q680 230 620 265 Q700 265 735 230 Q700 195 620 195 Z"/>
    <path d="M735 230 H845"/>
    <circle cx="150" cy="220" r="5" fill="#17211d" stroke="none"/>
    <text x="35" y="110">A</text><text x="35" y="226">B</text><text x="35" y="336">C</text><text x="852" y="236">X</text>
   </g>
  </svg>`,
  "logic-circuit-blank-mj26-22-q8":`<svg viewBox="0 0 820 390" role="img" aria-label="Blank logic-circuit answer area with input terminals A, B, C and output terminal Z">
   <g class="qd-source-template">
    <rect x="140" y="35" width="560" height="315" fill="none"/>
    <path d="M50 105 H140 M50 192 H140 M50 279 H140 M700 192 H770" fill="none" stroke="#17211d" stroke-width="2"/>
    <text x="35" y="111" text-anchor="end">A</text>
    <text x="35" y="198" text-anchor="end">B</text>
    <text x="35" y="285" text-anchor="end">C</text>
    <text x="785" y="199">Z</text>
   </g>
  </svg>`,
  "repeated-letters-flowchart-mj26-22":`<svg viewBox="0 0 920 1700" role="img" aria-label="Flowchart counting adjacent repeated letters in a word and asking whether another word should be processed">
   <defs><marker id="qd-repeat-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6" fill="none" stroke="#17211d" stroke-width="1.6"/></marker></defs>
   <g class="qd-flow qd-repeat-flow">
    <rect class="qd-term" x="365" y="24" width="190" height="62" rx="31"/><text x="460" y="63">START</text>
    <path class="qd-line" d="M460 86 V128"/>
    <polygon points="350,128 570,128 535,195 315,195"/><text x="442" y="169">INPUT Word</text>
    <path class="qd-line" d="M442 195 V230"/>
    <rect x="330" y="230" width="260" height="62" rx="2"/><text x="460" y="268">WordLength ← LENGTH(Word)</text>
    <path class="qd-line" d="M460 292 V325"/>
    <rect x="375" y="325" width="170" height="58" rx="2"/><text x="460" y="361">Count ← 0</text>
    <path class="qd-line" d="M460 383 V415"/>
    <rect x="375" y="415" width="170" height="58" rx="2"/><text x="460" y="451">NumLetter ← 1</text>
    <path class="qd-line" d="M460 473 V520"/>
    <polygon points="460,520 720,650 460,780 200,650"/>
    <text x="460" y="625">IS SUBSTRING(Word, NumLetter, 1)</text><text x="460" y="655">= SUBSTRING(Word, NumLetter + 1, 1) ?</text>
    <path class="qd-line" d="M200 650 H110 V835 H235 V870"/>
    <text class="qd-branch" x="150" y="631">YES</text>
    <rect x="45" y="870" width="245" height="62" rx="2"/><text x="167" y="908">Count ← Count + 1</text>
    <path class="qd-line" d="M290 901 H460 V960"/>
    <path class="qd-line" d="M460 780 V960"/><text class="qd-branch" x="485" y="825">NO</text>
    <rect x="350" y="960" width="220" height="62" rx="2"/><text x="460" y="998">NumLetter ← NumLetter + 1</text>
    <path class="qd-line" d="M460 1022 V1065"/>
    <polygon points="460,1065 625,1145 460,1225 295,1145"/><text x="460" y="1138">IS NumLetter =</text><text x="460" y="1168">WordLength ?</text>
    <path class="qd-line" d="M295 1145 H220 V1250"/>
    <text class="qd-branch" x="235" y="1125">YES</text>
    <path class="qd-line" d="M625 1145 H845 V650 H720"/>
    <text class="qd-branch" x="665" y="1125">NO</text>
    <polygon points="105,1250 310,1250 275,1315 70,1315"/><text x="190" y="1290">OUTPUT Count</text>
    <path class="qd-line" d="M190 1315 V1350"/>
    <polygon points="105,1350 310,1350 275,1415 70,1415"/><text x="190" y="1390">INPUT Choice</text>
    <path class="qd-line" d="M190 1415 V1445"/>
    <polygon points="190,1445 350,1515 190,1585 30,1515"/>
    <text x="190" y="1508">Is Choice = 'Y' ?</text>
    <path class="qd-line" d="M350 1515 H860 V55 H555"/>
    <text class="qd-branch" x="370" y="1497">YES</text>
    <path class="qd-line" d="M190 1585 V1620"/>
    <text class="qd-branch" x="215" y="1608">NO</text>
    <rect class="qd-term" x="105" y="1620" width="170" height="58" rx="29"/><text x="190" y="1656">STOP</text>
   </g>
  </svg>`,
  "gate-symbol-matching":`<svg viewBox="0 0 820 430" role="img" aria-label="Four logic functions and five standard logic gate symbols">
   <text x="110" y="34" class="qd-head">Logic function</text><text x="560" y="34" class="qd-head">Standard symbol</text>
   <g class="qd-label"><rect x="30" y="55" width="250" height="62" rx="2"/><text x="155" y="94">AND</text><rect x="30" y="130" width="250" height="62" rx="2"/><text x="155" y="169">XOR</text><rect x="30" y="205" width="250" height="62" rx="2"/><text x="155" y="244">NAND</text><rect x="30" y="280" width="250" height="62" rx="2"/><text x="155" y="319">OR</text></g>
   <g class="qd-symbol"><rect x="470" y="48" width="310" height="62"/><rect x="470" y="123" width="310" height="62"/><rect x="470" y="198" width="310" height="62"/><rect x="470" y="273" width="310" height="62"/><rect x="470" y="348" width="310" height="62"/>
    <g transform="translate(0 0)"><path d="M535 72 H580 M535 91 H580 M580 62 Q623 79 580 100 Q637 100 665 81 Q637 62 580 62 M665 81 H710"/></g>
    <g transform="translate(0 75)"><path d="M535 81 H580 L580 62 L638 81 L580 100 L580 81 M638 81 H648"/><circle cx="654" cy="81" r="6"/><path d="M660 81 H710"/></g>
    <g transform="translate(0 150)"><path d="M535 222 H580 M535 241 H580 M580 212 H612 A30 29 0 0 1 612 270 H580 Z M642 241 H710"/></g>
    <g transform="translate(0 225)"><path d="M535 306 H570 M535 325 H570 M570 287 Q615 306 570 344 Q627 344 660 315 Q627 287 570 287 M570 287 Q600 315 570 344 M660 315 H710"/></g>
    <g transform="translate(0 300)"><path d="M535 372 H580 M535 391 H580 M580 362 H612 A30 29 0 0 1 612 420 H580 Z"/><circle cx="648" cy="391" r="6"/><path d="M654 391 H710"/></g>
   </g>
  </svg>`,
  "bubble-sort-flowchart-mj23-22-q9":`<svg viewBox="0 0 1050 1180" role="img" aria-label="May June 2023 Paper 22 Question 9 flowchart: bubble sort X[1] to X[5] into ascending order">
   <defs><marker id="qd-s23-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#17211d" stroke-width="1.4"/></marker></defs>
   <g class="qd-flow qd-s23-sort">
    <rect class="qd-term" x="390" y="18" width="190" height="58" rx="29"/><text x="485" y="55">START</text>
    <path class="qd-line" d="M485 76 V110"/>
    <rect x="350" y="110" width="270" height="90"/><text x="485" y="145">F ← 0</text><text x="485" y="177">C ← 1</text>
    <path class="qd-line" d="M485 200 V240"/>
    <polygon points="485,240 670,335 485,430 300,335"/><text x="485" y="325">IS X[C] &lt;</text><text x="485" y="355">X[C + 1] ?</text>
    <text class="qd-branch" x="530" y="455">YES</text>
    <path class="qd-line" d="M485 430 V492"/>
    <path class="qd-line" d="M670 335 H755" marker-end="url(#qd-s23-arr)"/><text class="qd-branch" x="695" y="318">NO</text>
    <rect x="755" y="292" width="260" height="58"/><text x="885" y="328">T ← X[C]</text>
    <path class="qd-line" d="M885 350 V372"/>
    <rect x="755" y="372" width="260" height="58"/><text x="885" y="408">X[C] ← X[C + 1]</text>
    <path class="qd-line" d="M885 430 V452"/>
    <rect x="755" y="452" width="260" height="58"/><text x="885" y="488">X[C + 1] ← T</text>
    <path class="qd-line" d="M885 510 V532"/>
    <rect x="755" y="532" width="260" height="58"/><text x="885" y="568">F ← 1</text>
    <path class="qd-line" d="M755 561 H650 V492 H485" marker-end="url(#qd-s23-arr)"/>
    <rect x="365" y="492" width="240" height="62"/><text x="485" y="530">C ← C + 1</text>
    <path class="qd-line" d="M485 554 V595"/>
    <polygon points="485,595 635,675 485,755 335,675"/><text x="485" y="684">IS C = 5 ?</text>
    <path class="qd-line" d="M335 675 H210 V335 H300" marker-end="url(#qd-s23-arr)"/><text class="qd-branch" x="235" y="653">NO</text>
    <path class="qd-line" d="M485 755 V800"/>
    <polygon points="485,800 635,880 485,960 335,880"/><text x="485" y="888">IS F = 0 ?</text>
    <path class="qd-line" d="M335 880 H125 V155 H350" marker-end="url(#qd-s23-arr)"/><text class="qd-branch" x="155" y="858">NO</text>
    <path class="qd-line" d="M485 960 V1010"/><text class="qd-branch" x="510" y="990">YES</text>
    <rect class="qd-term" x="390" y="1010" width="190" height="58" rx="29"/><text x="485" y="1047">STOP</text>
    <text class="qd-note" x="700" y="640">NO branch: swap adjacent values</text>
    <text class="qd-note" x="700" y="664">and set F ← 1.</text>
    <text class="qd-note" x="700" y="920">If F is still 1, start another pass.</text>
   </g>
  </svg>`,
  "bubble-sort-flowchart":`<svg viewBox="0 0 980 1040" role="img" aria-label="Flowchart for a descending bubble sort">
   <defs><marker id="qd-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#17211d" stroke-width="1.2"/></marker></defs>
   <g class="qd-flow">
    <rect class="qd-term" x="350" y="20" width="190" height="58" rx="29"/><text x="445" y="56">START</text>
    <path class="qd-line" d="M445 78 V108"/>
    <rect x="295" y="108" width="300" height="82" rx="2"/><text x="445" y="140">A ← FALSE</text><text x="445" y="166">B ← 1</text>
    <path class="qd-line" d="M445 190 V225"/>
    <polygon points="445,225 615,310 445,395 275,310"/><text x="445" y="302">IS List[B] &gt;</text><text x="445" y="326">List[B + 1]?</text>
    <text class="qd-branch" x="485" y="420">YES</text>
    <path class="qd-line" d="M445 395 V458"/>
    <path class="qd-line" d="M615 310 H700" marker-end="url(#qd-arr)"/><text class="qd-branch" x="642" y="294">NO</text>
    <rect x="700" y="270" width="250" height="58" rx="2"/><text x="825" y="306">T ← List[B]</text>
    <path class="qd-line" d="M825 328 V348"/>
    <rect x="700" y="348" width="250" height="58" rx="2"/><text x="825" y="384">List[B] ← List[B + 1]</text>
    <path class="qd-line" d="M825 406 V426"/>
    <rect x="700" y="426" width="250" height="58" rx="2"/><text x="825" y="462">List[B + 1] ← T</text>
    <path class="qd-line" d="M825 484 V504"/>
    <rect x="700" y="504" width="250" height="58" rx="2"/><text x="825" y="540">A ← TRUE</text>
    <path class="qd-line" d="M700 533 H635 V458 H445" marker-end="url(#qd-arr)"/>
    <rect x="345" y="458" width="200" height="64" rx="2"/><text x="445" y="497">B ← B + 1</text>
    <path class="qd-line" d="M445 522 V565"/>
    <polygon points="445,565 575,635 445,705 315,635"/><text x="445" y="643">IS B = 5?</text>
    <path class="qd-line" d="M315 635 H210 V310 H275" marker-end="url(#qd-arr)"/><text class="qd-branch" x="220" y="616">NO</text>
    <path class="qd-line" d="M445 705 V755"/>
    <polygon points="445,755 575,825 445,895 315,825"/><text x="445" y="833">IS A = TRUE?</text>
    <path class="qd-line" d="M315 825 H120 V149 H295" marker-end="url(#qd-arr)"/><text class="qd-branch" x="150" y="804">YES</text>
    <path class="qd-line" d="M445 895 V930"/><text class="qd-branch" x="465" y="922">NO</text>
    <rect class="qd-term" x="350" y="930" width="190" height="58" rx="29"/><text x="445" y="966">STOP</text>
    <text class="qd-note" x="690" y="600">The NO branch swaps</text><text class="qd-note" x="690" y="624">the adjacent values.</text>
   </g>
  </svg>`,
  "gate-symbols-mj23-22-q2":`<svg viewBox="0 0 900 480" role="img" aria-label="May June 2023 Paper 22 Question 2: left labels AND, OR, NAND and NOT; right symbol choices top to bottom OR, NOT, AND, NOR and NAND">
   <g class="qd-match">
    <text x="125" y="32" class="qd-head">Logic gate</text><text x="625" y="32" class="qd-head">Standard symbol</text>
    <g class="qd-match-label">
     <rect x="25" y="55" width="270" height="72"/><text x="160" y="100">AND</text>
     <rect x="25" y="145" width="270" height="72"/><text x="160" y="190">OR</text>
     <rect x="25" y="235" width="270" height="72"/><text x="160" y="280">NAND</text>
     <rect x="25" y="325" width="270" height="72"/><text x="160" y="370">NOT</text>
    </g>
    <g class="qd-match-symbol">
     <rect x="485" y="48" width="390" height="76"/><rect x="485" y="138" width="390" height="76"/><rect x="485" y="228" width="390" height="76"/><rect x="485" y="318" width="390" height="76"/><rect x="485" y="408" width="390" height="58"/>
     <g transform="translate(0 0)"><path d="M570 78 H635 M570 96 H635 M635 60 Q685 87 635 114 Q705 114 735 87 Q705 60 635 60 M735 87 H795"/></g>
     <g transform="translate(0 90)"><path d="M585 176 L650 176 L710 176"/><path d="M650 149 L715 176 L650 203 Z"/><circle cx="724" cy="176" r="7"/><path d="M731 176 H795"/></g>
     <g transform="translate(0 180)"><path d="M570 258 H620 M570 276 H620 M620 246 H665 A35 32 0 0 1 665 306 H620 Z M700 276 H795"/></g>
     <g transform="translate(0 270)"><path d="M570 348 H635 M570 366 H635 M635 330 Q685 357 635 384 Q705 384 745 357 Q705 330 635 330 M635 330 Q665 357 635 384 M752 357 H795"/><circle cx="752" cy="357" r="7"/></g>
     <g transform="translate(0 360)"><path d="M570 438 H620 M570 451 H620 M620 423 H665 A30 27 0 0 1 665 477 H620 Z M702 450 H795"/><circle cx="690" cy="450" r="7"/></g>
    </g>
   </g>
  </svg>`,
  "flowchart-symbols-on24-22-q3":`<svg viewBox="0 0 920 500" role="img" aria-label="October November 2024 Paper 22 Question 3: four flowchart symbols on the left and five purposes on the right">
   <g class="qd-match">
    <text x="145" y="30" class="qd-head">Flowchart symbol</text><text x="635" y="30" class="qd-head">Purpose</text>
    <g class="qd-flow-symbol">
     <rect x="35" y="50" width="320" height="80"/><rect x="125" y="65" width="130" height="50" fill="none"/><path d="M140 65 V115 M240 65 V115"/>
     <rect x="35" y="150" width="320" height="80" rx="38"/><polygon points="195,240 330,290 195,340 60,290"/><rect x="35" y="350" width="320" height="80"/>
     <text x="195" y="102">Predefined process</text><text x="195" y="202">Terminator</text><text x="195" y="302">Decision</text><text x="195" y="402">Process</text>
    </g>
    <g class="qd-match-label">
     <rect x="510" y="48" width="370" height="70"/><text x="695" y="92">subroutine</text>
     <rect x="510" y="136" width="370" height="70"/><text x="695" y="180">process</text>
     <rect x="510" y="224" width="370" height="70"/><text x="695" y="268">flow</text>
     <rect x="510" y="312" width="370" height="70"/><text x="695" y="356">decision</text>
     <rect x="510" y="400" width="370" height="70"/><text x="695" y="444">terminator</text>
    </g>
   </g>
  </svg>`,
  "gate-symbols-on24-23-q3":`<svg viewBox="0 0 900 480" role="img" aria-label="October November 2024 Paper 23 Question 3: left labels AND, NAND, NOR and XOR; right symbols top to bottom XOR, OR, NOR, NAND and AND">
   <g class="qd-match">
    <text x="125" y="32" class="qd-head">Logic gate</text><text x="625" y="32" class="qd-head">Logic gate symbol</text>
    <g class="qd-match-label">
     <rect x="25" y="55" width="270" height="72"/><text x="160" y="100">AND</text>
     <rect x="25" y="145" width="270" height="72"/><text x="160" y="190">NAND</text>
     <rect x="25" y="235" width="270" height="72"/><text x="160" y="280">NOR</text>
     <rect x="25" y="325" width="270" height="72"/><text x="160" y="370">XOR</text>
    </g>
    <g class="qd-match-symbol">
     <rect x="485" y="48" width="390" height="76"/><rect x="485" y="138" width="390" height="76"/><rect x="485" y="228" width="390" height="76"/><rect x="485" y="318" width="390" height="76"/><rect x="485" y="408" width="390" height="58"/>
     <g transform="translate(0 0)"><path d="M560 60 Q610 87 560 114 M574 60 Q624 87 574 114 Q645 114 690 87 Q645 60 574 60 M690 87 H795"/></g>
     <g transform="translate(0 90)"><path d="M570 168 H625 M570 186 H625 M625 150 Q675 177 625 204 Q695 204 735 177 Q695 150 625 150 M735 177 H795"/></g>
     <g transform="translate(0 180)"><path d="M570 258 H625 M570 276 H625 M625 240 Q675 267 625 294 Q695 294 735 267 Q695 240 625 240 M735 267 H795"/><circle cx="745" cy="267" r="7"/></g>
     <g transform="translate(0 270)"><path d="M570 348 H625 M570 366 H625 M625 330 H665 A30 27 0 0 1 665 384 H625 Z"/><circle cx="680" cy="357" r="7"/><path d="M687 357 H795"/></g>
     <g transform="translate(0 360)"><path d="M570 438 H625 M570 451 H625 M625 423 H665 A30 27 0 0 1 665 477 H625 Z M695 450 H795"/></g>
    </g>
   </g>
  </svg>`,
  "five-by-five-start-grid":`<svg viewBox="0 0 620 390" role="img" aria-label="Five by five grid with starting position Grid 1,1 in the top-left cell">
   <defs><marker id="qd-grid-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#17211d" stroke-width="1.2"/></marker></defs>
   <g class="qd-grid"><rect x="20" y="110" width="175" height="82" rx="2"/><text x="107" y="144">Start</text><text x="107" y="173">Grid[1,1]</text>
    <path d="M195 151 H240" class="qd-line" marker-end="url(#qd-grid-arr)"/>
    <rect x="250" y="40" width="300" height="300" fill="#fff" stroke="#17211d" stroke-width="2"/>
    <rect x="250" y="40" width="60" height="60" fill="#e8eee9"/>
    <path d="M310 40 V340 M370 40 V340 M430 40 V340 M490 40 V340 M250 100 H550 M250 160 H550 M250 220 H550 M250 280 H550" class="qd-gridline"/>
   </g>
  </svg>`
 };
 if(kind==="qr-code-barcode-mj18")return makeQrCodeQuestionSvg();
 const svg=diagrams[kind]||"";
 if(!svg){const supplemental=renderSupplementalQuestionDiagram(kind);if(supplemental)return supplemental;}
 return svg?'<figure class="question-diagram"><figcaption>Source-paper diagram (vector recreation)</figcaption>'+svg+'</figure>':"";
}
function enhanceAttempt(q){
 const box=$("#attemptQuestion"),locked=currentDrill.mode==="timed"&&!currentDrill.review,values=drafts[currentIndex]||(drafts[currentIndex]=[]);
 const code=/pseudocode|program code|SQL|algorithm/i.test(q.text),segments=[];let part=[];
 splitExamBlocks(q.text).forEach(line=>{part.push(line);if(/\[\s*\d+\s*\]/.test(line)){segments.push(part);part=[];}});
 if(part.length)segments.push(part);
 const answerable=segments.filter(p=>/\[\s*\d+\s*\]/.test(p.join(" ")));
 box.innerHTML="";
 segments.forEach((p,n)=>{
  const div=document.createElement("div");div.innerHTML=formatQuestionHtml(p.join("\n"));box.append(div);
  const cells=[...div.querySelectorAll("td")].filter(td=>!td.textContent.trim());
  cells.forEach(td=>{td.innerHTML='<input class="answer-field cell-input" aria-label="Table answer">';});
  const ticks=[...div.querySelectorAll("td")].filter(td=>td.textContent.trim()==="□");
  ticks.forEach(td=>{td.innerHTML='<input type="checkbox" class="answer-field cell-check" aria-label="Tick this query field">';});
  if(n===Number(q.diagramSegment||0)&&q.diagramKind){
   const visual=document.createElement("div");visual.innerHTML=renderQuestionDiagram(q.diagramKind);if(visual.firstElementChild)div.append(visual.firstElementChild);
  }
  if(n===Number(q.diagramSegment||0)&&!q.diagramKind&&q.diagramPdf&&Number.isInteger(Number(q.diagramPage))&&Number(q.diagramPage)>0&&/^https:\/\/dynamicpapers\.com\//.test(q.diagramPdf)){
   const link=document.createElement("a");link.className="question-diagram-open";link.href=q.diagramPdf+"#page="+Number(q.diagramPage);link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open original question paper PDF · page "+Number(q.diagramPage)+" ↗";
   div.append(link);
  }
  if(!cells.length&&(answerable.includes(p)||(!answerable.length&&n===segments.length-1))){
   const marks=Number((p.join(" ").match(/\[\s*(\d+)\s*\]/)||[])[1])||Number(q.marks)||2;
   const area=document.createElement("textarea");area.className="answer-field"+(code?" code-answer":"");area.rows=Math.min(10,Math.max(code?5:2,marks+1));area.placeholder="Type your answer";area.setAttribute("aria-label","Your answer");area.spellcheck=!code;div.append(area);
  }
 });
 const reveal=$("#revealMarkScheme"),lock=()=>{reveal.disabled=!currentDrill.review&&!answers[currentIndex]&&!hasAnswer(currentIndex);reveal.title=reveal.disabled?"Type an answer first":"";};
 box.querySelectorAll(".answer-field").forEach((f,k)=>{
  if(f.type==="checkbox"){
   f.checked=values[k]==="✓";f.disabled=!!currentDrill.review;
   f.addEventListener("change",()=>{values[k]=f.checked?"✓":"";lock();persistDrill();});
  }else{
   f.value=values[k]||"";f.readOnly=!!currentDrill.review;
   f.addEventListener("input",()=>{values[k]=f.value;lock();persistDrill();});
   if(code)f.addEventListener("keydown",e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();f.setRangeText("    ",f.selectionStart,f.selectionEnd,"end");f.dispatchEvent(new Event("input"));}});
  }
 });
 lock();
 $("#saveEarnedMark").hidden=true;$("#earnedMarks").addEventListener("input",saveCurrentMark);
 if(locked){reveal.hidden=true;$(".self-marking-panel").hidden=true;$("#markSchemePanel").hidden=true;}
 $("#flagQuestion").textContent=flags[currentIndex]?"Flagged for later":"Come back later";
 $$("[data-goto]").forEach(b=>b.classList.toggle("flagged",!!flags[b.dataset.goto]));
 $("#finishCheck").hidden=true;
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
 const name={home:"Home",skills:"Practise",create:"Build a drill",drills:"My Drills",results:"Past results",analytics:"Progress",review:"Saved questions",attempt:"Drill",revise:"Revise"}[id];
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
$("#cardTopic").innerHTML='<option value="all">All topics</option><option value="p1">Paper 1 (topics 1–6)</option><option value="p2">Paper 2 (topics 7–10)</option>'+topics.map(t=>`<option value="${t.id}">${t.id}. ${t.name}</option>`).join("");
function saveKnown(){try{localStorage.setItem("doomcode-known",JSON.stringify(known));}catch{}}
function inTopic(c){const v=$("#cardTopic").value;return v==="all"||(v==="p1"?c.topic<=6:v==="p2"?c.topic>=7:c.topic===Number(v));}
function buildDeck(){const status=$("#cardStatus").value;deck=cards.filter(c=>inTopic(c)&&(status==="all"||known.includes(c.q)===(status==="known")));cardAt=0;showCard(1);}
function showCard(dir){
 const c=deck[cardAt],el=$("#flashcard");flipped=false;
 el.classList.add("no-flip");el.classList.remove("flipped");
 $("#cardFront").textContent=c?c.q:"No cards in this group. Choose another filter above.";
 $("#cardBack").textContent=c?c.a:"";
 void el.offsetWidth;el.classList.remove("no-flip");
 if(dir)el.animate?.([{opacity:0,transform:"translateX("+dir*40+"px)"},{opacity:1,transform:"none"}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:260,easing:"ease-out"});
 const all=cards.filter(inTopic),done=all.filter(x=>known.includes(x.q)).length;
 $("#cardCount").textContent=(c?`Card ${cardAt+1} of ${deck.length} · ${topics[c.topic-1].name} · `:"")+`${done} of ${all.length} known`;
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
restoreDrill();
showPage(location.hash.slice(1)||"home",false);
