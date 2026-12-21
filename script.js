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

const sampleQuestions = [
 {id:"q1",topic:1,sub:"Data storage and compression",difficulty:"Medium",text:"A bitmap image has a resolution of 800 × 600 pixels and a colour depth of 8 bits. What is its uncompressed file size in bytes?",options:["60,000 bytes","480,000 bytes","3,840,000 bytes","4,800,000 bytes"],answer:2,explanation:"800 × 600 × 8 = 3,840,000 bits. Divide by 8 to convert bits to bytes: 480,000 bytes."},
 {id:"q2",topic:2,sub:"Methods of error detection",difficulty:"Easy",text:"Which method can be used to check whether a block of transmitted data has changed?",options:["Checksum","Compression","Encryption","Packet switching"],answer:0,explanation:"A checksum is calculated from the data and checked by the receiver to help detect transmission errors."},
 {id:"q3",topic:3,sub:"Computer architecture",difficulty:"Medium",text:"Which CPU component carries out arithmetic and logical operations?",options:["Control unit","ALU","Cache","Program counter"],answer:1,explanation:"The arithmetic logic unit (ALU) performs arithmetic calculations and logical operations."},
 {id:"q4",topic:4,sub:"Types of software",difficulty:"Easy",text:"Which type of software manages the hardware and provides a platform for applications?",options:["Utility software","Application software","Operating system","Word processor"],answer:2,explanation:"An operating system manages computer resources and provides services for application software."},
 {id:"q5",topic:5,sub:"The internet and the World Wide Web",difficulty:"Medium",text:"What is the main role of a URL?",options:["To identify the location of a resource","To encrypt a file","To allocate an IP address","To compress a web page"],answer:0,explanation:"A URL identifies the address/location of a resource on the internet."},
 {id:"q6",topic:6,sub:"Automated systems",difficulty:"Medium",text:"In an automated control system, what is the purpose of a sensor?",options:["To perform an action","To detect a physical condition","To display the final output","To store the program"],answer:1,explanation:"A sensor measures or detects a physical input, such as temperature or light, and sends data to the control system."},
 {id:"q7",topic:7,sub:"Searching and sorting",difficulty:"Medium",text:"Which search method repeatedly checks the middle item of a sorted list and halves the search area?",options:["Linear search","Bubble sort","Binary search","Insertion sort"],answer:2,explanation:"Binary search checks the middle item of a sorted list and repeatedly halves the remaining search range."},
 {id:"q8",topic:8,sub:"Programming concepts",difficulty:"Easy",text:"Which programming construct is used to choose between alternative paths based on a condition?",options:["Sequence","Selection","Iteration","Declaration"],answer:1,explanation:"Selection uses a condition to decide which path or block of instructions should run."},
 {id:"q9",topic:9,sub:"Database concepts",difficulty:"Medium",text:"What is the purpose of a primary key in a database table?",options:["To uniquely identify each record","To sort every field alphabetically","To encrypt the table","To create a backup"],answer:0,explanation:"A primary key uniquely identifies each record in a table."},
 {id:"q10",topic:10,sub:"Logic gates and symbols",difficulty:"Easy",text:"What is the output of an AND gate when its inputs are 1 and 0?",options:["0","1","10","Undefined"],answer:0,explanation:"An AND gate outputs 1 only when all its inputs are 1. With inputs 1 and 0, the output is 0."}
];

const allQuestions = [...sampleQuestions, ...(window.topicalQuestions || [])];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const storeKey = "doomcode-prototype-v1";
let state = loadState();
let currentDrill = null;
let currentIndex = 0;
let answers = {};
let writtenScores = {};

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

