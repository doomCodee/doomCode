/* Syllabus map used by the drill builder. Topic keys are stable IDs stored with attempts. */
window.SYL={
 o:{name:'O Level / IGCSE Computer Science',papers:{1:{name:'Paper 1 · Computer Systems',mins:90,marks:75},2:{name:'Paper 2 · Algorithms, Programming and Logic',mins:120,marks:75}}},
 a:{name:'AS & A Level Computer Science',papers:{1:{name:'Paper 1 · Theory Fundamentals',mins:90,marks:75},2:{name:'Paper 2 · Fundamental Problem-solving and Programming Skills',mins:120,marks:75},3:{name:'Paper 3 · Advanced Theory',mins:75,marks:75},4:{name:'Paper 4 · Practical',mins:150,marks:75}}}
};
window.TOP={};
function addTopic(id,label,lv,paper){window.TOP[id]=[label,lv,paper]}
[
['o1','Data representation','o',1],['o2','Data transmission','o',1],['o3','Hardware','o',1],['o4','Software','o',1],['o5','The internet and its uses','o',1],['o6','Automated and emerging technologies','o',1],
['o7','Algorithm design and problem-solving','o',2],['o8','Programming','o',2],['o9','Data types and structures','o',2],['o10','Database design and SQL','o',2],['o11','Boolean logic','o',2]
].forEach(x=>addTopic(...x));
[
['a1','Information representation','a',1],['a2','Communication','a',1],['a3','Hardware','a',1],['a4','Processor fundamentals','a',1],['a5','System software','a',1],['a6','Security, privacy and data integrity','a',1],['a7','Ethics and ownership','a',1],['a8','Database concepts','a',1],['a9','Algorithm design and problem-solving','a',2],['a10','Data types and structures','a',2],['a11','Programming','a',2],['a12','Software development','a',2],['a13','Data representation','a',3],['a14','Communication and internet technologies','a',3],['a15','Hardware and virtual machines','a',3],['a16','System software','a',3],['a17','Security','a',3],['a18','Artificial intelligence','a',3],['a19','Computational thinking and algorithms','a',3],['a20','Further programming','a',3],['a1mix','Mixed Paper 1 past-paper sets','a',1],['a2mixed','Mixed Paper 2 past-paper extracts','a',2]
].forEach(x=>addTopic(...x));
window.topicLabel=function(id){return window.TOP[id]?window.TOP[id][0]:String(id||'Uncategorised').replace(/^a|^o/,'Chapter ')};
window.SERIES={'M/J':'May/June','O/N':'Oct/Nov','F/M':'Feb/Mar','SP':'Specimen','':'Unspecified'};
