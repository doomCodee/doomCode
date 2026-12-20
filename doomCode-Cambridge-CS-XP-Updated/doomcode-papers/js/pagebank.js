/* Built-in topical page bank. Pages are rendered directly from the user's supplied PDFs. */
(function(){
 var DC=window.DC,h=DC.h,original=DC.views.library;
 var BOOKS=[
  {id:'o1',lv:'o',paper:'p1',title:'O Level / IGCSE · Paper 1 · Chiragh',pages:488,folder:'question-pages/olevel/p1'},
  {id:'o2',lv:'o',paper:'p2',title:'O Level / IGCSE · Paper 2 · Chiragh',pages:512,folder:'question-pages/olevel/p2'},
  {id:'a1',lv:'a',paper:'p1',title:'AS Level · Paper 1 · MAK',pages:823,folder:'question-pages/as/p1'},
  {id:'a2',lv:'a',paper:'p2',title:'AS Level · Paper 2 · Read & Write Topicals 2023',pages:600,folder:'question-pages/as/p2'}
 ];
 DC.views.library=function(root){
  original(root);
  var state=DC.S.pageBank||(DC.S.pageBank={book:'o1',page:1});
  var book=BOOKS.filter(function(x){return x.id===state.book})[0]||BOOKS[0];
  var section=h('section',{class:'pagebank'});
  section.append(h('h2',{text:'Built-in Question Bank'}),h('p',{class:'sub',text:'Your O Level and AS topical PDFs are already built into this website as page images. Browse them here. The original page layout, diagrams and tables are preserved.'}));
  var controls=h('div',{class:'row pagecontrols'});
  var select=h('select',{'aria-label':'Choose topical collection',onchange:function(){state.book=select.value;state.page=1;DC.rerender()}});
  BOOKS.forEach(function(b){select.appendChild(h('option',{value:b.id,selected:b.id===book.id,text:b.title+' ('+b.pages+' pages)'}))});
  var prev=h('button',{class:'btn',text:'← Previous',disabled:state.page<=1,onclick:function(){state.page=Math.max(1,state.page-1);DC.rerender()}});
  var next=h('button',{class:'btn go',text:'Next page →',disabled:state.page>=book.pages,onclick:function(){state.page=Math.min(book.pages,state.page+1);DC.rerender()}});
  var pageInput=h('input',{type:'number',min:'1',max:String(book.pages),value:String(state.page),class:'page-number','aria-label':'Page number',onchange:function(){state.page=Math.max(1,Math.min(book.pages,parseInt(pageInput.value,10)||1));DC.rerender()}});
  controls.append(select,prev,h('span',{class:'pagecount',text:'Page '+state.page+' of '+book.pages}),pageInput,next);
  section.append(controls);
  var image=h('img',{class:'source-page',src:book.folder+'/'+String(state.page).padStart(4,'0')+'.jpg',alt:book.title+', page '+state.page,loading:'eager'});
  image.onerror=function(){image.alt='Could not load this page image. Check that the question-pages folder was uploaded with the website.'};
  section.append(h('div',{class:'pageframe'},image),h('p',{class:'muted',text:'Tip: use the page number box to jump straight to a page. These are original PDF pages, not retyped questions, so a page may contain more than one question or part of a question.'}));
  root.insertBefore(section,root.firstChild);
 };
})();
