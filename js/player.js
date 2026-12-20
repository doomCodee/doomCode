/* Drill player: scrolling feed of questions with Next/Prev, timer, reveal mark scheme, self-marking. */
(function(){
 var DC=window.DC,h=DC.h,add=DC.add,S=DC.S,$=DC.$,tickId=null,ORD={'O/N':3,'M/J':2,'F/M':1,'SP':0,'':0};
 function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
 function newest(a,b){return(b.year-a.year)||(ORD[b.series]-ORD[a.series])||(a.qno-b.qno)}
 DC.start=function(f,title){var list=DC.pool(f);if(!list.length){DC.toast('No questions match those settings.');return}
  list=f.order==='newest'?list.slice().sort(newest):f.order==='oldest'?list.slice().sort(newest).reverse():shuffle(list);
  var n=f.n==='all'?list.length:Math.min(+f.n||10,list.length);
  S.d={f:f,title:title||'Drill',items:list.slice(0,n),cur:0,res:{},rev:{},secs:{},loaded:{},urls:[],paused:false,ended:false,last:Date.now(),t0:Date.now(),aid:'drill-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),flag:DC.flags(),warned:{},timer:f.timer||{mode:'none',mins:0},priorResults:f.priorResults||{}};
  S.tab='play';DC.render()};
 function cleanup(){clearInterval(tickId);tickId=null;var D=S.d;if(D)D.urls.forEach(function(u){URL.revokeObjectURL(u)})}
 function saveAttempts(D){var A=DC.att(),ts=Date.now();D.items.forEach(function(q,i){if(D.res[i]===undefined)return;var row={id:q.id,t:q.topic,lv:q.lv,pp:q.paper,r:D.res[i],s:Math.round(D.secs[i]||0),ts:D.markTs&&D.markTs[i]||ts,aid:D.aid,qi:i,drill:D.title},at=A.findIndex(function(x){return x.aid===D.aid&&x.qi===i});if(at<0)A.push(row);else A[at]=row});DC.LS.set('dc2_att',A.slice(-4000))}
 function updateMarkUI(i){var D=S.d;if(!D)return;var panel=$('#markpanel'+i),hint=$('#markhint'+i),v=D.res[i];if(hint)hint.textContent=v!==undefined?({1:'Saved: Correct',.5:'Saved: Partially correct',0:'Saved: Incorrect'})[v]:!D.rev[i]?'Reveal the mark scheme to unlock self-marking.':'Choose how you did. Your choice is saved automatically.';if(panel)Array.prototype.forEach.call(panel.querySelectorAll('[data-mark]'),function(b){var val=Number(b.getAttribute('data-mark'));b.disabled=!D.rev[i];b.setAttribute('aria-pressed',v===val?'true':'false');b.classList.toggle('selected',v===val)})}
 function markPanel(i){var D=S.d;return h('div',{class:'mark-panel',id:'markpanel'+i},h('div',{class:'mark-panel-head'},h('b',{text:'How did you do?'}),h('span',{class:'muted',id:'markhint'+i,text:'Reveal the mark scheme to unlock self-marking.'})),h('div',{class:'mark-options'},[['Correct',1,'g'],['Partially correct',.5,'p'],['Incorrect',0,'m']].map(function(x){return h('button',{class:'btn mark-choice mk '+x[2],type:'button','data-mark':x[1],'aria-pressed':'false',disabled:true,onclick:function(){mark(i,x[1])},text:x[0]})}))) }
 function textQ(q){var kids=[],parts=q.q.split('```');parts.forEach(function(p,i){if(!p.trim())return;kids.push(i%2?h('pre',{text:p.trim()}):h('span',{text:p.trim()+'\n'}))});
  return h('div',{class:'qs'},kids,h('div',{class:'muted',text:'['+q.marks+(q.marks===1?' mark]':' marks]')}))}
 function textMs(q){return h('div',{},h('div',{class:'msl',text:'Mark scheme · max '+q.marks}),h('ul',{class:'mst'},q.ms.map(function(m){return h('li',{text:m})})))}
 function preview(src,alt){
  var im=h('img',{class:'qimg zoomable',src:src,alt:alt,loading:'lazy',tabindex:'0',role:'button','aria-label':alt+' — open larger view'});
  function open(){
   var scale=1,ov=h('div',{class:'image-viewer',role:'dialog','aria-modal':'true','aria-label':alt}),panel=h('div',{class:'image-viewer-panel'}),tools=h('div',{class:'image-viewer-tools'}),stage=h('div',{class:'image-viewer-stage'}),large=h('img',{src:src,alt:alt,class:'image-viewer-image'});
   function apply(){large.style.transform='scale('+scale+')';large.style.cursor=scale>1?'zoom-out':'zoom-in'}
   tools.append(h('b',{text:alt}),h('span',{class:'grow'}),h('button',{class:'btn sm',text:'−',title:'Zoom out',onclick:function(){scale=Math.max(.5,scale-.2);apply()}}),h('button',{class:'btn sm',text:'100%',title:'Reset zoom',onclick:function(){scale=1;apply()}}),h('button',{class:'btn sm',text:'+',title:'Zoom in',onclick:function(){scale=Math.min(3,scale+.2);apply()}}),h('button',{class:'btn sm',text:'Fullscreen',onclick:function(){if(panel.requestFullscreen)panel.requestFullscreen().catch(function(){})}}),h('button',{class:'btn sm bad',text:'Close',onclick:close}));
   stage.append(large);panel.append(tools,stage);ov.append(panel);document.body.append(ov);apply();
   function key(e){if(e.key==='Escape')close();if(e.key==='+'||e.key==='='){scale=Math.min(3,scale+.2);apply()}if(e.key==='-'){scale=Math.max(.5,scale-.2);apply()}}
   function close(){ov.remove();document.removeEventListener('keydown',key);if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){})}
   ov.addEventListener('click',function(e){if(e.target===ov)close()});large.addEventListener('click',function(){scale=scale>1?1:1.5;apply()});document.addEventListener('keydown',key);
  }
  im.addEventListener('click',open);im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});return im;
 }
 function resultName(v){return v===1?'Correct':v===.5?'Partially correct':v===0?'Incorrect':''}

 function card(q,i){var D=S.d,c=h('div',{class:'qc',id:'c'+i}),fl=h('button',{class:'btn sm',title:'Flag this question to revisit (F)','aria-label':'Flag question',onclick:function(){toggleFlag(i)},text:D.flag[q.id]?'★ Flagged':'☆ Flag'}),msbtn=h('button',{class:'btn sm go ms-toggle',id:'msbtn'+i,onclick:function(){toggleMs(i)},text:'Reveal mark scheme'});
  c.append(h('div',{class:'qh'},h('b',{text:q.questionLabel||('Question '+(i+1))}),h('span',{class:'bdg'+(q.sample?' s':''),text:q.sample?'Sample':q.code}),h('span',{class:'bdg o',text:topicLabel(q.topic)}),
   q.year?h('span',{class:'muted',text:SERIES[q.series]+' '+q.year}):null,h('span',{class:'grow'}),msbtn,fl));
  var prior=D.priorResults&&D.priorResults[q.id];if(prior!==undefined&&prior!==null)c.append(h('div',{class:'prior-result',text:'Previous attempt: '+resultName(prior)}));
  c.append(h('div',{class:'qb'},h('div',{class:'qs muted',text:'Loading question…'})),h('div',{class:'msw hid'}),markPanel(i));return c}
 function load(i){var D=S.d;if(!D||i<0||i>=D.items.length||D.loaded[i])return;D.loaded[i]=1;var q=D.items[i],box=$('#c'+i+' .qb'),ms=$('#c'+i+' .msw');
  if(q.kind==='text'){box.textContent='';box.append(textQ(q));ms.append(textMs(q));return}
  if(q.kind==='hosted'){
   box.textContent='';(q.qImages||[]).forEach(function(src,k){box.append(preview(src,'Question '+(i+1)+' page '+(k+1)))});
   if(!(q.qImages||[]).length)box.textContent='Question image unavailable.';
   var own=q.msImages||[];
   if(own.length){
    ms.append(h('div',{class:'msl',text:q.msLabel||'Matched mark scheme'}));
    if(q.markSchemeNote)ms.append(h('p',{class:'muted',text:q.markSchemeNote}));
    own.forEach(function(src,k){ms.append(preview(src,'Matched mark scheme segment '+(k+1)))});
   } else {
    ms.append(h('div',{class:'msl',text:q.msLabel||'No question-specific mark scheme available'}),
     h('p',{class:'muted',text:q.markSchemeNote||'A verified answer match is not available for this question. No unrelated topic or chapter marking pages are shown.'}));
   }
   return
  }
  DB.imgs(q.id).then(function(r){if(S.d!==D)return;var u1=URL.createObjectURL(r.q),u2=URL.createObjectURL(r.ms);D.urls.push(u1,u2);
   box.textContent='';box.append(preview(u1,'Question '+(i+1)+', '+q.code));
   ms.append(h('div',{class:'msl',text:'Mark scheme'}),preview(u2,'Mark scheme for question '+(i+1)))})
  .catch(function(){box.textContent='Could not load this question. Please refresh the page and try again.'})}
 function toggleFlag(i){var D=S.d,q=D.items[i];if(D.flag[q.id])delete D.flag[q.id];else D.flag[q.id]=1;DC.LS.set('dc2_flag',D.flag);
  $('#c'+i+' .qh .btn').textContent=D.flag[q.id]?'★ Flagged':'☆ Flag'}
 function toggleMs(i){var D=S.d,m=$('#c'+i+' .msw');load(i);m.classList.toggle('hid');D.rev[i]=!m.classList.contains('hid');var b=$('#msbtn'+i);if(b)b.textContent=D.rev[i]?'Hide mark scheme':'Reveal mark scheme';updateMarkUI(i);bar();
  if(D.rev[i])setTimeout(function(){m.scrollIntoView({behavior:'smooth',block:'nearest'})},60)}
 function mark(i,v){var D=S.d;if(!D.rev[i]){DC.toast('Reveal the mark scheme before marking this question.');return}D.res[i]=v;D.markTs=D.markTs||{};D.markTs[i]=Date.now();saveAttempts(D);updateMarkUI(i);bar();prog()}
 function setCur(i){var D=S.d;if(!D||i===D.cur&&$('#c'+i+'.cur'))return;D.cur=i;Array.prototype.forEach.call(document.querySelectorAll('.qc'),function(c,k){c.classList.toggle('cur',k===i)});
  load(i);load(i+1);bar();prog()}
 function go(i){var D=S.d;i=Math.max(0,Math.min(D.items.length-1,i));setCur(i);$('#c'+i).scrollIntoView({behavior:'smooth',block:'start'})}
 function prog(){var D=S.d;if(!D)return;var done=Object.keys(D.res).length;$('#pg').style.width=(100*done/D.items.length)+'%';$('#cnt').textContent='Q '+(D.cur+1)+' / '+D.items.length+' · '+done+' marked'}
 function bar(){var D=S.d,pb=$('#pb');if(!D||!pb)return;var i=D.cur,last=i===D.items.length-1,rev=D.rev[i],nodes=[];pb.textContent='';
  nodes.push(h('button',{class:'btn',onclick:function(){go(i-1)},disabled:i===0,text:'◀ Prev'}));
  nodes.push(h('button',{class:'btn'+(rev?'':' go'),onclick:function(){toggleMs(i)},text:rev?'Hide mark scheme':'Reveal mark scheme'}));
  if(rev)[['g','Correct',1],['p','Partially correct',.5],['m','Incorrect',0]].forEach(function(m){nodes.push(h('button',{class:'btn mk '+m[0],'aria-pressed':D.res[i]===m[2]?'true':'false',onclick:function(){mark(i,m[2])},text:m[1]}))});
  else nodes.push(h('span',{class:'muted',text:'Answer first, reveal the mark scheme, then choose Correct, Partially correct or Incorrect.'}));
  nodes.push(h('span',{class:'grow'}));nodes.push(h('button',{class:'btn'+(last?' go':''),onclick:function(){last?tryFinish():go(i+1)},text:last?'Finish ▶':'Next ▶'}));add(pb,nodes)}
 function tryFinish(){var D=S.d,un=D.items.length-Object.keys(D.res).length;
  if(!un)return finish();DC.ask('Finish drill?',un+' question'+(un>1?'s are':' is')+' not marked yet. Finish anyway?',[{t:'Keep going'},{t:'Finish',cls:'go',f:finish}])}
 function finish(){var D=S.d;if(!D||D.ended)return;D.ended=true;cleanupTimer();saveAttempts(D);
  var got=0,n=D.items.length,secs=0,miss=[],byT={};D.items.forEach(function(q,i){var r=D.res[i];secs+=D.secs[i]||0;if(r!==undefined){got+=r;if(r<1)miss.push(q.id)}
   var b=byT[q.topic]||(byT[q.topic]={n:0,g:0});if(r!==undefined){b.n++;b.g+=r}});
  /* Keep a compact question-by-question snapshot so Analytics can reopen a completed drill. */
  var savedItems=D.items.map(function(q,i){return{id:q.id,label:q.questionLabel||('Question '+(i+1)),code:q.code||'',topic:q.topic,lv:q.lv,paper:q.paper,result:D.res[i]===undefined?null:D.res[i],secs:Math.round(D.secs[i]||0)}});
  var history={aid:D.aid,ts:Date.now(),title:D.title,n:n,got:got,secs:Math.round(secs),items:savedItems,ids:savedItems.map(function(q){return q.id})};
  var H=DC.LS.get('dc2_hist',[]);H.push(history);DC.LS.set('dc2_hist',H.slice(-100));
  S.sum={aid:D.aid,title:D.title,f:D.f,items:D.items,res:D.res,secs:D.secs,got:got,n:n,total:Math.round(secs),miss:miss,byT:byT};cleanup();S.d=null;S.tab='sum';DC.render()}
 function cleanupTimer(){clearInterval(tickId);tickId=null}
 function exit(){var D=S.d;if(!Object.keys(D.res).length&&!Object.keys(D.rev).length){cleanup();S.d=null;DC.go('practice');return}
  DC.ask('Leave this drill?','Your marked questions will be saved to Analytics.',[{t:'Keep going'},{t:'Save and leave',cls:'go',f:function(){D.ended=true;saveAttempts(D);cleanup();S.d=null;DC.go('practice')}}])}
 function tick(){var D=S.d;if(!D||D.ended)return;var now=Date.now(),dt=D.paused?0:Math.min(2,(now-D.last)/1000);D.last=now;if(dt)D.secs[D.cur]=(D.secs[D.cur]||0)+dt;
  var T=D.timer,el=$('#tm'),total=0,k;for(k in D.secs)total+=D.secs[k];var rem=null;
  if(T.mode==='q')rem=T.mins*60-(D.secs[D.cur]||0);else if(T.mode==='all')rem=T.mins*60-total;
  if(el){el.textContent=rem===null?DC.fmt(total):DC.fmt(rem);el.classList.toggle('low',rem!==null&&rem<=60)}
  if(rem!==null&&rem<=0){if(T.mode==='all'){D.ended=true;DC.ask("Time's up","The drill timer has run out. Your answers so far will be saved.",[{t:'See results',cls:'go',f:function(){D.ended=false;finish()}}])}
   else if(!D.warned[D.cur]){D.warned[D.cur]=1;DC.toast("Time's up for this question. You can still reveal the mark scheme.")}}}
 DC.views.play=function(root){var D=S.d;if(!D){DC.go('practice');return}root.style.padding='0';
  var T=D.timer,lab=T.mode==='q'?T.mins+' min per question':T.mode==='all'?T.mins+' min total':'No timer';
  var feed=h('div',{class:'feed',id:'feed'},D.items.map(card));
  root.append(h('div',{class:'pl'},h('div',{class:'pt'},h('button',{class:'btn sm',onclick:exit,text:'← Exit'}),h('b',{text:D.title}),h('span',{class:'muted',text:lab}),h('span',{id:'cnt',class:'muted'}),
   h('div',{class:'prog'},h('i',{id:'pg'})),h('div',{id:'tm',class:'tm',text:'00:00'}),h('button',{class:'btn sm',id:'pz',text:'Pause',onclick:function(){D.paused=!D.paused;$('#pz').textContent=D.paused?'Resume':'Pause';feed.style.visibility=D.paused?'hidden':''}})),
   feed,h('div',{class:'pb',id:'pb'})));
  var th=null;feed.addEventListener('scroll',function(){if(th)return;th=setTimeout(function(){th=null;var ft=feed.getBoundingClientRect().top,best=0,bd=1e9;
   D.items.forEach(function(q,i){var d=Math.abs($('#c'+i).getBoundingClientRect().top-ft-14);if(d<bd){bd=d;best=i}});if(best!==D.cur)setCur(best)},90)});
  D.cur=-1;setCur(0);D.last=Date.now();clearInterval(tickId);tickId=setInterval(tick,250);tick()};
 document.addEventListener('keydown',function(e){var D=S.d;if(S.tab!=='play'||!D||document.querySelector('.ov')||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
  var k=e.key,i=D.cur,last=i===D.items.length-1;
  if(k==='ArrowRight'||k==='ArrowDown'||k==='n'){e.preventDefault();last?tryFinish():go(i+1)}
  else if(k==='ArrowLeft'||k==='ArrowUp'||k==='p'){e.preventDefault();go(i-1)}
  else if(k===' '||k==='Enter'){e.preventDefault();toggleMs(i)}
  else if(k==='1')mark(i,1);else if(k==='2')mark(i,.5);else if(k==='3')mark(i,0);else if(k==='f'||k==='F')toggleFlag(i)});
})();
