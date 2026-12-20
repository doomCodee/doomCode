/* Original practice questions written for this site (NOT from Cambridge papers). They let the site work before any PDFs are imported. */
window.SAMPLE=(function(){
 var L=[
 ['o',1,'o1','Convert the binary number 10110110 into hexadecimal. Show your working.',['Split into nibbles: 1011 and 0110','1011 = B and 0110 = 6, so the answer is B6'],2],
 ['o',1,'o2','Describe how a parity check is used to detect errors in transmitted data.',['A parity bit is added to each byte before it is sent','Sender and receiver agree on odd or even parity','The receiver counts the 1s in each byte it receives','If the count does not match the agreed parity, an error is detected'],3],
 ['o',1,'o3','Explain the purpose of the program counter in the fetch-decode-execute cycle.',['It stores the address of the next instruction to be fetched','It is incremented (or changed by a jump) after each fetch'],2],
 ['o',2,'o7','State the value output by this algorithm.\n```\ntotal ← 0\nFOR i ← 1 TO 5\n  total ← total + i * 2\nNEXT i\nOUTPUT total\n```',['The loop adds 2, 4, 6, 8 and 10','Output: 30'],2],
 ['o',2,'o9','A table Student has the fields StudentID, Name and Year. Write an SQL query to display the names of all students in Year 11 in alphabetical order.',['SELECT Name','FROM Student','WHERE Year = 11','ORDER BY Name'],4],
 ['o',2,'o10','State the output of an XOR gate when both inputs are 1.',['0'],1],
 ['a',1,'as3','Describe two differences between SRAM and DRAM.',['SRAM does not need refreshing but DRAM does','SRAM is faster to access','DRAM is cheaper and has a higher storage density','SRAM is used for cache and DRAM for main memory (any two)'],2],
 ['a',1,'as4','Explain what is meant by an interrupt and state when the processor checks for interrupts.',['A signal from hardware or software that requests the processor’s attention','It is checked at the end of each fetch-execute cycle','If the priority is high enough, the state is saved and the ISR is run'],3],
 ['a',1,'as8','State what is required for a table to be in first normal form (1NF).',['Every field holds a single (atomic) value','There are no repeating groups of attributes'],2],
 ['a',2,'as10','Describe the key features of a stack.',['Last in, first out (LIFO)','Items are pushed and popped at the same end','A pointer records the top of the stack'],2],
 ['a',3,'a13','Explain why rounding errors can occur when real numbers are stored in floating-point form.',['Only a limited number of bits are available for the mantissa','Some real numbers (such as 0.1) cannot be represented exactly in binary, so the stored value is an approximation'],2],
 ['a',3,'a15','Describe how pipelining improves the performance of a processor.',['The fetch, decode and execute stages overlap','While one instruction executes, the next is decoded and another is fetched','More instructions are completed in a given time'],3],
 ['a',3,'a19','Describe how a binary search finds an item in a list. State one condition needed.',['The list must be sorted','Compare the target with the middle item','Discard the half that cannot contain the target','Repeat on the remaining half until found or none are left'],4]];
 return L.map(function(r,i){return{id:'sample-'+i,sample:true,kind:'text',lv:r[0],paper:r[1],topic:r[2],code:'Sample question',year:0,series:'',variant:0,qno:i+1,q:r[3],ms:r[4],marks:r[5]}})})();
