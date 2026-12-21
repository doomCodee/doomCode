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
const currentKey="doomcode-current";
function persistDrill(){try{if(!currentDrill){localStorage.removeItem(currentKey);return;}localStorage.setItem(currentKey,JSON.stringify({drill:{...currentDrill,questions:currentDrill.questions.map(q=>q.id)},currentIndex,answers,earnedMarks}));}catch{}}
function restoreDrill(){try{const s=JSON.parse(localStorage.getItem(currentKey));if(!s)return;const qs=s.drill.questions.map(id=>allQuestions.find(q=>q.id===id)).filter(Boolean);if(!qs.length||qs.length!==s.drill.questions.length)return;currentDrill={...s.drill,questions:qs};currentIndex=s.currentIndex;answers=s.answers;earnedMarks=s.earnedMarks;$("#attemptTitle").textContent=currentDrill.name;$("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";renderAttempt();startClock();}catch{currentDrill=null;}}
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
 $("#resumeDrill").hidden=!currentDrill||id==="attempt";
 $$(".page").forEach(p=>p.classList.remove("active-page"));
 page.classList.add("active-page");
 $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===id));
 closeMobileNav();
 window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 if(id==="analytics")renderAnalytics();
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
  const count=Math.min(30,Math.max(1,Number($("#questionCount").value)||1));
  $("#questionCount").value=count;
  const available=allQuestions.filter(q=>selected.includes(q.topic));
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
 const count=Math.min(30,Math.max(1,Number.isFinite(requested)?Math.floor(requested):10));
 const config={topics:selected,mode:raw.mode==="timed"?"timed":"practice",count,name:String(raw.name||"Untitled drill").trim().slice(0,80)||"Untitled drill",minutes:timeLimit(raw.minutes)};
 const pool=source.filter(q=>selected.includes(Number(q.topic)));
 if(!pool.length){toast("No questions match those settings yet.");return;}
 const seen={};state.attempts.forEach(a=>(a.answers||[]).forEach(x=>seen[x.id]=(seen[x.id]||0)+1));
 const qs=shuffleQuestions(pool).sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0)).slice(0,count);
 if(qs.length<count)toast("Only "+qs.length+" unique questions match this selection.");
 currentDrill={...config,count:qs.length,questions:qs,started:Date.now()};
 currentIndex=0;answers={};earnedMarks={};
 const setup={name:config.name,topics:config.topics,mode:config.mode,count:config.count,minutes:config.minutes};
 if(!raw.ids){state.drills=[setup,...state.drills.filter(d=>JSON.stringify(d)!==JSON.stringify(setup))];saveState();saveDrillCookie();}

 $("#olevelAttemptView").hidden=false;
 $("#finishDrill").style.display="";
  $("#attemptTitle").textContent=currentDrill.name;
 $("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";
 showPage("attempt");renderAttempt();startClock();
}
window.addEventListener("pagehide",()=>{if(currentDrill){saveCurrentMark();persistDrill();}});
function startClock(){
 clearInterval(clock);$("#timer").hidden=currentDrill.mode!=="timed";
 if(currentDrill.mode!=="timed")return;
 const end=currentDrill.end||(currentDrill.end=Date.now()+currentDrill.minutes*60000);persistDrill();
 const tick=()=>{const t=Math.max(0,Math.ceil((end-Date.now())/1000));$("#timer").textContent="Time left "+Math.floor(t/60)+":"+String(t%60).padStart(2,"0");if(!t)finishDrill(true);};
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
 persistDrill();
 const saved=state.saved.includes(q.id);$("#bookmarkQuestion").textContent=saved?"★ Saved":"☆ Save question";
}
$("#bookmarkQuestion").addEventListener("click",()=>{if(!saveCurrentMark())return;const id=currentDrill.questions[currentIndex].id;if(state.saved.includes(id))state.saved=state.saved.filter(x=>x!==id);else state.saved.push(id);const persisted=saveState();renderAttempt();if(persisted)toast(state.saved.includes(id)?"Question saved":"Bookmark removed")});
$("#nextQuestion").addEventListener("click",()=>{if(currentIndex===currentDrill.questions.length-1){finishDrill();return;}if(!saveCurrentMark())return;currentIndex++;renderAttempt();});
$("#finishDrill").addEventListener("click",()=>finishDrill());
function finishDrill(timeUp){
 if(!currentDrill||(!saveCurrentMark()&&timeUp!==true))return;
 clearInterval(clock);
 const total=currentDrill.questions.length,revealed=currentDrill.questions.filter((q,i)=>answers[i]===true).length;
 const answerRecords=currentDrill.questions.map((q,i)=>({id:q.id,revealed:answers[i]===true,awarded:Object.prototype.hasOwnProperty.call(earnedMarks,i)?earnedMarks[i]:null,maxMarks:Math.max(0,Number(q.marks)||0)}));
 const marked=answerRecords.filter(a=>a.awarded!==null),marksAwarded=marked.reduce((n,a)=>n+a.awarded,0),maxMarks=marked.reduce((n,a)=>n+a.maxMarks,0);
 const record={name:currentDrill.name,topics:currentDrill.topics,mode:currentDrill.mode,total,revealed,marked:marked.length,marksAwarded,maxMarks,date:new Date().toISOString(),answers:answerRecords};
 state.attempts.unshift(record);
 const persisted=saveState();currentDrill=null;earnedMarks={};persistDrill();
 toast(persisted?(marked.length?"Drill complete: "+marksAwarded+" / "+maxMarks+" marks recorded":"Drill complete: "+revealed+" / "+total+" mark schemes revealed"):"Drill finished, but this browser could not save the result.");showPage("analytics");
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
function renderDrills(){
 const drills=Array.isArray(state.drills)?state.drills:[];
 if(!drills.length){$("#myDrillsList").innerHTML='<div class="empty-state">No drills created yet. Build your first custom drill to see it here.</div>';return;}
 $("#myDrillsList").innerHTML=drills.map((d,i)=>{
  const selected=Array.isArray(d.topics)?d.topics.map(Number):[];
  const mode=d.mode==="timed"?"timed":"practice";
  const count=Math.min(30,Math.max(1,Number(d.count)||10));
  return `<div class="saved-item"><div><strong>${escapeHtml(d.name||"Untitled drill")}</strong><small>${selected.length} topics · ${mode} mode${mode==="timed"?" ("+timeLimit(d.minutes||10)+" min)":""} · ${count} questions planned</small></div><button type="button" data-restart="${i}">Use this setup</button></div>`;
 }).join("");
 $$("[data-restart]").forEach(b=>b.addEventListener("click",()=>{
  const d=drills[Number(b.dataset.restart)];if(!d)return;
  const selected=Array.isArray(d.topics)?d.topics.map(Number):[];
  $$(".topic-select").forEach(x=>x.checked=selected.includes(Number(x.value)));
  const mode=d.mode==="timed"?"timed":"practice";
  const modeInput=$('input[name="mode"][value="'+mode+'"]');
  if(modeInput)modeInput.checked=true;
  $("#questionCount").value=Math.min(30,Math.max(1,Number(d.count)||10));
  $("#timeLimit").value=timeLimit(d.minutes||10);
  $("#drillName").value=String(d.name||"").slice(0,80);
  $$(".choice-card").forEach(c=>{const input=c.querySelector('input[name="mode"]');if(input)c.classList.toggle("selected",input.checked)});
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
$("#skillSearch").addEventListener("input",()=>{const v=$("#skillSearch").value.toLowerCase();$("#skillTopicGrid").innerHTML=topics.filter(t=>(t.name+" "+t.sub.join(" ")).toLowerCase().includes(v)).map(topicCard).join("")||'<div class="empty-state">No topics match that search.</div>'});
window.addEventListener("popstate",()=>showPage(location.hash.slice(1)||"home",false));
restoreDrill();
showPage(location.hash.slice(1)||"home",false);
