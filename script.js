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

$$("[data-preview-answer]").forEach(b=>b.addEventListener("click",()=>{const correct=b.dataset.previewAnswer==="C";$$("[data-preview-answer]").forEach(x=>x.classList.remove("chosen","correct","wrong"));b.classList.add(correct?"correct":"wrong");$("#previewFeedback").textContent=correct?"Correct — 480,000 bytes.":"Not quite. Try converting bits to bytes by dividing by 8.";if(correct)toast("Nice work — sample answer correct.")}));

function renderDrillTopics(){ $("#drillTopicList").innerHTML=topics.map(t=>`<label class="topic-check-card"><input type="checkbox" class="topic-select" value="${t.id}"><span><strong>${t.id}. ${t.name}</strong><small>${t.sub.join(" · ")}</small></span></label>`).join("");$$(".topic-select").forEach(x=>x.addEventListener("change",updateSummary))}
renderDrillTopics();
function selectedTopics(){return $$(".topic-select:checked").map(x=>Number(x.value))}
function selectedDifficulties(){return $$(".difficulty-row input:checked").map(x=>x.value)}
function updateSummary(){const selected=selectedTopics(),diff=selectedDifficulties();$("#summaryTopics").textContent=selected.length+" selected";$("#summaryDifficulty").textContent=diff.length+" selected";$("#summaryMode").textContent=$('input[name="mode"]:checked').value==="timed"?"Timed":"Practice";const count=Math.min(30,Math.max(1,Number($("#questionCount").value)||1));$("#questionCount").value=count;const available=allQuestions.filter(q=>selected.includes(q.topic)&&diff.includes(q.difficulty));$("#matchCount").textContent=selected.length?`${available.length} questions currently available for this selection`:"Choose at least one topic to configure your drill.";$("#startDrill").disabled=!selected.length||!diff.length||!available.length}
$$('input[name="mode"]').forEach(x=>x.addEventListener("change",()=>{ $$('.choice-card').forEach(c=>{const i=c.querySelector("input");if(i?.name==="mode")c.classList.toggle("selected",i.checked)});updateSummary()}));
$$(".difficulty-row input").forEach(x=>x.addEventListener("change",updateSummary));
$("#questionCount").addEventListener("change",updateSummary);
$("#toggleAllTopics").addEventListener("click",()=>{const all=$$(".topic-select"),select=all.some(x=>!x.checked);all.forEach(x=>x.checked=select);$("#toggleAllTopics").textContent=select?"Deselect all":"Select all";updateSummary()});
function selectTopic(id){$$(".topic-select").forEach(x=>x.checked=Number(x.value)===id);updateSummary();$("#page-create").scrollIntoView({behavior:"smooth"})}
updateSummary();