function startDrill(savedConfig){const config=savedConfig||{topics:selectedTopics(),difficulties:selectedDifficulties(),mode:$('input[name="mode"]:checked').value,count:Number($("#questionCount").value)||10,name:$("#drillName").value.trim()||"Untitled drill"};let pool=allQuestions.filter(q=>config.topics.includes(q.topic)&&config.difficulties.includes(q.difficulty));if(!pool.length){toast("No sample questions match those settings yet.");return}const qs=[];while(qs.length<Math.min(config.count,30)){qs.push(...pool)}currentDrill={...config,questions:qs.slice(0,Math.min(config.count,30)),started:Date.now()};currentIndex=0;answers={};writtenScores={};$("#attemptTitle").textContent=currentDrill.name;$("#attemptKicker").textContent=currentDrill.mode==="timed"?"TIMED DRILL":"PRACTICE DRILL";showPage("attempt");renderAttempt()}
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
function finishDrill(){if(!currentDrill)return;const total=currentDrill.questions.length,correct=currentDrill.questions.filter((q,i)=>q.type==="written"?Number(writtenScores[i])===q.marks:answers[i]===q.answer).length;const record={name:currentDrill.name,topics:currentDrill.topics,mode:currentDrill.mode,total,correct,accuracy:Math.round(correct/total*100),date:new Date().toISOString(),answers:currentDrill.questions.map((q,i)=>({id:q.id,answer:answers[i]??null,marksAwarded:writtenScores[i]??null,correct:q.type==="written"?Number(writtenScores[i])===q.marks:answers[i]===q.answer}))};state.attempts.unshift(record);state.drills.unshift({name:currentDrill.name,topics:currentDrill.topics,difficulties:currentDrill.difficulties,mode:currentDrill.mode,count:currentDrill.count});currentDrill.questions.forEach((q,i)=>{if(answers[i]!==undefined&&answers[i]!==q.answer&&!state.saved.includes(q.id))state.saved.push(q.id)});saveState();currentDrill=null;toast(`Drill complete: ${correct}/${total} correct`);showPage("analytics")}
function renderAnalytics(){const attempted=state.attempts.reduce((n,a)=>n+a.total,0),correct=state.attempts.reduce((n,a)=>n+a.correct,0),accuracy=attempted?Math.round(correct/attempted*100):0;$("#analyticsStats").innerHTML=[["Questions attempted",attempted],["Overall accuracy",accuracy+"%"],["Completed drills",state.attempts.length]].map(x=>`<div class="analytics-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");$("#analyticsTopics").innerHTML=topics.map(t=>{const qs=allQuestions.filter(q=>q.topic===t.id);let tries=0,hits=0;state.attempts.forEach(a=>a.answers.forEach(ans=>{if(qs.some(q=>q.id===ans.id)){tries++;if(ans.correct)hits++}}));const pct=tries?Math.round(hits/tries*100):0;return `<div class="analytics-topic"><span>${t.name}</span><div class="bar-track"><span style="width:${pct}%"></span></div><b>${tries?pct+"%":"—"}</b></div>`}).join("")}
function renderDrills(){if(!state.drills.length){$("#myDrillsList").innerHTML='<div class="empty-state">No drills created yet. Build your first custom drill to see it here.</div>';return}$("#myDrillsList").innerHTML=state.drills.map((d,i)=>`<div class="saved-item"><div><strong>${escapeHtml(d.name)}</strong><small>${d.topics.length} topics · ${d.mode} mode · ${d.count} questions planned</small></div><button data-restart="${i}">Use this setup</button></div>`).join("");$$("[data-restart]").forEach(b=>b.addEventListener("click",()=>{const d=state.drills[Number(b.dataset.restart)];$$(".topic-select").forEach(x=>x.checked=d.topics.includes(Number(x.value)));$$(".difficulty-row input").forEach(x=>x.checked=d.difficulties.includes(x.value));$('input[name="mode"][value="'+d.mode+'"]').checked=true;$("#questionCount").value=d.count;$("#drillName").value=d.name;$$('.choice-card').forEach(c=>{const i=c.querySelector('input[name="mode"]');if(i)c.classList.toggle("selected",i.checked)});updateSummary();showPage("create")}))}
function renderReview(){const qs=allQuestions.filter(q=>state.saved.includes(q.id));if(!qs.length){$("#reviewList").innerHTML='<div class="empty-state">No saved questions yet. Save a question during a drill or answer incorrectly to collect it here.</div>';return}$("#reviewList").innerHTML=qs.map(q=>`<div class="saved-item"><div><strong>${escapeHtml(q.text)}</strong><small>${topics.find(t=>t.id===q.topic).name} · ${q.difficulty}</small></div><button data-remove="${q.id}">Remove</button></div>`).join("");$$("[data-remove]").forEach(b=>b.addEventListener("click",()=>{state.saved=state.saved.filter(x=>x!==b.dataset.remove);saveState();renderReview()}))}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#skillSearch").addEventListener("input",()=>{const v=$("#skillSearch").value.toLowerCase();$("#skillTopicGrid").innerHTML=topics.filter(t=>(t.name+" "+t.sub.join(" ")).toLowerCase().includes(v)).map(topicCard).join("")});
