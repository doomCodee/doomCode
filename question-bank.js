// Verified topical questions from Dynamic Papers' IGCSE Computer Science (0478) topic bank.
// Source paper: 0478/12/M/J/26. Each mark scheme below is matched to the cited question part.
window.topicalQuestions = window.topicalQuestions || [];


// Verified O Level topical questions imported from Dynamic Papers.
// Source paper: Cambridge 2210/12/M/J/26 (May/June 2026).
// Each entry keeps its paper reference and matching mark-scheme source.
const oLevel2210MJ26P12 = [
  {
    id:"dp-2210-12-mj26-q1a", qualification:"O Level", topic:3, sub:"Input and output devices", difficulty:"Easy", type:"written", marks:1,
    paper:"2210/12/M/J/26 · Paper 12 · Question 1(a)",
    text:"A smartwatch has a built-in microphone that allows a person to use voice commands to control the smartwatch. Tick one box to show whether a microphone is an input, output, process or storage device.\nA. input\nB. output\nC. process\nD. storage [1]",
    markScheme:"A — input. [1 mark]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q1bc", qualification:"O Level", topic:1, sub:"Number systems and data representation", difficulty:"Medium", type:"written", marks:4,
    paper:"2210/12/M/J/26 · Paper 12 · Question 1(b)–(c)",
    text:"The smartwatch stores data that is displayed for the user.\n(b) Identify the smallest unit of data that is stored by the smartwatch. [1]\n\nThe current outdoor temperature is stored in a register as a two’s complement binary integer.\n(c)(i) Tick one box to show whether two’s complement is a base 2, base 8, base 10 or base 16 number system.\nA. base 2\nB. base 8\nC. base 10\nD. base 16 [1]\n(c)(ii) Give the two’s complement 8-bit binary integer for a temperature of 32°C. [1]\n(c)(iii) Give the two’s complement 8-bit binary integer for a temperature of –14°C. [1]",
    markScheme:"(b) Bit(s). [1]\n(c)(i) A — base 2. [1]\n(c)(ii) 00100000. [1]\n(c)(iii) 11110010. [1] Include leading zeros.",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q1d", qualification:"O Level", topic:3, sub:"Input and output devices", difficulty:"Easy", type:"written", marks:1,
    paper:"2210/12/M/J/26 · Paper 12 · Question 1(d)",
    text:"The smartwatch displays the current outdoor temperature. Identify one example of a sensor that would be built into the smartwatch. [1]",
    markScheme:"One from: accelerometer; light; temperature; proximity; infra-red; acoustic; magnetic field; moisture; humidity; pressure. [1] Do not accept motion, sound, touch or heart rate as stated in the source guidance.",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q2", qualification:"O Level", topic:3, sub:"Computer architecture and the CPU", difficulty:"Medium", type:"written", marks:8,
    paper:"2210/12/M/J/26 · Paper 12 · Question 2",
    text:"A computer has a central processing unit (CPU).\n(a) State the role of the CPU. [1]\n(b) The memory address register (MAR) and the memory data register (MDR) are two registers built into the CPU. Give two other registers that are built into the CPU. [2]\n(c) A value is fetched from random access memory (RAM) to the CPU. Explain how the MAR and MDR are used in this process. [3]\n(d) The CPU has a clock speed of 3 GHz. Describe what is meant by a 3 GHz clock speed. [2]",
    markScheme:"(a) One from: to process/execute data/instructions; to perform/carry out/run/process the fetch–decode–execute (FDE/FE) cycle. [1]\n(b) Two from: program counter (PC); current instruction register (CIR/IR); accumulator (ACC). Do not accept MAR or MDR, as these are given. [2]\n(c) Three marking points: the MAR stores/holds/contains the address/location for the value/data to be fetched in RAM; the address is sent/copied to the MAR; the MDR stores/holds/contains the value/data and the data is sent/copied to the MDR. [3]\n(d) 3 billion; this is the maximum number of instructions/FDE cycles/FE cycles/clock cycles processed per second. [2]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q3ad", qualification:"O Level", topic:1, sub:"Number systems", difficulty:"Medium", type:"written", marks:7,
    paper:"2210/12/M/J/26 · Paper 12 · Question 3(a)–(d)",
    text:"A video streaming service uses hexadecimal to display error codes when problems occur with their videos.\n(a) Tick one box to show which statement is incorrect about why hexadecimal is used to display error codes.\nA. Hexadecimal is easier to debug than binary.\nB. Hexadecimal is easier to read than binary.\nC. Hexadecimal uses less screen space than binary.\nD. Hexadecimal uses less storage space than binary. [1]\n(b) Convert the hexadecimal error codes 152 and 30F to binary numbers. [2]\n(c) Convert the binary numbers 010001110101 and 101011101000 to hexadecimal numbers. [2]\n(d) Convert the hexadecimal numbers 0A2 and 104 to denary numbers. [2]",
    markScheme:"(a) D. [1]\n(b) 152 = 0001 0101 0010; 30F = 0011 0000 1111. [2]\n(c) 010001110101 = 475; 101011101000 = AE8. [2]\n(d) 0A2 = 162; 104 = 260. [2] Include leading zeros where required.",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q3e", qualification:"O Level", topic:2, sub:"Packet switching and routers", difficulty:"Medium", type:"written", marks:5,
    paper:"2210/12/M/J/26 · Paper 12 · Question 3(e)",
    text:"The videos are stored on a web server. The data for the videos is sent from the web server to a user’s computer using packet switching.\n(i) Each packet of data is divided into three parts. One part is the payload. Give the names of the two other parts of a packet of data. [2]\n(ii) Explain the role of a router in packet switching. [3]",
    markScheme:"(i) Header; trailer. [2]\n(ii) Three from: examines/analyses/searches the packet to find/read the destination IP address; sends/transmits/forwards the packet towards its destination; determines/assigns/controls/selects the route/path each packet takes; selects the fastest/most efficient/shortest route or route with least traffic; uses/updates a routing table to keep track of efficient routes; checks/updates the packet hop count/time to live (TTL) and discards packets when the hop count is reached. [3]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q3f", qualification:"O Level", topic:3, sub:"Magnetic and solid-state storage", difficulty:"Medium", type:"written", marks:3,
    paper:"2210/12/M/J/26 · Paper 12 · Question 3(f)",
    text:"The web server uses magnetic storage.\n(i) One feature of magnetic storage is that it has moving parts. Give two other features of magnetic storage. [2]\n(ii) The video streaming service wants faster read and write speeds for its videos than are provided by magnetic storage. State which type of storage it should use. [1]",
    markScheme:"(i) Two from: it uses electromagnets; it has platters to store data; platters are divided into tracks and sectors; it has a read/write head/arm. [2]\n(ii) Solid-state storage / solid-state drive (SSD). [1]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q3g", qualification:"O Level", topic:1, sub:"Data compression", difficulty:"Medium", type:"written", marks:7,
    paper:"2210/12/M/J/26 · Paper 12 · Question 3(g)",
    text:"The video streaming service compresses its videos using lossless compression.\n(i) Give two reasons why the video streaming service chose lossless compression instead of lossy compression. [2]\n(ii) Give one advantage to the video streaming service of choosing lossy compression instead of lossless compression. [1]\n(iii) Explain how the videos are compressed using lossless compression. [4]",
    markScheme:"(i) Two from: the original version can be recovered; the videos will be the highest/high quality and quality will not be reduced; storage space is not a concern or file sizes are small enough with lossless compression. [2]\n(ii) One from: smaller file size; uses less storage/memory; shorter transmission time/faster upload or download; less bandwidth used; video less likely to buffer when streaming. [1]\n(iii) Four from: a compression algorithm is used (e.g. RLE); repeating frames/pixels are identified; repeating samples are identified for sound; repeating data is indexed; redundancy is eliminated / temporal redundancy is used; differences between each frame/amplitude are recorded. [4]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q4", qualification:"O Level", topic:2, sub:"Error detection and encryption", difficulty:"Medium", type:"written", marks:10,
    paper:"2210/12/M/J/26 · Paper 12 · Question 4",
    text:"An odd parity byte check is used to check for errors in data transmitted from a computer to a printer.\n(a) Three bytes of data need to be transmitted. Give the correct parity bit that would be added to each byte for an odd parity byte check. The bytes of data are 0101110, 1110111 and 1000100. Give the odd parity bit for each. [3]\n(b)(i) There is an error in the data after transmission. Explain why the error may not be detected by a parity byte check. [2]\n(b)(ii) Give two other error detection methods that could be used. [2]\n(c)(i) Give one method of encryption that could be used. [1]\n(c)(ii) State what is meant by an encryption key. [1]\n(c)(iii) State the name given to the encrypted data. [1]",
    markScheme:"(a) Parity bits: 1, 1, 1. [3]\n(b)(i) A transposition error has occurred / bits have been interchanged or changed places / an even number of bits has flipped; therefore the count of 1s/0s in the byte remains odd and still meets the parity setting. [2]\n(b)(ii) Two from: parity block check; even parity byte check; checksum; echo check; automatic repeat query/request (ARQ); cyclic redundancy check (CRC) or another valid method. Do not accept check digit. [2]\n(c)(i) Symmetric or asymmetric encryption. [1]\n(c)(ii) A string of characters/numbers used by an algorithm/cipher to encrypt/decrypt data. [1]\n(c)(iii) Ciphertext (cipher text). [1]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q5", qualification:"O Level", topic:5, sub:"Cyber security", difficulty:"Medium", type:"written", marks:10,
    paper:"2210/12/M/J/26 · Paper 12 · Question 5",
    text:"Cyber security threats are a problem when using the internet.\n(a) Complete the table by writing the missing terms and descriptions about cyber security threats. Each term and description must be different. Complete the table by writing the missing terms and descriptions. Each term and description must be different.\n\nDescription: An attack where a third party repeatedly tries to crack a password by entering different combinations.\nTerm: hacking\nDescription: An attack where multiple computers send a large number of requests to a web server with the aim of crashing it.\nTerm: spyware\nDescription: A security threat where software is used to analyse data packets during transmission. Any packets that look useful are sent to a malicious third party. [5]\n(b) Explain how access levels are used to help prevent a cyber security attack being successful. [5]",
    markScheme:"(a) Terms/descriptions: brute-force attack — repeatedly tries password combinations; hacking — unauthorised/illegal access to a user’s device, account or system; distributed denial of service (DDoS) — multiple computers send many requests to a web server to crash it; spyware — malware used to record/monitor a user’s keypresses; data interception / packet sniffing — software analyses transmitted packets and sends useful packets to a malicious third party. [5]\n(b) Five from: access levels limit/restrict a user’s access to data; users receive different permissions (e.g. read-only, read/write, no access, execute, administrator); an attacker can access only data permitted to that user; this can prevent deleting/editing/corrupting data; it can prevent users/attackers installing malware without administrator permission; it can prevent access to confidential/important data. [5]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q6", qualification:"O Level", topic:6, sub:"Artificial intelligence and cloud storage", difficulty:"Medium", type:"written", marks:10,
    paper:"2210/12/M/J/26 · Paper 12 · Question 6",
    text:"A student has an application (app) on their smartphone that can identify the name of a flower. The student takes a photograph of a flower; the app stores it as an image and searches a database for similar images.\n(a) Explain how the image is converted to binary for processing by the smartphone. [3]\n(b) The app uses artificial intelligence (AI) to identify the flower. Explain how the app can use AI to improve its ability to identify the correct name. [4]\n(c)(i) Give one advantage to the user of storing data in cloud storage instead of locally on the smartphone. [1]\n(c)(ii) Give two disadvantages to the user of storing data in cloud storage instead of locally on the smartphone. [2]",
    markScheme:"(a) Three from: the image is broken down/divided into pixels; each pixel is a single/one colour; each colour/pixel has a binary value. [3]\n(b) Four from: it can use machine learning by adapting its data/rules/processes; it can use image recognition; it can analyse/identify patterns in different flowers; it can use feedback from a user to identify/store successful or unsuccessful identifications; it can be trained with pictures to learn new characteristics of flowers. [4]\n(c)(i) One from: app data does not take up local device storage; the data does not need to be downloaded again for a new device; data can be accessed from any device; data remains accessible if the device is lost/broken. [1]\n(c)(ii) Two from: an internet connection is needed to access the data (and a slow/unstable connection can make the app difficult to use); if cloud storage fails or is unavailable, the app/data cannot be accessed; the user relies on a third party to keep personal data secure/private; access speed may be slower or more limited than local storage. [2]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  },
  {
    id:"dp-2210-12-mj26-q7", qualification:"O Level", topic:4, sub:"Low-level languages and IDEs", difficulty:"Medium", type:"written", marks:9,
    paper:"2210/12/M/J/26 · Paper 12 · Question 7",
    text:"A programmer uses a low-level language to write a program for a vending machine.\n(a) State what is meant by a low-level language. [1]\n(b) Identify two examples of a low-level language. [2]\n(c) Give an example of a translator that can be used for a low-level language. [1]\n(d) State two reasons why the programmer chose a low-level language instead of a high-level language. [2]\n(e) Identify three terms from this list that are functions of an IDE: auto-correction, binary converter, IP address, MAC address, machine independence, prettyprint, protocol identifier, run-time environment. [3]",
    markScheme:"(a) A language closer to binary/machine code / with little abstraction from instructions processed by the computer. [1]\n(b) Two from: assembly language; machine code/binary; object code. [2]\n(c) Assembler. [1]\n(d) Two from: program need not be portable; direct access/control of hardware; faster execution; can be written for specific hardware/use specialised hardware; more efficient memory use; smaller storage/file size. [2]\n(e) Auto-correction; run-time environment; prettyprint. [3]",
    sourceQuestion:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Question%20Paper%20%2012/",
    sourceMarkScheme:"https://dynamicpapers.com/paper/2026/11/2210%20Computer%20Science%20June%202026%20Mark%20Scheme%20%2012/",
    sourceName:"Dynamic Papers · Cambridge 2210/12/M/J/26"
  }
];

window.topicalQuestions = [...(window.topicalQuestions || []), ...oLevel2210MJ26P12];
