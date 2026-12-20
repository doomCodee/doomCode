/* Screens: Practice, Create Drill, Analytics, Library, About us, drill summary. */
(function(){
 var DC=window.DC,h=DC.h,add=DC.add,S=DC.S,V=DC.views;
 function chip(label,on,fn,dis){return h('button',{class:'chip'+(dis?' dis':''),'aria-pressed':!!on,disabled:dis,onclick:fn,text:label})}
 function tile(v,l){return h('div',{class:'tile'},h('b',{text:v}),h('span',{text:l}))}
 function meter(p){return h('div',{class:'meter'},h('i',{style:'width:'+p+'%'}))}
 var NOTIMER={mode:'none',mins:0};
 /* ---------- Practice ---------- */
 V.practice=function(root){var real=DC.real(),lv=S.plv||(real.some(function(q){return q.lv==='a'})?'a':real.some(function(q){return q.lv==='o'})?'o':'a');S.plv=lv;
  var acc={};DC.att().forEach(function(a){if(a.r==null)return;var b=acc[a.t]||(acc[a.t]={n:0,g:0});b.n++;b.g+=a.r});
  var missed=DC.pool({lv:lv,pool:'missed'}).length,flagged=DC.pool({lv:lv,pool:'flagged'}).length;
  root.append(h('h2',{text:'Practice'}),h('p',{class:'sub',text:'Pick a topic for a quick 10-question drill. Answer each question on paper, reveal the mark scheme, then mark yourself honestly.'}));
  if(!real.length)root.append(h('div',{class:'note'},'You are using the sample questions. ',h('b',{text:'Import your own topical PDFs'}),' to unlock real past-paper questions. ',h('button',{class:'btn sm',text:'Open Library',onclick:function(){DC.go('library')}})));
  root.append(h('div',{class:'row',style:'margin-bottom:6px'},chip('O Level / IGCSE',lv==='o',function(){S.plv='o';DC.rerender()}),chip('A Level',lv==='a',function(){S.plv='a';DC.rerender()}),h('span',{class:'grow'}),
   h('button',{class:'btn go',text:'Mixed drill (10)',onclick:function(){DC.start({lv:lv,n:10,order:'random',pool:'all',timer:NOTIMER},'Mixed drill')}}),
   h('button',{class:'btn',disabled:!missed,text:'Redo missed ('+missed+')',onclick:function(){DC.start({lv:lv,n:10,order:'random',pool:'missed',timer:NOTIMER},'Missed questions')}}),
   h('button',{class:'btn',disabled:!flagged,text:'Flagged ('+flagged+')',onclick:function(){DC.start({lv:lv,n:10,order:'random',pool:'flagged',timer:NOTIMER},'Flagged questions')}})));
  var P=SYL[lv].papers;
  Object.keys(P).forEach(function(k){var p=+k,tops=Object.keys(TOP).filter(function(t){return TOP[t][1]===lv&&TOP[t][2]===p}),cnt=S.bank.filter(function(q){return q.lv===lv&&q.paper===p}).length;
   root.append(h('h3',{text:P[p].name+' · '+P[p].mins+' min · '+P[p].marks+' marks'}));
   if(!tops.length){root.append(h('p',{class:'muted',text:'This is the practical paper. You write programs on a computer, so it has no question cards here.'}));return}
   var g=h('div',{class:'grid'});tops.forEach(function(t){var n=S.bank.filter(function(q){return q.topic===t}).length,b=acc[t],pc=b?Math.round(100*b.g/b.n):0;
    g.appendChild(h('button',{class:'tc',disabled:!n,onclick:function(){DC.start({lv:lv,topics:[t],n:10,order:'random',pool:'all',timer:NOTIMER},topicLabel(t))}},
     h('b',{text:topicLabel(t)}),h('span',{class:'muted',text:n?n+' question'+(n>1?'s':'')+(b?' · '+pc+'% marked right':''):'No questions yet'}),meter(b?pc:0)))});
   root.append(g)})};
 /* ---------- Create Drill ---------- */
 var DEF={lv:'a',papers:[],topics:[],years:[],series:[],n:10,order:'random',pool:'all',tm:'none',mins:6};
 function form(){if(!S.f)S.f=Object.assign({},DEF,DC.LS.get('dc2_form',{}));return S.f}
 function toF(f){return{lv:f.lv,papers:f.papers,topics:f.topics,years:f.years,series:f.series,n:f.n,order:f.order,pool:f.pool,timer:{mode:f.tm,mins:+f.mins||6}}}
 function tog(a,v){var i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)}
 function save(){DC.LS.set('dc2_form',S.f);DC.rerender()}
 function sel(opts,val,fn,label){var s=h('select',{'aria-label':label,onchange:function(){fn(s.value)}},opts.map(function(o){return h('option',{value:o[0],selected:String(o[0])===String(val),text:o[1]})}));return s}
 function field(l,el){return h('label',{style:'display:flex;flex-direction:column;gap:3px'},h('span',{class:'muted',text:l}),el)}
 function nameBox(cb){var o=h('div',{class:'ov'}),inp=h('input',{type:'text',maxlength:'40',placeholder:'e.g. Floating point and AI',style:'width:100%'});
  function close(){o.remove()}function ok(){var v=inp.value.trim();if(v){close();cb(v)}}inp.onkeydown=function(e){if(e.key==='Enter')ok();if(e.key==='Escape')close()};
  o.append(h('div',{class:'dlg'},h('div',{class:'bar'},h('span',{text:'Save drill'})),h('div',{class:'in'},h('div',{text:'Name this drill:',style:'margin-bottom:8px'}),inp,h('div',{class:'row',style:'justify-content:flex-end;margin-top:12px'},h('button',{class:'btn',text:'Cancel',onclick:close}),h('button',{class:'btn go',text:'Save',onclick:ok})))));
  document.body.appendChild(o);inp.focus()}
 V.drill=function(root){var f=form(),lvQ=DC.pool({lv:f.lv});
  root.append(h('h2',{text:'Create Drill'}),h('p',{class:'sub',text:'Build a custom set of questions: choose level, paper, topics, how many, in what order, and whether to run against the clock.'}));
  var g1=h('fieldset',{class:'gb'},h('legend',{text:'1 · Level'}),h('div',{class:'row'},chip('O Level / IGCSE (2210 / 0478)',f.lv==='o',function(){Object.assign(S.f,{lv:'o',papers:[],topics:[],years:[],series:[]});save()}),chip('A Level (9618)',f.lv==='a',function(){Object.assign(S.f,{lv:'a',papers:[],topics:[],years:[],series:[]});save()})));
  var P=SYL[f.lv].papers,g2=h('fieldset',{class:'gb'},h('legend',{text:'2 · Paper (leave empty for all)'}),h('div',{class:'row'},Object.keys(P).map(function(k){var n=lvQ.filter(function(q){return q.paper===+k}).length;
   return chip(P[k].name+' ('+n+')',f.papers.indexOf(+k)>-1,function(){tog(S.f.papers,+k);S.f.topics=[];save()},!n)})));
  var tops=Object.keys(TOP).filter(function(t){return TOP[t][1]===f.lv&&(!f.papers.length||f.papers.indexOf(TOP[t][2])>-1)});
  var g3=h('fieldset',{class:'gb'},h('legend',{text:'3 · Topics (leave empty for all)'}),h('div',{class:'row'},tops.map(function(t){var n=lvQ.filter(function(q){return q.topic===t}).length;
   return chip(topicLabel(t)+' ('+n+')',f.topics.indexOf(t)>-1,function(){tog(S.f.topics,t);save()},!n)}),h('button',{class:'btn sm',text:'Clear',onclick:function(){S.f.topics=[];save()}})));
  var yrs=[],ser=[];lvQ.forEach(function(q){if(q.year&&yrs.indexOf(q.year)<0)yrs.push(q.year);if(q.series&&ser.indexOf(q.series)<0)ser.push(q.series)});yrs.sort(function(a,b){return b-a});
  var g4=h('fieldset',{class:'gb'},h('legend',{text:'4 · Exam year and session (leave empty for all)'}),yrs.length?h('div',{class:'row'},yrs.map(function(y){return chip(String(y),f.years.indexOf(y)>-1,function(){tog(S.f.years,y);save()})}),h('span',{class:'muted',text:'|'}),ser.map(function(s){return chip(SERIES[s],f.series.indexOf(s)>-1,function(){tog(S.f.series,s);save()})})):h('span',{class:'muted',text:'Year and session filters appear once you import past-paper PDFs.'}));
  var tmEl=f.tm==='none'?null:field(f.tm==='q'?'Minutes per question':'Minutes for the whole drill',h('input',{type:'number',min:'1',max:'300',value:f.mins,style:'width:90px',onchange:function(e){S.f.mins=+e.target.value||6;DC.LS.set('dc2_form',S.f);upd()}}));
  var g5=h('fieldset',{class:'gb'},h('legend',{text:'5 · Settings'}),h('div',{class:'row',style:'gap:14px;align-items:flex-end'},
   field('How many questions',sel([[5,'5'],[10,'10'],[15,'15'],[20,'20'],[30,'30'],[50,'50'],['all','All matching']],f.n,function(v){S.f.n=v==='all'?'all':+v;DC.LS.set('dc2_form',S.f);upd()},'Number of questions')),
   field('Order',sel([['random','Random'],['newest','Newest first'],['oldest','Oldest first']],f.order,function(v){S.f.order=v;DC.LS.set('dc2_form',S.f)},'Order')),
   field('Questions from',sel([['all','Everything'],['unseen','Not done yet'],['missed','Ones I missed or only half got'],['flagged','Flagged']],f.pool,function(v){S.f.pool=v;DC.LS.set('dc2_form',S.f);upd()},'Question pool')),
   field('Timer',sel([['none','No timer (stopwatch)'],['q','Per question'],['all','Whole drill']],f.tm,function(v){S.f.tm=v;save()},'Timer')),tmEl),
   h('p',{class:'muted',style:'margin:8px 0 0',text:'Pace guide: the real papers allow about 1.2 to 1.4 minutes per mark. Past-paper questions are usually worth 4 to 8 marks.'}));
  var cnt=h('b',{id:'mc'});
  function upd(){var n=DC.pool(toF(S.f)).length,k=S.f.n==='all'?n:Math.min(n,+S.f.n);cnt.textContent=n+' question'+(n===1?'':'s')+' match · drill of '+k+(S.f.tm==='q'?' · up to '+DC.fmt(k*S.f.mins*60)+' total':S.f.tm==='all'?' · '+S.f.mins+' min total':'');$('#go').disabled=!n}
  var $=DC.$;
  var foot=h('div',{class:'row',style:'margin:6px 0 16px'},cnt,h('span',{class:'grow'}),h('button',{class:'btn',text:'Save as preset',onclick:function(){nameBox(function(nm){var L=DC.LS.get('dc2_presets',[]);L.push({name:nm,f:JSON.parse(JSON.stringify(S.f))});DC.LS.set('dc2_presets',L);DC.toast('Saved “'+nm+'”');DC.rerender()})}}),
   h('button',{class:'btn go',id:'go',text:'Start drill ▶',onclick:function(){DC.start(toF(S.f),'Custom drill')}}));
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
 /* ---------- Library ---------- */
 function importFiles(files){if(!files.length||S.busy)return;S.busy=true;S.log=[];
  var io={log:function(m){S.log.push(m);var l=DC.$('#lg');if(l){l.textContent=S.log.join('\n');l.scrollTop=1e9}},status:function(m){S.status=m;var s=DC.$('#st');if(s)s.textContent=m}};
  IMP.run(files,io).then(function(n){io.log('Finished. '+n+' question'+(n===1?'':'s')+' added to your library.');return DC.loadBank()}).then(function(){S.busy=false;DC.rerender()}).catch(function(e){S.busy=false;io.log('Error: '+e.message)})}
 V.library=function(root){var real=DC.real(),srcs={};real.forEach(function(q){var s=srcs[q.src]||(srcs[q.src]={n:0});s.n++});
  root.append(h('h2',{text:'Library'}),h('p',{class:'sub',text:'Import your own topical PDFs. They are read inside your browser and the question images are saved on this device only. Nothing is uploaded.'}),
   h('div',{class:'note'},h('b',{text:'Why import them yourself? '}),'Cambridge past papers, mark schemes and the publishers’ topical workbooks are copyrighted, so this site does not host them. You bring the PDFs you already have, and the site cuts out each question and its mark scheme.'));
  var inp=h('input',{type:'file',id:'file',accept:'application/pdf,.pdf',multiple:true,class:'hid',onchange:function(){importFiles(Array.prototype.slice.call(inp.files))}});
  var supplied=h('button',{class:'btn go',text:'Import supplied A2 Paper 3 · Chapters 13–16',onclick:function(){
   if(S.busy)return;var names=['A2 CS P3 Chapter 13 Topical.pdf','A2 CS P3 Chapter 14 Topical.pdf','A2 CS P3 Chapter 15 Topical.pdf','A2 CS P3 Chapter 16 Topical.pdf'];
   Promise.all(names.map(function(n){return fetch('source-pdfs/'+encodeURIComponent(n)).then(function(r){if(!r.ok)throw Error('Could not load '+n);return r.blob()}).then(function(b){return new File([b],n,{type:'application/pdf'})})})).then(importFiles).catch(function(e){DC.toast('Could not load supplied PDFs: '+e.message)})
  }});
  var drop=h('label',{class:'drop',for:'file'},h('b',{text:'Drop PDFs here, or click to choose'}),h('div',{class:'muted',text:'Automatic extraction currently supports A2 Paper 3 chapter topicals (Chapters 13–20). Other supplied PDFs are included in source-pdfs but need their own layout importer before they can become drill cards.'}));
  drop.ondragover=function(e){e.preventDefault();drop.classList.add('over')};drop.ondragleave=function(){drop.classList.remove('over')};
  drop.ondrop=function(e){e.preventDefault();drop.classList.remove('over');importFiles(Array.prototype.filter.call(e.dataTransfer.files,function(f){return/\.pdf$/i.test(f.name)}))};
  root.append(supplied,drop,inp,h('div',{class:'muted',id:'st',style:'margin:8px 0',text:S.status}),h('div',{class:'log',id:'lg',text:S.log.join('\n')||'Import messages will appear here.'}));
  root.append(h('h3',{text:'Imported PDFs'}));
  var names=Object.keys(srcs);if(!names.length)root.append(h('p',{class:'muted',text:'Nothing imported yet.'}));
  else root.append(h('table',{},h('tr',{},['File','Questions',''].map(function(x){return h('th',{text:x})})),names.map(function(n){return h('tr',{},h('td',{text:n}),h('td',{text:srcs[n].n}),h('td',{},h('button',{class:'btn sm',text:'Remove',onclick:function(){DB.removeSrc(n).then(DC.loadBank).then(DC.rerender)}})))})));
  root.append(h('h3',{text:'Sample questions'}),h('div',{class:'row'},chip('Include the '+SAMPLE.length+' original sample questions',S.sample,function(){S.sample=!S.sample;DC.LS.set('dc2_sample',S.sample);DC.loadBank().then(DC.rerender)}),h('span',{class:'muted',text:'Written for this site, not from Cambridge.'})));
  var st=h('p',{class:'muted',id:'quota'});root.append(h('h3',{text:'Storage'}),st,h('button',{class:'btn bad sm',text:'Delete all imported questions',disabled:!real.length,onclick:function(){DC.ask('Delete imported questions?','This removes everything you imported. Your PDFs are not touched.',[{t:'Cancel'},{t:'Delete',cls:'bad',f:function(){DB.clear().then(DC.loadBank).then(DC.rerender)}}])}}));
  if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){st.textContent='Using '+Math.round(e.usage/1048576)+' MB of about '+Math.round(e.quota/1048576)+' MB available in this browser.'});else st.textContent='Storage details are not available in this browser.'};
 /* ---------- About ---------- */
 V.about=function(root){function sec(t,p){root.append(h('h3',{text:t}),h('p',{class:'sub',style:'max-width:760px',text:p}))}
  root.append(h('h2',{text:'About doomCode Papers'}));
  sec('What it is','A free, no-account practice site for Cambridge O Level, IGCSE and A Level Computer Science. Like a drill bank, you choose topics, how many questions and whether to use a timer, work through real exam-style questions on paper, then reveal the mark scheme and mark yourself.');
  sec('How to use it','1. Open Library and import your topical PDFs (or use the sample questions). 2. Pick a topic in Practice, or build a custom set in Create Drill. 3. Read the question and write your answer on paper. 4. Show the mark scheme and mark yourself honestly. 5. Check Analytics to find your weakest topics, then drill those.');
  sec('Keyboard shortcuts','Right arrow or N: next question · Left arrow or P: previous · Space: show or hide the mark scheme · 1, 2, 3: Got it, Partly, Missed · F: flag a question.');
  sec('Why you import the PDFs yourself','Cambridge past papers and mark schemes belong to Cambridge University Press & Assessment, and topical workbooks belong to their publishers. To respect that, this site contains no exam content. Your PDFs stay on your device, are processed in your browser and are never uploaded.');
  sec('Syllabus reference','Topics and paper structure follow the Cambridge O Level Computer Science 2210 and IGCSE Computer Science 0478 syllabuses for 2026 to 2028 (identical topics, so they share one track here), and the AS & A Level Computer Science 9618 syllabus for 2027 to 2029. Always check the current syllabus for your exam year.');
  sec('Privacy','There are no accounts or trackers. Your marks, drills and imported questions are stored in this browser only. Clearing your browser data removes them.');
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
