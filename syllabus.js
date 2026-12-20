/* Topic and paper structure, taken from the Cambridge syllabuses:
   O Level 2210 and IGCSE 0478 (2026-2028): ten topics, Paper 1 = topics 1-6, Paper 2 = topics 7-10, each 1 h 45 min, 75 marks.
   AS & A Level 9618 (2027-2029): Paper 1 = sections 1-8 (1 h 30), Paper 2 = 9-12 (2 h), Paper 3 = 13-20 (1 h 30), Paper 4 = practical (2 h 30). */
window.SYL={
 o:{name:'O Level / IGCSE',codes:'2210 / 0478',papers:{
  1:{name:'Paper 1 · Computer Systems',mins:105,marks:75},
  2:{name:'Paper 2 · Algorithms, Programming and Logic',mins:105,marks:75}}},
 a:{name:'A Level',codes:'9618',papers:{
  1:{name:'Paper 1 · Theory Fundamentals (AS)',mins:90,marks:75},
  2:{name:'Paper 2 · Problem-solving and Programming Skills (AS)',mins:120,marks:75},
  3:{name:'Paper 3 · Advanced Theory (A2)',mins:90,marks:75},
  4:{name:'Paper 4 · Practical (A2)',mins:150,marks:75}}}
};
/* key: [name, level, paper] */
window.TOP={
 o1:['Data representation','o',1],o2:['Data transmission','o',1],o3:['Hardware','o',1],o4:['Software','o',1],o5:['The internet and its uses','o',1],o6:['Automated and emerging technologies','o',1],
 o7:['Algorithm design and problem-solving','o',2],o8:['Programming','o',2],o9:['Databases','o',2],o10:['Boolean logic','o',2],
 as1:['Information representation','a',1],as2:['Communication','a',1],as3:['Hardware','a',1],as4:['Processor fundamentals','a',1],as5:['System software','a',1],as6:['Security, privacy and data integrity','a',1],as7:['Ethics and ownership','a',1],as8:['Databases','a',1],
 as9:['Algorithm design and problem-solving','a',2],as10:['Data types and structures','a',2],as11:['Programming','a',2],as12:['Software development','a',2],
 a13:['Data representation','a',3],a14:['Communication and internet technologies','a',3],a15:['Hardware and virtual machines','a',3],a16:['System software','a',3],a17:['Security','a',3],a18:['Artificial intelligence (AI)','a',3],a19:['Computational thinking and problem-solving','a',3],a20:['Further programming','a',3]
};
window.topicLabel=function(k){var t=TOP[k];if(!t)return k;var n=k.replace(/^[a-z]+/,'');return (k[0]==='a'&&k[1]!=='s'?'A2 ':k.slice(0,2)==='as'?'AS ':'')+n+' '+t[0]};
window.SERIES={'M/J':'May/June','O/N':'Oct/Nov','F/M':'Feb/March','SP':'Specimen'};
