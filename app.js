var CT=[
{f:"hello.py",q:"Say hello.",p:"Make Python print exactly: hello world",s:"# print hello world\n",ok:function(o){return o==="hello world"},h:"print() sends text to the output."},
{f:"total.py",q:"Do the maths.",p:"Create a variable called total that stores 12 + 8, then print total.",s:"# create total, then print it\n",ok:function(o){return o==="20"},h:"Assign the sum to total, then print(total)."},
{f:"shout.py",q:"Shout it out.",p:"Print the variable word in capitals so it shows PYTHON.",s:"word = \"python\"\n# print it in capitals\n",ok:function(o){return o==="PYTHON"},h:"Strings have an .upper() method."},
{f:"even.py",q:"Is it even?",p:"Print True if number is even, otherwise print False.",s:"number = 14\n# print True or False\n",ok:function(o){return o==="True"},h:"number % 2 gives the remainder after dividing by 2."},
{f:"count.py",q:"Count to five.",p:"Use a for loop to print 1 to 5, each on its own line.",s:"# print 1 to 5\n",ok:function(o){return o.split("\n").join(",")==="1,2,3,4,5"},h:"range(1, 6) stops before 6."},
{f:"biggest.py",q:"Find the biggest.",p:"Print the largest number in the list.",s:"numbers = [4, 9, 2, 7]\n# print the largest\n",ok:function(o){return o==="9"},h:"There is a built-in function called max."},
{f:"double.py",q:"Double it.",p:"Write a function double(n) that returns n * 2, then print double(6).",s:"# define double, then print double(6)\n",ok:function(o){return o==="12"},h:"Use def, and return the result."},
{f:"reverse.py",q:"Reverse the word.",p:"Print the string reversed (edoc) using slicing.",s:"word = \"code\"\n# print it reversed\n",ok:function(o){return o==="edoc"},h:"A slice with a step of -1 reverses: [::-1]."}
];
var cq=[],tick=0,py=null;
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
var QS=[
{f:"types.py",q:"What does this print?",c:"print(type(3 / 2))",o:["<class 'int'>","<class 'float'>","<class 'double'>","<class 'str'>"],a:1,e:"The / operator always returns a float in Python 3, even when both numbers are whole."},
{f:"slices.py",q:"What does this print?",c:"nums = [1, 2, 3]\nprint(len(nums[1:]))",o:["1","2","3","Error"],a:1,e:"nums[1:] starts at index 1, so it is [2, 3], which has length 2."},
{f:"strings.py",q:"What does this print?",c:"print(\"ab\" * 3)",o:["ab3","ababab","Error","ab ab ab"],a:1,e:"Multiplying a string repeats it. \"ab\" * 3 is \"ababab\"."},
{f:"truthy.py",q:"What does this print?",c:"print(bool([]))",o:["True","False","None","Error"],a:1,e:"Empty containers (lists, strings, dicts) are falsy, so bool([]) is False."},
{f:"loops.py",q:"What does this print?",c:"print(sum(range(5)))",o:["10","15","5","4"],a:0,e:"range(5) gives 0, 1, 2, 3, 4. They add up to 10."},
{f:"alias.py",q:"What does this print?",c:"x = [1, 2, 3]\ny = x\ny.append(4)\nprint(x)",o:["[1, 2, 3]","[1, 2, 3, 4]","[4]","Error"],a:1,e:"y = x does not copy the list. Both names point to the same list, so appending through y changes x too."},
{f:"maths.py",q:"What does this print?",c:"print(7 // 2, 7 % 2)",o:["3.5 1","3 1","4 1","3 0"],a:1,e:"// is floor division (3) and % is the remainder (1)."},
{f:"dicts.py",q:"What does this print?",c:"d = {'a': 1}\nprint(d.get('b', 0))",o:["None","0","KeyError","'b'"],a:1,e:".get returns the default you give it (0) when the key is missing, instead of raising an error."},
{f:"index.py",q:"What does this print?",c:"print(\"Hello\"[1])",o:["H","e","l","Error"],a:1,e:"Indexing starts at 0, so index 1 is the second character: e."},
{f:"funcs.py",q:"What does this print?",c:"def f(a, b=2):\n    return a * b\n\nprint(f(3))",o:["3","6","5","Error"],a:1,e:"b falls back to its default of 2, so f(3) is 3 * 2 = 6."},
{f:"equal.py",q:"What does this print?",c:"print(10 == 10.0)",o:["True","False","Error","None"],a:0,e:"== compares values, and 10 and 10.0 are numerically equal."},
{f:"tuple.py",q:"What happens when this runs?",c:"t = (1, 2, 3)\nt[0] = 9",o:["t becomes (9, 2, 3)","TypeError","IndexError","Nothing"],a:1,e:"Tuples are immutable, so assigning to an item raises a TypeError."},
{f:"comp.py",q:"What does this print?",c:"print([x * x for x in range(4)])",o:["[0, 1, 4, 9]","[1, 4, 9, 16]","[0, 2, 4, 6]","[0, 1, 2, 3]"],a:0,e:"The list comprehension squares 0, 1, 2 and 3."},
{f:"logic.py",q:"What does this print?",c:"print(not 0 and 5)",o:["True","False","5","0"],a:2,e:"not 0 is True. With and, if the left side is truthy Python returns the right side, which is 5."},
{f:"sets.py",q:"What does this print?",c:"s = {1, 2, 2, 3}\nprint(len(s))",o:["4","3","2","Error"],a:1,e:"Sets drop duplicates, so s is {1, 2, 3}."},
{f:"split.py",q:"What does this print?",c:"print(\"a,b,c\".split(\",\"))",o:["['a,b,c']","['a', 'b', 'c']","a b c","('a', 'b', 'c')"],a:1,e:".split returns a list of the pieces between each separator."}
];
var feed=document.getElementById('feed'),n=0,streak=0,xp=0,best=0,queue=[],logs=[],lastFocus=null;
var H={"types.py":"Think about what division gives you in Python 3 when the answer isn’t always whole.","slices.py":"A slice runs from the first index to the end. Write out the new list.","strings.py":"This repeats the string. It doesn’t add to it.","truthy.py":"Is an empty list truthy or falsy?","loops.py":"List what range(5) produces first. Does it include 5?","alias.py":"Does y = x make a new list, or a second name for the same one?","maths.py":"One operator rounds down. The other gives what’s left over.","dicts.py":"Look at the second argument of .get.","index.py":"Counting starts at 0.","funcs.py":"What value does b have when you don’t pass it?","equal.py":"== compares values, not types.","tuple.py":"Can you change a tuple after you make it?","comp.py":"Start with the numbers 0 to 3, then square each one.","logic.py":"Work out not 0 first, then what and returns.","sets.py":"What does a set do with repeated values?","split.py":"The result is a list of the pieces."};
try{xp=+localStorage.getItem('dc_xp')||0;best=+localStorage.getItem('dc_best')||0;logs=JSON.parse(localStorage.getItem('dc_logs')||'[]')}catch(e){logs=[]}
function save(){try{localStorage.setItem('dc_xp',xp);localStorage.setItem('dc_best',best);localStorage.setItem('dc_logs',JSON.stringify(logs))}catch(e){}}
function hud(){document.getElementById('st').textContent='Streak '+streak;document.getElementById('xp').textContent='XP '+xp;document.getElementById('best').textContent='Best '+best;document.getElementById('logs').textContent='Error logs ('+logs.length+')'}
function refill(){var a=QS.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}queue=queue.concat(a)}
function add(k){for(var i=0;i<k;i++){tick++;var el;if(tick%3===0){if(!cq.length)cq=shuf(CT);el=ccard(cq.shift())}else{if(!queue.length)refill();el=card(queue.shift())}feed.appendChild(el);if(el._init)el._init()}}
function card(d){
 n++;var id=n,s=document.createElement('section');s.className='slide';s.dataset.n=id;
 var w=document.createElement('div');w.className='win';
 var bar=document.createElement('div');bar.className='bar';
 bar.innerHTML='<span></span><div class="btn3">_</div><div class="btn3">&#9633;</div><div class="btn3 x">x</div>';
 bar.firstChild.textContent='Question '+id+' - '+d.f;
 var b=document.createElement('div');b.className='body';
 var q=document.createElement('p');q.className='q';q.textContent=d.q;
 var pre=document.createElement('pre');pre.textContent=d.c;
 var hb=document.createElement('button');hb.className='nx';hb.style.margin='0 0 10px';hb.textContent='Show hint';
 var hn=document.createElement('div');hn.className='res';hn.style.margin='0 0 10px';hn.textContent=H[d.f]||'';
 hb.onclick=function(){var on=hn.classList.toggle('on');hb.textContent=on?'Hide hint':'Show hint'};
 var ops=document.createElement('div');ops.className='opts';
 var res=document.createElement('div');res.className='res';res.setAttribute('aria-live','polite');
 var nx=document.createElement('button');nx.className='nx';nx.textContent='Next question';nx.style.display='none';
 d.o.forEach(function(t,i){
  var o=document.createElement('button');o.className='opt';o.textContent=t;
  o.onclick=function(){
   var all=ops.children;for(var k=0;k<all.length;k++){all[k].disabled=true}
   all[d.a].classList.add('right');
   var good=i===d.a,gain=0;w.classList.remove('ok','no');void w.offsetWidth;w.classList.add(good?'ok':'no');
   if(good){streak++;gain=10+Math.min(streak,10);xp+=gain;if(streak>best)best=streak}else{o.classList.add('wrong');logs.unshift({f:d.f,c:d.c,x:t,r:d.o[d.a],e:d.e,d:new Date().toLocaleDateString()});logs=logs.slice(0,30);var lost=streak;streak=0;setTimeout(function(){oops(d,lost)},350)}
   res.innerHTML=(good?'<b class="ok">Correct.</b> ':'<b class="no">Not quite.</b> ')+'<span></span>';
   res.lastChild.textContent=d.e;res.classList.add('on');nx.style.display='';nx.focus({preventScroll:true});
   hud();save();fx(s,good?(streak%5===0?streak+' in a row! ':'')+'+'+gain+' XP':'Streak lost',!good);bump('xp');bump('st');
   if(feed.querySelectorAll('.slide').length-id<3)add(4);
  };
  ops.appendChild(o);
 });
 nx.onclick=function(){var nxs=s.nextElementSibling;if(nxs)nxs.scrollIntoView({behavior:'smooth'})};
 b.append(q,pre,hb,hn,ops,res,nx);w.append(bar,b);s.appendChild(w);return s;
}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('seen');if(e.target._cm)e.target._cm.refresh();if(e.target.nextElementSibling===null||e.target.nextElementSibling.nextElementSibling===null)add(4);document.getElementById('tab').textContent='Question '+e.target.dataset.n}})},{root:feed,threshold:.6});
new MutationObserver(function(m){m.forEach(function(r){r.addedNodes.forEach(function(x){io.observe(x)})})}).observe(feed,{childList:true});
add(5);hud();
function fx(s,t,bad){var e=document.createElement('div');e.className='fx'+(bad?' bad':'');e.textContent=t;s.appendChild(e);setTimeout(function(){e.remove()},1100)}
function bump(id){var e=document.getElementById(id);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function openOv(title,body,wide,extra){
 lastFocus=document.activeElement;
 var o=document.createElement('div');o.className='ov';
 var w=document.createElement('div');w.className='dlg'+(wide?' wide':'');w.setAttribute('role','alertdialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label',title);
 var bar=document.createElement('div');bar.className='bar';
 var sp=document.createElement('span');sp.textContent=title;
 var x=document.createElement('button');x.className='btn3 x';x.textContent='x';x.setAttribute('aria-label','Close');
 bar.append(sp,x);
 var ok=document.createElement('button');ok.className='nx';ok.textContent='OK';
 var foot=document.createElement('div');foot.className='dbtn';foot.append(ok);if(extra)foot.append(extra);
 w.append(bar,body,foot);o.appendChild(w);document.body.appendChild(o);
 var k=function(e){if(e.key==='Escape')c()};
 var c=function(){o.remove();document.removeEventListener('keydown',k);if(lastFocus)lastFocus.focus({preventScroll:true})};
 x.onclick=ok.onclick=c;document.addEventListener('keydown',k);ok.focus();
}
function oops(d,lost){
 var b=document.createElement('div');b.className='dbody';
 var ic=document.createElement('div');ic.className='ico';ic.textContent='X';
 var t=document.createElement('div');t.className='dtxt';
 var p=document.createElement('p');p.textContent='Wrong answer. The correct answer was “'+d.o[d.a]+'”.'+(lost?' Your streak of '+lost+' was terminated.':'');
 var dt=document.createElement('p');dt.className='det';dt.textContent=d.e;
 var mb=document.createElement('button');mb.className='nx';mb.textContent='Details >>';
 mb.onclick=function(){dt.style.display=dt.style.display==='block'?'none':'block'};
 t.append(p,dt);b.append(ic,t);openOv('doomCode.exe - Application Error',b,false,mb);
}
function showLogs(){
 var b=document.createElement('div');b.className='logs';
 if(!logs.length){var p=document.createElement('p');p.textContent='Nothing here yet. Questions you get wrong are saved here so you can review them.';b.appendChild(p)}
 logs.forEach(function(l){var e=document.createElement('div');e.className='log';var h=document.createElement('b');h.textContent=l.f+' ('+l.d+')';var c=document.createElement('pre');c.textContent=l.c;var m=document.createElement('div');m.textContent='You chose “'+l.x+'”. Correct: “'+l.r+'”. '+l.e;e.append(h,c,m);b.appendChild(e)});
 openOv('Error logs',b,true);
}
var st=document.getElementById('start'),menu=document.getElementById('menu');
st.onclick=function(e){e.stopPropagation();var on=menu.classList.toggle('on');st.setAttribute('aria-expanded',on)};
document.addEventListener('click',function(){menu.classList.remove('on');st.setAttribute('aria-expanded','false')});
document.getElementById('reset').onclick=function(){xp=0;streak=0;best=0;logs=[];save();hud()};
document.getElementById('logs').onclick=showLogs;
function clock(){var d=new Date();document.getElementById('clk').textContent=d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}
clock();setInterval(clock,20000);
var boot=document.getElementById('boot'),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
setTimeout(function(){boot.classList.add('off');setTimeout(function(){boot.remove()},550)},rm?150:1600);

function getPy(){if(py)return py;py=new Promise(function(res,rej){
 var u='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',sc=document.createElement('script');sc.src=u+'pyodide.js';
 sc.onerror=function(){py=null;rej(new Error('Could not load the Python engine. Check your connection and try again.'))};
 sc.onload=function(){loadPyodide({indexURL:u}).then(res,function(e){py=null;rej(e)})};
 document.head.appendChild(sc)});return py}
function ccard(t){
 n++;var s=document.createElement('section');s.className='slide';s.dataset.n=n;
 var w=document.createElement('div');w.className='win';
 var bar=document.createElement('div');bar.className='bar';
 bar.innerHTML='<span></span><div class="btn3">_</div><div class="btn3">&#9633;</div><div class="btn3 x">x</div>';
 bar.firstChild.textContent='Challenge '+n+' - '+t.f;
 var b=document.createElement('div');b.className='body';
 var q=document.createElement('p');q.className='q';q.textContent=t.q;
 var p=document.createElement('p');p.className='pr';p.textContent=t.p;
 var ed=document.createElement('div');ed.className='edw';var ta=document.createElement('textarea');ta.value=t.s;ta.setAttribute('aria-label','Python code');ed.appendChild(ta);
 var row=document.createElement('div');row.className='row';
 var rb=document.createElement('button');rb.className='run';rb.textContent='Run code';
 var hb=document.createElement('button');hb.className='nx';hb.textContent='Show hint';
 var hn=document.createElement('div');hn.className='res';hn.style.margin='0 0 10px';hn.textContent=t.h;
 hb.onclick=function(){var on=hn.classList.toggle('on');hb.textContent=on?'Hide hint':'Show hint'};
 var out=document.createElement('div');out.className='cout';out.setAttribute('aria-live','polite');out.textContent='Your output appears here. Ctrl+Enter also runs your code.';
 row.append(rb,hb);b.append(q,p,ed,row,hn,out);w.append(bar,b);s.appendChild(w);
 var cm=null,done=false,get=function(){return cm?cm.getValue():ta.value};
 s._init=function(){if(window.CodeMirror){cm=CodeMirror.fromTextArea(ta,{mode:'python',theme:'eclipse',lineNumbers:true,indentUnit:4,extraKeys:{'Ctrl-Enter':function(){rb.click()},Tab:function(c){c.execCommand('indentMore')}}});s._cm=cm}};
 rb.onclick=async function(){
  rb.disabled=true;rb.textContent='Running...';out.className='cout';out.textContent='First run downloads Python, so give it a few seconds...';
  try{
   var P=await getPy(),buf='';
   P.setStdout({batched:function(x){buf+=x+'\n'}});P.setStderr({batched:function(x){buf+=x+'\n'}});
   await P.runPythonAsync(get());
   var o=buf.replace(/\n$/,'').trim();
   if(t.ok(o)){
    out.className='cout good';out.textContent=o+'\n\nCorrect.';w.classList.remove('ok','no');void w.offsetWidth;w.classList.add('ok');
    if(!done){done=true;streak++;if(streak>best)best=streak;xp+=15;hud();save();fx(s,'+15 XP',false);bump('xp');bump('st')}
   }else{out.className='cout bad';out.textContent=(o||'(no output)')+'\n\nNot quite yet. Edit your code and run it again.'}
  }catch(e){out.className='cout bad';out.textContent=String(e.message||e).replace(/^PythonError: /,'').trim().split('\n').slice(-4).join('\n')}
  finally{rb.disabled=false;rb.textContent='Run code'}
 };
 return s;
}
