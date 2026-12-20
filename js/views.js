/* Screens: Practice, Create Drill, Analytics, About us, drill summary. */
(function(){
 var DC=window.DC,h=DC.h,add=DC.add,S=DC.S,V=DC.views;
 function chip(label,on,fn,dis){return h('button',{class:'chip'+(dis?' dis':''),'aria-pressed':on?'true':'false',disabled:dis,onclick:fn,text:label})}
 function tile(v,l){return h('div',{class:'tile'},h('b',{text:v}),h('span',{text:l}))}
 function meter(p){return h('div',{class:'meter'},h('i',{style:'width:'+p+'%'}))}
 var NOTIMER={mode:'none',mins:0};
 /* ---------- Practice ---------- */
 V.practice=function(root){
  var bank=S.bank||[],hosted=bank.filter(function(q){return !q.sample}),a2=hosted.filter(function(q){return q.lv==='a'&&q.paper===3}).length;
  var marked=DC.att().filter(function(a){return a.r!=null}).length;
  var missed=DC.pool({pool:'missed'}).length,flagged=DC.pool({pool:'flagged'}).length;
  root.append(h('section',{class:'welcome-hero'},
   h('div',{class:'welcome-copy'},h('div',{class:'welcome-kicker',text:'FREE CAMBRIDGE COMPUTER SCIENCE PRACTICE'}),
    h('h2',{text:'Welcome to doomCode.'}),
    h('p',{class:'welcome-lead',text:'Stop scrolling. Start coding. Practise past-paper questions, check your answers, and turn the topics you struggle with into your next drill.'}),
    h('div',{class:'row welcome-actions'},h('button',{class:'btn go welcome-start',text:'Create your first drill  →',onclick:function(){DC.go('drill')}}),h('button',{class:'btn',text:'View my progress',onclick:function(){DC.go('analytics')}}))),
   h('div',{class:'welcome-stamp'},h('div',{class:'welcome-stamp-icon',text:'DC'}),h('b',{text:'Your study space'}),h('span',{text:'No account. No cost. Just practice.'}))));
  root.append(h('div',{class:'welcome-section-title'},h('h3',{text:'What you can do here'}),h('span',{class:'muted',text:'A quick tour of doomCode'})));
  var features=h('div',{class:'welcome-features'});
  [
   ['01','Build a custom drill','Choose your level, paper, topics, question count, order and timer. Save a drill as a preset and reuse it whenever you want.','Create Drill','drill'],
   ['02','Practise one question at a time','Work through the question feed at your own pace. Read the question and write your answer on paper before checking it.','Start practising','drill'],
   ['03','Reveal the mark scheme','Show the mark scheme when you are ready, then mark your attempt as Got it, Partly or Missed. Be honest so your progress stays useful.','How it works','about'],
   ['04','Track your progress','Analytics shows your results, time spent, recent drills and the topics where you may need more practice.','Open Analytics','analytics'],
   ['05','Come back to tricky questions','Flag questions to revisit them later, or build a drill from questions you missed.','Create a drill','drill'],
   ['06','Use keyboard shortcuts','Move between questions, reveal mark schemes and record results without constantly reaching for the mouse. The full shortcut list is in About.','See shortcuts','about']
  ].forEach(function(x){features.appendChild(h('article',{class:'welcome-feature'},h('span',{class:'welcome-number',text:x[0]}),h('h4',{text:x[1]}),h('p',{text:x[2]}),h('button',{class:'welcome-link',text:x[3]+'  →',onclick:function(){DC.go(x[4])}})))});
  root.append(features);
  root.append(h('div',{class:'welcome-bottom'},
   h('div',{class:'welcome-how'},h('h3',{text:'How to get started'}),
    h('ol',{},h('li',{},h('b',{text:'Open Create Drill'}),h('span',{text:'Choose the level and paper, then select the topics you want to work on.'})),
     h('li',{},h('b',{text:'Set your session'}),h('span',{text:'Choose how many questions you want and whether you want a timer.'})),
     h('li',{},h('b',{text:'Answer and self-mark'}),h('span',{text:'Attempt each question first, reveal the mark scheme, then record your result.'})),
     h('li',{},h('b',{text:'Review Analytics'}),h('span',{text:'Use your results to decide what to practise next.'})))),
   h('div',{class:'welcome-status'},h('h3',{text:'Question bank status'}),
    h('div',{class:'welcome-stat'},h('b',{text:String(a2)}),h('span',{text:'A2 Paper 3 question groups currently loaded'})),
    h('p',{text:'This build currently contains A Level Paper 3, Chapters 13–20. O Level / IGCSE and AS Paper 1–2 content is not available yet.'}),
    h('button',{class:'btn',text:'Read more about doomCode',onclick:function(){DC.go('about')}}))));
 };
 /* ---------- Create Drill ---------- */
 var DEF={lv:'a',papers:[],topics:[],years:[],series:[],n:10,order:'random',pool:'all',tm:'none',mins:6};
 function form(){
  if(!S.f){var saved=DC.LS.get('dc2_form',{});S.f=Object.assign({},DEF,saved)}
  if(!Array.isArray(S.f.papers))S.f.papers=[];if(!Array.isArray(S.f.topics))S.f.topics=[];
  if(!Array.isArray(S.f.years))S.f.years=[];if(!Array.isArray(S.f.series))S.f.series=[];
  if(S.f.lv!=='o'&&S.f.lv!=='a')S.f.lv='a';
  /* A stale O Level preference can otherwise open an empty builder while only A2 P3 is loaded. */
  if(!DC.pool({lv:S.f.lv}).length&&DC.pool({lv:'a'}).length)S.f.lv='a';
  return S.f
 }
 function toF(f){return{lv:f.lv,papers:(f.papers||[]).slice(),topics:(f.topics||[]).slice(),years:(f.years||[]).slice(),series:(f.series||[]).slice(),n:f.n||10,order:f.order||'random',pool:f.pool||'all',timer:{mode:f.tm||'none',mins:+f.mins||6}}}
 function tog(a,v){var i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)}
 function save(){DC.LS.set('dc2_form',S.f);DC.rerender()}
 function sel(opts,val,fn,label){var s=h('select',{'aria-label':label,onchange:function(){fn(s.value)}},opts.map(function(o){return h('option',{value:o[0],selected:String(o[0])===String(val),text:o[1]})}));return s}
 function field(l,el){return h('label',{style:'display:flex;flex-direction:column;gap:3px'},h('span',{class:'muted',text:l}),el)}
 function nameBox(cb){var o=h('div',{class:'ov'}),inp=h('input',{type:'text',maxlength:'40',placeholder:'e.g. Floating point and AI',style:'width:100%'});
  function close(){o.remove()}function ok(){var v=inp.value.trim();if(v){close();cb(v)}}inp.onkeydown=function(e){if(e.key==='Enter')ok();if(e.key==='Escape')close()};
  o.append(h('div',{class:'dlg'},h('div',{class:'bar'},h('span',{text:'Save drill'})),h('div',{class:'in'},h('div',{text:'Name this drill:',style:'margin-bottom:8px'}),inp,h('div',{class:'row',style:'justify-content:flex-end;margin-top:12px'},h('button',{class:'btn',text:'Cancel',onclick:close}),h('button',{class:'btn go',text:'Save',onclick:ok})))));
  document.body.appendChild(o);inp.focus()}
 V.drill=function(root){var f=form(),lvQ=DC.pool({lv:f.lv});
  root.append(h('div',{class:'drill-head'},h('div',{},h('h2',{text:'Create Drill'}),h('p',{class:'sub',text:'Build a practice session in a few quick steps. Pick what to practise, set your question count, then start.'})),h('div',{class:'drill-available'},h('b',{text:lvQ.length+' questions available'}),h('span',{text:lvQ.length?'A Level Paper 3 · Chapters 13–20':'No questions loaded for this level yet'}))));
  root.append(h('div',{class:'note drill-note'},h('b',{text:'Question bank status'}),h('span',{text:'This version currently includes A Level Paper 3. O Level / IGCSE and AS Papers 1–2 are not included yet.'})));
  var g1=h('fieldset',{class:'gb drill-step'},h('legend',{text:'1. Choose your level'}),h('div',{class:'row'},chip('O Level / IGCSE (2210 / 0478)',f.lv==='o',function(){Object.assign(S.f,{lv:'o',papers:[],topics:[],years:[],series:[]});save()}),chip('A Level (9618)',f.lv==='a',function(){Object.assign(S.f,{lv:'a',papers:[],topics:[],years:[],series:[]});save()})));
  var P=SYL[f.lv].papers,g2=h('fieldset',{class:'gb drill-step'},h('legend',{text:'2. Choose a paper'}),h('div',{class:'row'},Object.keys(P).map(function(k){var n=lvQ.filter(function(q){return q.paper===+k}).length;
   return chip(P[k].name+' ('+n+')',f.papers.indexOf(+k)>-1,function(){tog(S.f.papers,+k);S.f.topics=[];save()},!n)})));
  var tops=Object.keys(TOP).filter(function(t){return TOP[t][1]===f.lv&&(!f.papers.length||f.papers.indexOf(TOP[t][2])>-1)});
  var g3=h('fieldset',{class:'gb drill-step topics-step'},h('legend',{text:'3. Choose topics'}),h('div',{class:'row'},tops.map(function(t){var n=lvQ.filter(function(q){return q.topic===t}).length;
   return chip(topicLabel(t)+' ('+n+')',f.topics.indexOf(t)>-1,function(){tog(S.f.topics,t);save()},!n)}),h('button',{class:'btn sm clear-topics',text:'Clear topics',onclick:function(){S.f.topics=[];save()}})));
  var yrs=[],ser=[];lvQ.forEach(function(q){if(q.year&&yrs.indexOf(q.year)<0)yrs.push(q.year);if(q.series&&ser.indexOf(q.series)<0)ser.push(q.series)});yrs.sort(function(a,b){return b-a});
  var g4=h('fieldset',{class:'gb drill-step'},h('legend',{text:'4. Filter by year or session (optional)'}),yrs.length?h('div',{class:'row'},yrs.map(function(y){return chip(String(y),f.years.indexOf(y)>-1,function(){tog(S.f.years,y);save()})}),h('span',{class:'muted',text:'|'}),ser.map(function(s){return chip(SERIES[s],f.series.indexOf(s)>-1,function(){tog(S.f.series,s);save()})})):h('span',{class:'muted',text:'Year and session filters appear when exam-session metadata is available.'}));
  var tmEl=f.tm==='none'?null:field(f.tm==='q'?'Minutes per question':'Minutes for the whole drill',h('input',{type:'number',min:'1',max:'300',value:f.mins,style:'width:90px',onchange:function(e){S.f.mins=+e.target.value||6;DC.LS.set('dc2_form',S.f);upd()}}));
  var g5=h('fieldset',{class:'gb drill-step'},h('legend',{text:'5. Set up your drill'}),h('div',{class:'row',style:'gap:14px;align-items:flex-end'},
   field('How many questions',sel([[5,'5'],[10,'10'],[15,'15'],[20,'20'],[30,'30'],[50,'50'],['all','All matching']],f.n,function(v){S.f.n=v==='all'?'all':+v;DC.LS.set('dc2_form',S.f);upd()},'Number of questions')),
   field('Order',sel([['random','Random'],['newest','Newest first'],['oldest','Oldest first']],f.order,function(v){S.f.order=v;DC.LS.set('dc2_form',S.f)},'Order')),
   field('Questions from',sel([['all','Everything'],['unseen','Not done yet'],['missed','Ones I missed or only half got'],['flagged','Flagged']],f.pool,function(v){S.f.pool=v;DC.LS.set('dc2_form',S.f);upd()},'Question pool')),
   field('Timer',sel([['none','No timer (stopwatch)'],['q','Per question'],['all','Whole drill']],f.tm,function(v){S.f.tm=v;save()},'Timer')),tmEl),
   h('p',{class:'muted',style:'margin:8px 0 0',text:'Pace guide: the real papers allow about 1.2 to 1.4 minutes per mark. Past-paper questions are usually worth 4 to 8 marks.'}));
  var cnt=h('b',{id:'mc',class:'match-count'});
  function upd(){var n=DC.pool(toF(S.f)).length,k=S.f.n==='all'?n:Math.min(n,+S.f.n);cnt.textContent=(n?n+' question'+(n===1?'':'s')+' match · drill of '+k:'No questions match these settings. Choose A Level and Paper 3 for the currently loaded bank.')+(S.f.tm==='q'?' · up to '+DC.fmt(k*S.f.mins*60)+' total':S.f.tm==='all'?' · '+S.f.mins+' min total':'');$('#go').disabled=!n}
  var $=DC.$;
  var foot=h('div',{class:'drill-actions'},h('div',{class:'drill-match'},cnt,h('span',{class:'muted',text:'Your drill updates as you change the filters.'})),h('div',{class:'row drill-buttons'},h('button',{class:'btn',text:'Save as preset',onclick:function(){nameBox(function(nm){var L=DC.LS.get('dc2_presets',[]);L.push({name:nm,f:JSON.parse(JSON.stringify(S.f))});DC.LS.set('dc2_presets',L);DC.toast('Saved “'+nm+'”');DC.rerender()})}}),
   h('button',{class:'btn go start-drill',id:'go',text:'Start drill  ▶',onclick:function(){DC.start(toF(S.f),'Custom drill')}})));
  root.append(g1,g2,g3,g4,g5,foot);
  var pre=DC.LS.get('dc2_presets',[]);root.append(h('h3',{text:'My drills'}));
  if(!pre.length)root.append(h('p',{class:'muted',text:'Saved drills appear here so you can run them again in one click.'}));
  pre.forEach(function(p,i){root.append(h('div',{class:'br',style:'grid-template-columns:1fr auto auto'},h('div',{},h('b',{text:p.name}),h('div',{class:'muted',text:(p.f.lv==='o'?'O Level / IGCSE':'A Level')+' · '+(p.f.topics.length?p.f.topics.length+' topics':'all topics')+' · '+(p.f.n==='all'?'all':p.f.n)+' questions'+(p.f.tm!=='none'?' · timed':'')})),
   h('button',{class:'btn sm go',text:'Start',onclick:function(){DC.start(toF(Object.assign({},DEF,p.f)),p.name)}}),h('button',{class:'btn sm',text:'Delete',onclick:function(){pre.splice(i,1);DC.LS.set('dc2_presets',pre);DC.rerender()}})))});
  upd()};
 /* ---------- Analytics ---------- */
 V.analytics=function(root){var A=DC.att().filter(function(a){return a.r!=null}),H=DC.LS.get('dc2_hist',[]);
  root.append(h('h2',{text:'Analytics'}),h('p',{class:'sub',text:'Based on the questions you marked yourself. Honest marking makes this useful.'}));
  if(!A.length){root.append(h('div',{class:'note',text:'No data yet. Finish a drill and your results will appear here.'}),h('button',{class:'btn go',text:'Start practising',onclick:function(){DC.go('practice')}}));return}
  var sum=0,secs=0,days={};A.forEach(function(a){sum+=a.r;secs+=a.s||0;days[new Date(a.ts).toLocaleDateString('en-CA')]=1});
  var streak=0,d=new Date();if(!days[d.toLocaleDateString('en-CA')])d=new Date(Date.now()-864e5);while(days[d.toLocaleDateString('en-CA')]){streak++;d=new Date(d.getTime()-864e5)}
  root.append(h('div',{class:'tiles'},tile(A.length,'Questions marked'),tile(Math.round(100*sum/A.length)+'%','Marked right'),tile(Math.round(secs/60)+' min','Time on questions'),tile(streak,'Day streak'),tile(H.length,'Drills finished')));
  function group(keyf){var m={};A.forEach(function(a){var k=keyf(a),b=m[k]||(m[k]={n:0,g:0});b.n++;b.g+=a.r});return Object.keys(m).map(function(k){return{k:k,n:m[k].n,p:Math.round(100*m[k].g/m[k].n)}}).sort(function(x,y){return x.p-y.p})}
  root.append(h('h3',{text:'Topics, weakest first'}));
  group(function(a){return a.t}).forEach(function(r){root.append(h('div',{class:'br'},h('b',{text:topicLabel(r.k)}),meter(r.p),h('span',{class:'muted',text:r.p+'% · '+r.n+' marked'}),
   h('button',{class:'btn sm go',text:'Drill',onclick:function(){DC.start({lv:TOP[r.k][1],topics:[r.k],n:10,order:'random',pool:'all',timer:NOTIMER},topicLabel(r.k))}})))});
  root.append(h('h3',{text:'Papers'}));
  group(function(a){return a.lv+':'+a.pp}).forEach(function(r){var s=r.k.split(':');root.append(h('div',{class:'br',style:'grid-template-columns:minmax(120px,260px) 1fr 90px'},h('b',{text:SYL[s[0]].papers[s[1]].name.replace(/ ·.*/,'')+' · '+SYL[s[0]].name}),meter(r.p),h('span',{class:'muted',text:r.p+'% · '+r.n})))});
  root.append(h('h3',{text:'Recent drills'}));
  root.append(h('table',{},h('tr',{},['Date','Drill','Score','Time'].map(function(x){return h('th',{text:x})})),H.slice(-8).reverse().map(function(x){return h('tr',{},h('td',{text:new Date(x.ts).toLocaleDateString()}),h('td',{text:x.title}),h('td',{text:x.got+' / '+x.n+' ('+Math.round(100*x.got/x.n)+'%)'}),h('td',{text:DC.fmt(x.secs)}))})));
  root.append(h('p',{},h('button',{class:'btn bad sm',text:'Reset analytics',onclick:function(){DC.ask('Reset analytics?','This deletes your marks, drill history and flags on this device.',[{t:'Cancel'},{t:'Reset',cls:'bad',f:function(){['dc2_att','dc2_hist','dc2_flag'].forEach(function(k){localStorage.removeItem(k)});DC.rerender()}}])}})))};
 /* ---------- About ---------- */
 V.about=function(root){function sec(t,p){root.append(h('h3',{text:t}),h('p',{class:'sub',style:'max-width:760px',text:p}))}
  root.append(h('h2',{text:'About doomCode'}));
  sec('What it is','A free, no-account practice site for Cambridge O Level, IGCSE and A Level Computer Science. Like a drill bank, you choose topics, how many questions and whether to use a timer, work through real exam-style questions on paper, then reveal the mark scheme and mark yourself.');
  sec('How to use it','1. Pick a topic in Practice, or build a custom set in Create Drill. 2. Read the question and write your answer on paper. 3. Show the mark scheme and mark yourself honestly. 4. Check Analytics to find your weakest topics, then drill those.');
  sec('Keyboard shortcuts','Right arrow or N: next question · Left arrow or P: previous · Space: show or hide the mark scheme · 1, 2, 3: Got it, Partly, Missed · F: flag a question.');
  sec('Question bank status','The current public build has 269 A2 Paper 3 question groups from Chapters 13–20, stored as page images. Because the source books are scanned, some question and mark-scheme boundaries still need verification. O Level / IGCSE and AS question banks are not included in this build yet.');
  sec('Syllabus reference','Topics and paper structure follow the Cambridge O Level Computer Science 2210 and IGCSE Computer Science 0478 syllabuses for 2026 to 2028 (identical topics, so they share one track here), and the AS & A Level Computer Science 9618 syllabus for 2027 to 2029. Always check the current syllabus for your exam year.');
  sec('Privacy','There are no accounts or trackers. Your marks and drill history are stored in this browser only. Clearing your browser data removes them.');
  sec('Credits and disclaimer','Built by a student, for students. PDF reading uses Mozilla’s pdf.js (Apache 2.0). Not affiliated with or endorsed by Cambridge University Press & Assessment. The sample questions are original.');
  if(DC.CONFIG.repo)root.append(h('p',{},h('a',{href:DC.CONFIG.repo,target:'_blank',rel:'noopener',text:'Report a problem or suggest a feature'})))};
 /* ---------- Drill summary ---------- */
 V.sum=function(root){var m=S.sum;if(!m){DC.go('practice');return}var pc=Math.round(100*m.got/m.n),RT={1:'Got it',.5:'Partly',0:'Missed'};
  var tb=Object.keys(m.byT).filter(function(k){return m.byT[k].n});
  root.append(h('div',{class:'sum'},h('h2',{text:'Drill complete'}),h('p',{class:'sub',text:m.title}),
   h('div',{class:'tiles'},tile(m.got+' / '+m.n,'Score'),tile(pc+'%','Marked right'),tile(DC.fmt(m.total),'Total time'),tile(DC.fmt(m.total/m.n),'Per question')),
   tb.length?h('h3',{text:'By topic'}):null,tb.map(function(k){var b=m.byT[k],p=Math.round(100*b.g/b.n);return h('div',{class:'br',style:'grid-template-columns:minmax(120px,260px) 1fr 70px'},h('b',{text:topicLabel(k)}),meter(p),h('span',{class:'muted',text:p+'%'}))}),
   h('h3',{text:'Questions'}),h('table',{},h('tr',{},['#','Question','Topic','Result'].map(function(x){return h('th',{text:x})})),m.items.map(function(q,i){return h('tr',{},h('td',{text:i+1}),h('td',{text:q.sample?'Sample':q.code}),h('td',{text:topicLabel(q.topic)}),h('td',{text:m.res[i]===undefined?'Not marked':RT[m.res[i]]}))})),
   h('div',{class:'row',style:'margin-top:16px'},m.miss.length?h('button',{class:'btn go',text:'Retry the '+m.miss.length+' I missed',onclick:function(){DC.start({ids:m.miss,n:'all',order:'random',timer:NOCLOCK()},'Retry missed')}}):null,
    h('button',{class:'btn',text:'Run this drill again',onclick:function(){DC.start(m.f,m.title)}}),h('button',{class:'btn',text:'Create a new drill',onclick:function(){DC.go('drill')}}),h('button',{class:'btn',text:'Analytics',onclick:function(){DC.go('analytics')}}),h('button',{class:'btn',text:'Practice home',onclick:function(){DC.go('practice')}}))))};
 function NOCLOCK(){return NOTIMER}
})();