function startDrill(savedConfig){const config=savedConfig||{topics:selectedTopics(),difficulties:selectedDifficulties(),mode:$('input[name="mode"]:checked').value,count:Number($("#questionCount").value)||10,name:$("#drillName").value.trim()||"Untitled drill"};let pool=allQuestions.filter(q=>config.topics.includes(q.topic)&&config.difficulties.includes(q.difficulty));if(!pool.length){toast("No questions match those settings yet.");return}const qs=[...pool].sort(()=>Math.random()-.5).slice(0,Math.min(config.count,30));if(qs.length<config.count)toast(`Only ${qs.length} unique questions match this selection.`);currentDrill={...config,count:qs.length,questions:qs,started:Date.now()};currentIndex=0;answers={};$("#attemptTitle").textContent=currentDrill.name;$("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";showPage("attempt");renderAttempt()}
$("#startDrill").addEventListener("click",()=>startDrill());
function renderAttempt(){
 const q=currentDrill.questions[currentIndex],topic=topics.find(t=>t.id===q.topic);
 $("#attemptProgress").textContent=`Question ${currentIndex+1} of ${currentDrill.questions.length}`;
 $("#attemptTopic").textContent=topic.name.toUpperCase()+" · "+q.sub.toUpperCase();
 $("#attemptDifficulty").textContent=q.difficulty.toUpperCase();
 $("#attemptQuestion").textContent=q.text;
 $("#answerFeedback").textContent="";
 if(q.type==="written"){
   $("#attemptAnswers").innerHTML=`<div class="written-question"><label class="field-label" for="writtenResponse">Your answer</label><textarea id="writtenResponse" class="written-response" placeholder="Write your answer here…">${escapeHtml(answers[currentIndex]||"")}</textarea><div class="markscheme-actions"><button class="btn btn-outline" type="button" id="revealMarkScheme">Show mark scheme</button><span>${q.marks} marks available</span></div><div class="markscheme-panel" id="markSchemePanel" hidden><strong>Official mark scheme</strong><p>${escapeHtml(q.markScheme)}</p></div><label class="field-label" for="writtenScore">Your score after checking the mark scheme (out of ${q.marks})</label><input id="writtenScore" class="number-input written-score" type="number" min="0" max="${q.marks}" step="1" placeholder="Marks awarded" value="${writtenScores[currentIndex]??""}"><div class="source-links"><span>${escapeHtml(q.paper)}</span><a href="${q.sourceQuestion}" target="_blank" rel="noopener">Question paper ↗</a><a href="${q.sourceMarkScheme}" target="_blank" rel="noopener">Source mark scheme ↗</a></div></div>`;
   $("#revealMarkScheme").addEventListener("click",()=>{const panel=$("#markSchemePanel");panel.hidden=!panel.hidden;$("#revealMarkScheme").textContent=panel.hidden?"Show mark scheme":"Hide mark scheme"});
   $("#writtenResponse").addEventListener("input",e=>{answers[currentIndex]=e.target.value});
   $("#writtenScore").addEventListener("input",e=>{writtenScores[currentIndex]=e.target.value===""?undefined:Math.min(q.marks,Math.max(0,Number(e.target.value)))});
 } else {
   $("#attemptAnswers").innerHTML=q.options.map((a,i)=>`<button class="answer-option ${answers[currentIndex]===i?"selected":""}" data-answer="${i}"><b>${"ABCD"[i]}.</b> ${a}</button>`).join("");
   if(answers[currentIndex]!==undefined)showFeedback(q,answers[currentIndex]);
   $("[data-answer]").forEach(b=>b.addEventListener("click",()=>{answers[currentIndex]=Number(b.dataset.answer);renderAttempt()}));
 }
 $("#questionNav").innerHTML=currentDrill.questions.map((q,i)=>`<button class="${i===currentIndex?"current":""} ${answers[i]!==undefined?"answered":""}" data-goto="${i}">${i+1}</button>`).join("");
 $("[data-goto]").forEach(b=>b.addEventListener("click",()=>{currentIndex=Number(b.dataset.goto);renderAttempt()}));
 $("#nextQuestion").textContent=currentIndex===currentDrill.questions.length-1?"Finish drill →":"Next question →";
 const saved=state.saved.includes(q.id);$("#bookmarkQuestion").textContent=saved?"★ Saved":"☆ Save question";
}
function showFeedback(q,answer){const correct=answer===q.answer;$("#answerFeedback").textContent=(correct?"Correct. ":"Not quite. ")+q.explanation;$$("[data-answer]").forEach((b,i)=>{b.classList.toggle("correct",i===q.answer);if(i===answer&&!correct)b.classList.add("incorrect")})}
$("#nextQuestion").addEventListener("click",()=>{const q=currentDrill.questions[currentIndex];if(q.type==="written"){const response=$("#writtenResponse").value.trim(),score=$("#writtenScore").value;if(!response){toast("Write your answer before continuing.");return}if(score===""){toast("Reveal the mark scheme and enter your self-awarded mark first.");return}answers[currentIndex]=response;writtenScores[currentIndex]=Math.min(q.marks,Math.max(0,Number(score)));}else if(answers[currentIndex]===undefined){toast("Choose an answer first.");return}if(currentIndex<currentDrill.questions.length-1){currentIndex++;renderAttempt()}else finishDrill()});
$("#bookmarkQuestion").addEventListener("click",()=>{const id=currentDrill.questions[currentIndex].id;if(state.saved.includes(id))state.saved=state.saved.filter(x=>x!==id);else state.saved.push(id);saveState();renderAttempt();toast(state.saved.includes(id)?"Question saved":"Bookmark removed")});
$("#finishDrill").addEventListener("click",finishDrill);
function finishDrill(){
 if(!currentDrill)return;
 const total=currentDrill.questions.length,revealed=currentDrill.questions.filter((q,i)=>answers[i]===true).length;
 const record={name:currentDrill.name,topics:currentDrill.topics,mode:currentDrill.mode,total,revealed,date:new Date().toISOString(),answers:currentDrill.questions.map((q,i)=>({id:q.id,revealed:answers[i]===true}))};
 state.attempts.unshift(record);
 state.drills.unshift({name:currentDrill.name,topics:currentDrill.topics,difficulties:currentDrill.difficulties,mode:currentDrill.mode,count:currentDrill.count});
 saveState();currentDrill=null;toast(`Drill complete: ${revealed}/${total} mark schemes revealed`);showPage("analytics");
}
function renderAnalytics(){
 const attempted=state.attempts.reduce((n,a)=>n+a.total,0),revealed=state.attempts.reduce((n,a)=>n+(a.revealed||0),0);
 $("#analyticsStats").innerHTML=[["Questions reviewed",attempted],["Mark schemes revealed",revealed],["Completed drills",state.attempts.length]].map(x=>`<div class="analytics-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
 $("#analyticsTopics").innerHTML=topics.map(t=>{
   const qs=allQuestions.filter(q=>q.topic===t.id);let tries=0,opens=0;
   state.attempts.forEach(a=>(a.answers||[]).forEach(ans=>{if(qs.some(q=>q.id===ans.id)){tries++;if(ans.revealed)opens++}}));
   const pct=tries?Math.round(opens/tries*100):0;
   return `<div class="analytics-topic"><span>${t.name}</span><div class="bar-track"><span style="width:${pct}%"></span></div><b>${tries?pct+"%":"—"}</b></div>`;
 }).join("");
}
function renderDrills(){if(!state.drills.length){$("#myDrillsList").innerHTML='<div class="empty-state">No drills created yet. Build your first custom drill to see it here.</div>';return}$("#myDrillsList").innerHTML=state.drills.map((d,i)=>`<div class="saved-item"><div><strong>${escapeHtml(d.name)}</strong><small>${d.topics.length} topics · ${d.mode} mode · ${d.count} questions planned</small></div><button data-restart="${i}">Use this setup</button></div>`).join("");$$("[data-restart]").forEach(b=>b.addEventListener("click",()=>{const d=state.drills[Number(b.dataset.restart)];$$(".topic-select").forEach(x=>x.checked=d.topics.includes(Number(x.value)));$$(".difficulty-row input").forEach(x=>x.checked=d.difficulties.includes(x.value));$('input[name="mode"][value="'+d.mode+'"]').checked=true;$("#questionCount").value=d.count;$("#drillName").value=d.name;$$('.choice-card').forEach(c=>{const i=c.querySelector('input[name="mode"]');if(i)c.classList.toggle("selected",i.checked)});updateSummary();showPage("create")}))}
function renderReview(){const qs=allQuestions.filter(q=>state.saved.includes(q.id));if(!qs.length){$("#reviewList").innerHTML='<div class="empty-state">No saved questions yet. Save a question during a drill or answer incorrectly to collect it here.</div>';return}$("#reviewList").innerHTML=qs.map(q=>`<div class="saved-item"><div><strong>${escapeHtml(q.text)}</strong><small>${topics.find(t=>t.id===q.topic).name} · ${q.difficulty}</small></div><button data-remove="${q.id}">Remove</button></div>`).join("");$$("[data-remove]").forEach(b=>b.addEventListener("click",()=>{state.saved=state.saved.filter(x=>x!==b.dataset.remove);saveState();renderReview()}))}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#skillSearch").addEventListener("input",()=>{const v=$("#skillSearch").value.toLowerCase();$("#skillTopicGrid").innerHTML=topics.filter(t=>(t.name+" "+t.sub.join(" ")).toLowerCase().includes(v)).map(topicCard).join("")});
