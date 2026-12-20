/* Core: helpers, state, question bank, filtering, shell (tabs, taskbar). */
window.DC=(function(){
 var DC={views:{},CONFIG:{repo:''},S:{tab:'practice',bank:[],sample:true,d:null,log:[],status:'',busy:false,plv:null}},S=DC.S;
 function add(e,c){if(c==null||c===false)return;if(Array.isArray(c))c.forEach(function(x){add(e,x)});else e.appendChild(c.nodeType?c:document.createTextNode(c))}
 function h(tag,a){var e=document.createElement(tag);a=a||{};for(var k in a){var v=a[k];if(v==null||v===false)continue;
  if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.slice(0,2)==='on')e[k]=v;else e.setAttribute(k,v===true?'':v)}
  for(var i=2;i<arguments.length;i++)add(e,arguments[i]);return e}
 DC.h=h;DC.add=add;DC.$=function(s,r){return(r||document).querySelector(s)};
 DC.LS={get:function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
 S.sample=DC.LS.get('dc2_sample',false);
 DC.fmt=function(s){s=Math.max(0,Math.round(s));var m=Math.floor(s/60),x=s%60;return(m<10?'0':'')+m+':'+(x<10?'0':'')+x};
 DC.toast=function(m){var t=h('div',{class:'toast',role:'status',text:m});document.body.appendChild(t);setTimeout(function(){t.remove()},3200)};
 DC.ask=function(title,msg,btns){var o=h('div',{class:'ov'}),f=h('div',{class:'row',style:'justify-content:flex-end;margin-top:14px'});
  function close(){o.remove();document.removeEventListener('keydown',k)}function k(e){if(e.key==='Escape')close()}
  btns.forEach(function(b){f.appendChild(h('button',{class:'btn '+(b.cls||''),text:b.t,onclick:function(){close();if(b.f)b.f()}}))});
  o.appendChild(h('div',{class:'dlg',role:'alertdialog','aria-label':title},h('div',{class:'bar'},h('span',{text:title})),h('div',{class:'in'},h('div',{text:msg,style:'line-height:1.5'}),f)));
  document.body.appendChild(o);document.addEventListener('keydown',k);var b=o.querySelector('.btn');if(b)b.focus()};
 DC.att=function(){return DC.LS.get('dc2_att',[])};
 DC.flags=function(){return DC.LS.get('dc2_flag',{})};
 DC.lastRes=function(){var m={};DC.att().forEach(function(a){if(a.r!=null)m[a.id]=a.r});return m};
 DC.pool=function(f){var last=DC.lastRes(),fl=DC.flags();
  return S.bank.filter(function(q){
   if(f.ids)return f.ids.indexOf(q.id)>-1;
   if(f.lv&&q.lv!==f.lv)return false;
   if(f.papers&&f.papers.length&&f.papers.indexOf(q.paper)<0)return false;
   if(f.topics&&f.topics.length&&f.topics.indexOf(q.topic)<0)return false;
   if(f.years&&f.years.length&&f.years.indexOf(q.year)<0)return false;
   if(f.series&&f.series.length&&f.series.indexOf(q.series)<0)return false;
   var p=f.pool||'all';
   if(p==='unseen'&&last[q.id]!==undefined)return false;
   if(p==='missed'&&!(last[q.id]!==undefined&&last[q.id]<1))return false;
   if(p==='flagged'&&!fl[q.id])return false;
   return true})};
 DC.loadBank=function(){var files=['a2-paper3.json','o-level-p1.json','o-level-p2.json','as-paper1.json','as-paper2.json'];return Promise.all([DB.metas().catch(function(){return[]})].concat(files.map(function(file){return fetch('question-bank/'+file).then(function(r){if(!r.ok)throw Error(file+' unavailable');return r.json()}).catch(function(err){console.warn('Could not load question bank:',file,err);return[]} )}))).then(function(a){S.bank=a[0].concat.apply(a[0],a.slice(1));if(S.sample)S.bank=S.bank.concat(SAMPLE);DC.status()})};
 DC.real=function(){return S.bank.filter(function(q){return!q.sample})};
 var TABS=[['practice','Welcome'],['drill','Create Drill'],['analytics','Analytics'],['about','About']];
 DC.status=function(){var n=S.bank.length,r=DC.real().length;
  document.getElementById('status').textContent=(r?r.toLocaleString()+' practice cards loaded':'Question bank loading')+(S.sample?' · '+SAMPLE.length+' sample questions':'')+' · Progress saved on this device';
  document.getElementById('tcount').textContent=n+' questions'};
 DC.render=function(){var v=document.getElementById('view'),play=S.tab==='play';v.textContent='';
  document.getElementById('tabs').style.display=play?'none':'';
  Array.prototype.forEach.call(document.querySelectorAll('.tab'),function(b){b.setAttribute('aria-selected',b.dataset.tab===S.tab)});
  (DC.views[S.tab]||DC.views.practice)(v);DC.status();
  var t=TABS.filter(function(x){return x[0]===S.tab})[0];document.getElementById('tbtitle').textContent='doomCode'+(t?' · '+t[1]:play?' · Drill':'')};
 DC.rerender=function(){var v=document.getElementById('view'),y=v.scrollTop;DC.render();v.scrollTop=y};
 DC.go=function(tab){S.tab=tab;var v=document.getElementById('view');v.style.animation='none';void v.offsetWidth;v.style.animation='';DC.render();v.scrollTop=0};
 DC.boot=function(){
  var tabs=document.getElementById('tabs');
  TABS.forEach(function(t){tabs.appendChild(h('button',{class:'tab',role:'tab','data-tab':t[0],text:t[1],onclick:function(){DC.go(t[0])}}))});
  var st=document.getElementById('start'),menu=null;
  function closeMenu(){if(menu){menu.remove();menu=null;st.setAttribute('aria-expanded','false')}}
  st.onclick=function(e){e.stopPropagation();if(menu){closeMenu();return}menu=h('div',{class:'menu'},h('h4',{text:'doomCode Papers'}),TABS.map(function(t){return h('button',{text:t[1],onclick:function(){closeMenu();if(S.tab!=='play')DC.go(t[0])}})}));
   document.body.appendChild(menu);st.setAttribute('aria-expanded','true')};
  document.addEventListener('click',closeMenu);
  function clock(){document.getElementById('clock').textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}clock();setInterval(clock,20000);
  DC.loadBank().then(function(){if(!DC.real().length)S.tab='practice';DC.render()}).catch(function(err){console.error(err);document.getElementById('view').textContent='The question bank could not be loaded. Please refresh the page.'})};
 return DC})();
