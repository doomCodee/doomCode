/* Screens: Welcome, Create Drill, Analytics, About us, drill summary. */
(function(){
 var DC=window.DC,h=DC.h,add=DC.add,S=DC.S,V=DC.views;
 function chip(label,on,fn,dis){return h('button',{class:'chip'+(dis?' dis':''),'aria-pressed':on?'true':'false',disabled:dis,onclick:fn,text:label})}
 function tile(v,l){return h('div',{class:'tile'},h('b',{text:v}),h('span',{text:l}))}
 function meter(p){return h('div',{class:'meter'},h('i',{style:'width:'+p+'%'}))}
 var NOTIMER={mode:'none',mins:0};
 /* ---------- Welcome ---------- */
 V.practice=function(root){
  var counts=[
   ['O Level / IGCSE · Paper 1',DC.pool({lv:'o',papers:[1]}).length],
   ['O Level / IGCSE · Paper 2',DC.pool({lv:'o',papers:[2]}).length],
   ['AS Level · Paper 1',DC.pool({lv:'a',papers:[1]}).length],
   ['AS Level · Paper 2',DC.pool({lv:'a',papers:[2]}).length],
   ['A2 Level · Paper 3',DC.pool({lv:'a',papers:[3]}).length]
  ];
  var total=counts.reduce(function(a,x){return a+x[1]},0);
  root.append(h('section',{class:'welcome-hero'},
   h('div',{class:'welcome-brand-row'},h('img',{class:'welcome-logo',src:'assets/doomcode-logo-small.png',alt:'doomCode logo'}),
    h('div',{},h('div',{class:'welcome-kicker',text:'CAMBRIDGE COMPUTER SCIENCE'}),
     h('h2',{text:'Welcome to doomCode'}),
     h('p',{class:'welcome-tagline',text:'Where practice becomes progress.'}),
     h('p',{class:'welcome-lead',text:'Build a focused drill, work through real questions, check the mark scheme and track your progress.'}),
     h('div',{class:'welcome-actions'},
      h('button',{class:'btn go',text:'Create a drill  →',onclick:function(){DC.go('drill')}}),
      h('button',{class:'btn',text:'View Analytics',onclick:function(){DC.go('analytics')}}))))));
  root.append(h('section',{class:'welcome-bank-strip'},
   h('div',{},h('b',{text:total.toLocaleString()+' practice cards'}),h('span',{class:'muted',text:' across five question banks'})),
   h('div',{class:'bank-counts'},counts.map(function(x){return h('span',{class:'bank-count',text:x[0]+' · '+x[1]})}))));
  root.append(h('h3',{class:'welcome-section-title',text:'Your study workspace'}));
  var features=[
   ['01','Create focused drills','Choose your level, paper, topics, question count and optional timer.'],
   ['02','Practise one question at a time','Use the question feed, move between questions and zoom in on diagrams or small text.'],
   ['03','Check and self-mark','Reveal the available question-specific mark scheme, then record Correct, Partially correct or Incorrect.'],
   ['04','Review your progress','Explore completed drills, reopen individual questions and retry a full set or one question.']
  ];
  root.append(h('div',{class:'welcome-grid'},features.map(function(f){return h('article',{class:'welcome-card'},h('div',{class:'welcome-card-no',text:f[0]}),h('h3',{text:f[1]}),h('p',{text:f[2]}))})));
  root.append(h('h3',{class:'welcome-section-title',text:'Getting started'}),h('div',{class:'welcome-steps'},
   h('div',{},h('b',{text:'1. Choose your paper'}),h('p',{text:'Open Create Drill and select O Level / IGCSE or A Level, then choose a paper.'})),
   h('div',{},h('b',{text:'2. Pick your topics'}),h('p',{text:'Select one topic or combine several. Set the number of questions and your pace.'})),
   h('div',{},h('b',{text:'3. Attempt, reveal and mark'}),h('p',{text:'Try the question first, reveal its mark scheme, then record how you did.'})),
   h('div',{},h('b',{text:'4. Review and improve'}),h('p',{text:'Use Analytics to revisit a completed drill or retry a single question.'}))));
  root.append(h('div',{class:'welcome-bottom'},h('div',{},h('b',{text:'Ready when you are.'}),h('p',{class:'muted',text:'Your next practice session starts with one click.'})),h('button',{class:'btn go',text:'Start practising  →',onclick:function(){DC.go('drill')}})));
 };
 /* ---------- Create Drill ---------- */
 var DEF={lv:'a',papers:[],topics:[],n:10,order:'random',pool:'all',tm:'none',mins:6};
 function form(){
  if(!S.f){var saved=DC.LS.get('dc2_form',{});S.f=Object.assign({},DEF,saved)}
  if(!Array.isArray(S.f.papers))S.f.papers=[];if(!Array.isArray(S.f.topics))S.f.topics=[];
  S.f.years=[];S.f.series=[];DC.LS.set('dc2_form',S.f);
  if(S.f.lv!=='o'&&S.f.lv!=='a')S.f.lv='a';
  /* A stale O Level preference can otherwise open an empty builder while only A2 P3 is loaded. */
  if(!DC.pool({lv:S.f.lv}).length&&DC.pool({lv:'a'}).length)S.f.lv='a';
  return S.f
 }
 function toF(f){return{lv:f.lv,papers:(f.papers||[]).slice(),topics:(f.topics||[]).slice(),n:f.n||10,order:f.order||'random',pool:f.pool||'all',timer:{mode:f.tm||'none',mins:+f.mins||6}}}
 function tog(a,v){var i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)}
 function save(){DC.LS.set('dc2_form',S.f);DC.rerender()}
 function sel(opts,val,fn,label){var s=h('select',{'aria-label':label,onchange:function(){fn(s.value)}},opts.map(function(o){return h('option',{value:o[0],selected:String(o[0])===String(val),text:o[1]})}));return s}
 function field(l,el){return h('label',{style:'display:flex;flex-direction:column;gap:3px'},h('span',{class:'muted',text:l}),el)}
 function nameBox(cb){var o=h('div',{class:'ov'}),inp=h('input',{type:'text',maxlength:'40',placeholder:'e.g. Floating point and AI',style:'width:100%'});
  function close(){o.remove()}function ok(){var v=inp.value.trim();if(v){close();cb(v)}}inp.onkeydown=function(e){if(e.key==='Enter')ok();if(e.key==='Escape')close()};
  o.append(h('div',{class:'dlg'},h('div',{class:'bar'},h('span',{text:'Save drill'})),h('div',{class:'in'},h('div',{text:'Name this drill:',style:'margin-bottom:8px'}),inp,h('div',{class:'row',style:'justify-content:flex-end;margin-top:12px'},h('button',{class:'btn',text:'Cancel',onclick:close}),h('button',{class:'btn go',text:'Save',onclick:ok})))));
  document.body.appendChild(o);inp.focus()}
 V.drill=function(root){var f=form(),lvQ=DC.pool({lv:f.lv}),bankSummary=[['O Level / IGCSE · Paper 1',DC.pool({lv:'o',papers:[1]}).length],['O Level / IGCSE · Paper 2',DC.pool({lv:'o',papers:[2]}).length],['AS/A Level · Paper 1',DC.pool({lv:'a',papers:[1]}).length],['AS/A Level · Paper 2',DC.pool({lv:'a',papers:[2]}).length],['A2 · Paper 3',DC.pool({lv:'a',papers:[3]}).length]];
  var levelSummary=f.lv==='o'?'O Level / IGCSE · '+lvQ.length+' practice items': 'AS/A Level · '+lvQ.length+' practice items';
  root.classList.add('drill-view');root.append(h('div',{class:'drill-heading'},h('div',{},h('h2',{text:'Create Drill'}),h('p',{class:'sub',text:'Build a focused question set in a few steps. Choose what to practise, set your pace, then start.'})),h('div',{class:'drill-shortcut'},h('span',{class:'availability-dot'}),h('b',{text:lvQ.length+' practice items available'}),h('span',{class:'muted',text:levelSummary}))),h('div',{class:'availability-card'},h('b',{text:'Hosted question banks'}),h('span',{class:'muted',text:bankSummary.map(function(x){return x[0]+': '+x[1]}).join(' · ')}))); 
  var g1=h('fieldset',{class:'gb'},h('legend',{text:'STEP 1 · Choose your level'}),h('div',{class:'row'},chip('O Level / IGCSE (2210 / 0478)',f.lv==='o',function(){Object.assign(S.f,{lv:'o',papers:[],topics:[],years:[],series:[]});save()}),chip('A Level (9618)',f.lv==='a',function(){Object.assign(S.f,{lv:'a',papers:[],topics:[],years:[],series:[]});save()})));
  var P=SYL[f.lv].papers,g2=h('fieldset',{class:'gb'},h('legend',{text:'STEP 2 · Choose paper'}),h('div',{class:'row'},Object.keys(P).map(function(k){var n=lvQ.filter(function(q){return q.paper===+k}).length;
   return chip(P[k].name+' ('+n+')',f.papers.indexOf(+k)>-1,function(){tog(S.f.papers,+k);S.f.topics=[];save()},!n)})));
  var tops=Object.keys(TOP).filter(function(t){return TOP[t][1]===f.lv&&(!f.papers.length||f.papers.indexOf(TOP[t][2])>-1)});
  var g3=h('fieldset',{class:'gb'},h('legend',{text:'STEP 3 · Choose topics'}),h('div',{class:'row'},tops.map(function(t){var n=lvQ.filter(function(q){return q.topic===t}).length;
   return chip(topicLabel(t)+' ('+n+')',f.topics.indexOf(t)>-1,function(){tog(S.f.topics,t);save()},!n)}),h('button',{class:'btn sm',text:'Clear topics',onclick:function(){S.f.topics=[];save()}})));
  var tmEl=f.tm==='none'?null:field(f.tm==='q'?'Minutes per question':'Minutes for the whole drill',h('input',{type:'number',min:'1',max:'300',value:f.mins,style:'width:90px',onchange:function(e){S.f.mins=+e.target.value||6;DC.LS.set('dc2_form',S.f);upd()}}));
  var g5=h('fieldset',{class:'gb'},h('legend',{text:'STEP 4 · Set your drill preferences'}),h('div',{class:'row',style:'gap:14px;align-items:flex-end'},
   field('How many practice cards',sel([[5,'5'],[10,'10'],[15,'15'],[20,'20'],[30,'30'],[50,'50'],['all','All matching']],f.n,function(v){S.f.n=v==='all'?'all':+v;DC.LS.set('dc2_form',S.f);upd()},'Number of questions')),
   field('Order',sel([['random','Random'],['newest','Newest first'],['oldest','Oldest first']],f.order,function(v){S.f.order=v;DC.LS.set('dc2_form',S.f)},'Order')),
   field('Questions from',sel([['all','Everything'],['unseen','Not done yet'],['missed','Ones I missed or only half got'],['flagged','Flagged']],f.pool,function(v){S.f.pool=v;DC.LS.set('dc2_form',S.f);upd()},'Question pool')),
   field('Timer',sel([['none','No timer (stopwatch)'],['q','Per question'],['all','Whole drill']],f.tm,function(v){S.f.tm=v;save()},'Timer')),tmEl),
   h('p',{class:'muted',style:'margin:8px 0 0',text:'Pace guide: the real papers allow about 1.2 to 1.4 minutes per mark. Past-paper questions are usually worth 4 to 8 marks.'}));
  var cnt=h('b',{id:'mc'});
  function upd(){var n=DC.pool(toF(S.f)).length,k=S.f.n==='all'?n:Math.min(n,+S.f.n);cnt.textContent=(n?n+' practice item'+(n===1?'':'s')+' match · drill of '+k:'No practice items match these settings. Try another paper or clear a topic filter.')+(S.f.tm==='q'?' · up to '+DC.fmt(k*S.f.mins*60)+' total':S.f.tm==='all'?' · '+S.f.mins+' min total':'');$('#go').disabled=!n}
  var $=DC.$;
  var foot=h('div',{class:'drill-actions'},h('div',{class:'drill-match'},cnt,h('span',{class:'muted',text:'The matching question count updates as you change filters.'})),h('div',{class:'drill-action-buttons'},h('button',{class:'btn',text:'Save as preset',onclick:function(){nameBox(function(nm){var L=DC.LS.get('dc2_presets',[]);L.push({name:nm,f:JSON.parse(JSON.stringify(S.f))});DC.LS.set('dc2_presets',L);DC.toast('Saved “'+nm+'”');DC.rerender()})}}),
   h('button',{class:'btn go',id:'go',text:'Start drill ▶',onclick:function(){DC.start(toF(S.f),'Custom drill')}})));
  root.append(g1,g2,g3,g5,foot);
  var pre=DC.LS.get('dc2_presets',[]);root.append(h('h3',{text:'My drills'}));
  if(!pre.length)root.append(h('p',{class:'muted',text:'Saved drills appear here so you can run them again in one click.'}));
  pre.forEach(function(p,i){root.append(h('div',{class:'br',style:'grid-template-columns:1fr auto auto'},h('div',{},h('b',{text:p.name}),h('div',{class:'muted',text:(p.f.lv==='o'?'O Level / IGCSE':'A Level')+' · '+(p.f.topics.length?p.f.topics.length+' topics':'all topics')+' · '+(p.f.n==='all'?'all':p.f.n)+' questions'+(p.f.tm!=='none'?' · timed':'')})),
   h('button',{class:'btn sm go',text:'Start',onclick:function(){DC.start(toF(Object.assign({},DEF,p.f)),p.name)}}),h('button',{class:'btn sm',text:'Delete',onclick:function(){pre.splice(i,1);DC.LS.set('dc2_presets',pre);DC.rerender()}})))});
  upd()};
 /* ---------- Analytics ---------- */
 V.analytics=function(root){
  var A=DC.att().filter(function(a){return a.r!=null}),H=DC.LS.get('dc2_hist',[]);
  root.append(h('div',{class:'section-heading'},h('div',{},h('h2',{text:'Analytics'}),h('p',{class:'sub',text:'Your practice history, performance and next steps.'})),
   h('button',{class:'btn go',text:'Create a drill  →',onclick:function(){DC.go('drill')}})));
  if(!A.length&&!H.length){root.append(h('div',{class:'empty-state'},h('div',{class:'empty-icon',text:'↗'}),h('h3',{text:'Your progress starts here'}),h('p',{class:'muted',text:'Complete a drill and mark your questions to see your results here.'}),h('button',{class:'btn go',text:'Create your first drill',onclick:function(){DC.go('drill')}})));return}
  if(A.length){
   var sum=0,secs=0,days={},correct=0,partial=0,incorrect=0;
   A.forEach(function(a){sum+=a.r;secs+=a.s||0;days[new Date(a.ts).toLocaleDateString('en-CA')]=1;if(a.r===1)correct++;else if(a.r===.5)partial++;else if(a.r===0)incorrect++});
   var streak=0,d=new Date();if(!days[d.toLocaleDateString('en-CA')])d=new Date(Date.now()-864e5);while(days[d.toLocaleDateString('en-CA')]){streak++;d=new Date(d.getTime()-864e5)}
   root.append(h('div',{class:'tiles analytics-tiles'},tile(A.length,'Questions marked'),tile(Math.round(100*sum/A.length)+'%','Self-rating average'),tile(correct,'Correct'),tile(partial,'Partially correct'),tile(incorrect,'Incorrect'),tile(Math.round(secs/60)+' min','Practice time'),tile(streak,'Day streak'),tile(H.length,'Drills completed')));
   function group(keyf){var m={};A.forEach(function(a){var k=keyf(a),b=m[k]||(m[k]={n:0,g:0});b.n++;b.g+=a.r});return Object.keys(m).map(function(k){return{k:k,n:m[k].n,p:Math.round(100*m[k].g/m[k].n)}}).sort(function(x,y){return x.p-y.p})}
   root.append(h('h3',{text:'Topics to revisit'}));
   var topics=group(function(a){return a.t});
   if(topics.length)topics.forEach(function(r){var meta=TOP[r.k];root.append(h('div',{class:'analytics-row'},h('div',{},h('b',{text:topicLabel(r.k)}),h('span',{class:'muted',text:r.n+' marked'})),meter(r.p),h('strong',{text:r.p+'%'}),h('button',{class:'btn sm',text:'Practise',onclick:function(){DC.start({lv:meta?meta[1]:'a',topics:[r.k],n:10,order:'random',pool:'all',timer:NOTIMER},topicLabel(r.k))}})))});
   else root.append(h('p',{class:'muted',text:'Topic results will appear after your next marked drill.'}));
  }else root.append(h('div',{class:'note'},'Your completed drills are listed below. Mark questions to build your performance breakdown.'));
  root.append(h('h3',{text:'Completed drills'}),h('p',{class:'sub',text:'Select a drill to open its question list. Retry the full drill or open any question on its own.'}));
  var detail=h('section',{class:'history-review',id:'history-review'});
  function startIds(ids,title,prior){
   if(!ids||!ids.length){DC.toast('This saved drill has no available questions.');return}
   DC.start({ids:ids.slice(),n:'all',order:'oldest',timer:NOTIMER,priorResults:prior||{}},title);
  }
  function resultMap(items){var m={};(items||[]).forEach(function(q){if(q.result!==undefined&&q.result!==null)m[q.id]=q.result});return m}
  function openHistory(x){
   detail.textContent='';
   var items=Array.isArray(x.items)?x.items:[],ids=Array.isArray(x.ids)?x.ids:items.map(function(q){return q.id});
   var prior=resultMap(items),RT={1:'Correct',.5:'Partially correct',0:'Incorrect'};
   detail.append(h('div',{class:'history-detail-head'},h('div',{},h('h3',{text:x.title}),h('p',{class:'muted',text:new Date(x.ts).toLocaleString()+' · '+x.got+' / '+x.n+' points · '+DC.fmt(x.secs||0)})),
    h('div',{class:'row'},h('button',{class:'btn go',text:'Redo entire drill ('+ids.length+')',disabled:!ids.length,onclick:function(){startIds(ids,x.title+' · redo',prior)}}),h('button',{class:'btn sm',text:'Close',onclick:function(){detail.textContent=''}}))));
   if(!items.length){detail.append(h('div',{class:'note',text:'This older drill does not have a saved question list. New drills include question-by-question review.'}));return}
   detail.append(h('div',{class:'history-question-list'},items.map(function(q,i){
    var label=q.label||q.code||('Question '+(i+1)),r=q.result===undefined?null:q.result;
    return h('button',{class:'history-question',type:'button',onclick:function(){var pr={};if(r!==null)pr[q.id]=r;startIds([q.id],'Retry · '+label,pr)}},
     h('span',{class:'history-question-no',text:String(i+1).padStart(2,'0')}),
     h('span',{class:'history-question-main'},h('b',{text:label}),h('span',{class:'muted',text:topicLabel(q.topic)+' · '+(q.code||('Paper '+q.paper))})),
     h('span',{class:'history-question-result',text:r===null?'Not marked':RT[r]}),
     h('span',{class:'history-question-action',text:'Review & retry  →'}));
   })));
  }
  var rows=H.slice(-15).reverse();
  if(!rows.length)root.append(h('p',{class:'muted',text:'Completed drills will appear here.'}));
  else root.append(h('div',{class:'history-list'},rows.map(function(x){return h('article',{class:'history-card'},
   h('div',{class:'history-card-main'},h('b',{text:x.title}),h('span',{class:'muted',text:new Date(x.ts).toLocaleString()})),
   h('div',{class:'history-card-score'},h('strong',{text:x.got+' / '+x.n}),h('span',{class:'muted',text:Math.round(100*x.got/(x.n||1))+'%'})),
   h('span',{class:'muted',text:DC.fmt(x.secs||0)}),h('button',{class:'btn sm go',text:'Review drill',onclick:function(){openHistory(x)}}))})),detail);
  root.append(h('div',{class:'analytics-footer'},h('button',{class:'btn bad sm',text:'Reset analytics',onclick:function(){DC.ask('Reset analytics?','This clears practice marks, completed drills and flags saved in this browser.',[{t:'Cancel'},{t:'Reset',cls:'bad',f:function(){['dc2_att','dc2_hist','dc2_flag'].forEach(function(k){localStorage.removeItem(k)});DC.rerender()}}])}})));
 };
 /* ---------- About ---------- */
 V.about=function(root){
  root.append(h('div',{class:'about-hero'},h('img',{src:'assets/doomcode-logo-small.png',alt:'doomCode logo'}),h('div',{},h('h2',{text:'About doomCode'}),h('p',{class:'about-tagline',text:'Where practice becomes progress.'}),h('p',{class:'sub',text:'A focused place to practise Cambridge Computer Science, learn from mark schemes and build confidence one question at a time.'}))));
  root.append(h('div',{class:'about-grid'},
   h('section',{class:'about-card'},h('h3',{text:'Practise with purpose'}),h('p',{text:'Choose a level, paper and topic, then build a drill that fits your study session. Work through questions at your own pace or use a timer.'})),
   h('section',{class:'about-card'},h('h3',{text:'Learn from every attempt'}),h('p',{text:'Reveal the mark scheme after attempting a question. Mark your work as Correct, Partially correct or Incorrect to keep your progress up to date.'})),
   h('section',{class:'about-card'},h('h3',{text:'Keep your progress close'}),h('p',{text:'Analytics keeps a record of completed drills and individual results on this browser, so you can return to a question whenever you need to.'})),
   h('section',{class:'about-card'},h('h3',{text:'Keyboard shortcuts'}),h('p',{text:'Next: Right arrow or N · Previous: Left arrow or P · Reveal mark scheme: Space or Enter · Mark: 1 Correct, 2 Partial, 3 Incorrect · Flag: F.'}))),
  h('div',{class:'about-note'},h('b',{text:'Your practice stays on this device.'}),h('p',{class:'muted',text:'Your drill history, marks and saved preferences are stored locally in this browser.'})));
  if(DC.CONFIG.repo)root.append(h('p',{},h('a',{href:DC.CONFIG.repo,target:'_blank',rel:'noopener',text:'Send feedback'})));
 };
 /* ---------- Drill summary ---------- */
 V.sum=function(root){var m=S.sum;if(!m){DC.go('practice');return}var pc=Math.round(100*m.got/m.n),RT={1:'Correct',.5:'Partially correct',0:'Incorrect'},correct=0,partial=0,incorrect=0;Object.keys(m.res).forEach(function(k){if(m.res[k]===1)correct++;else if(m.res[k]===.5)partial++;else if(m.res[k]===0)incorrect++});
  var tb=Object.keys(m.byT).filter(function(k){return m.byT[k].n});
  root.append(h('div',{class:'sum'},h('h2',{text:'Drill complete'}),h('p',{class:'sub',text:m.title}),
   h('div',{class:'tiles'},tile(m.got+' / '+m.n,'Self-rating score'),tile(pc+'%','Self-rating average'),tile(correct,'Correct'),tile(partial,'Partially correct'),tile(incorrect,'Incorrect'),tile(DC.fmt(m.total),'Total time'),tile(DC.fmt(m.total/m.n),'Per question')),
   tb.length?h('h3',{text:'By topic'}):null,tb.map(function(k){var b=m.byT[k],p=Math.round(100*b.g/b.n);return h('div',{class:'br',style:'grid-template-columns:minmax(120px,260px) 1fr 70px'},h('b',{text:topicLabel(k)}),meter(p),h('span',{class:'muted',text:p+'%'}))}),
   h('h3',{text:'Questions'}),h('p',{class:'sub',text:'Open any question to review its previous result and retry it on its own, or replay the full drill below.'}),h('table',{},h('tr',{},['#','Question','Topic','Result','Review'].map(function(x){return h('th',{text:x})})),m.items.map(function(q,i){return h('tr',{},h('td',{text:i+1}),h('td',{text:q.sample?'Sample':q.code}),h('td',{text:topicLabel(q.topic)}),h('td',{text:m.res[i]===undefined?'Not marked':RT[m.res[i]]}),h('td',{},h('button',{class:'btn sm go',text:'Review',onclick:function(){var pr={};if(m.res[i]!==undefined)pr[q.id]=m.res[i];DC.start({ids:[q.id],n:'all',order:'oldest',timer:NOTIMER,priorResults:pr},'Retry · '+(q.questionLabel||q.code||('Question '+(i+1))))}})))})),
   h('div',{class:'row',style:'margin-top:16px'},m.miss.length?h('button',{class:'btn go',text:'Retry the '+m.miss.length+' I missed',onclick:function(){DC.start({ids:m.miss,n:'all',order:'random',timer:NOCLOCK()},'Retry missed')}}):null,
    h('button',{class:'btn',text:'Redo entire drill',onclick:function(){var pr={};m.items.forEach(function(q,i){if(m.res[i]!==undefined)pr[q.id]=m.res[i]});DC.start({ids:m.items.map(function(q){return q.id}),n:'all',order:'oldest',timer:NOTIMER,priorResults:pr},m.title+' · redo')}}),h('button',{class:'btn',text:'Create a new drill',onclick:function(){DC.go('drill')}}),h('button',{class:'btn',text:'Analytics',onclick:function(){DC.go('analytics')}}),h('button',{class:'btn',text:'Welcome',onclick:function(){DC.go('practice')}}))))};
 function NOCLOCK(){return NOTIMER}
})();
