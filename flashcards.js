// Based on the Cambridge 2210 syllabus 2026-2028. One card per line: question|answer.
window.flashcards={
1:`Why do computers use binary?|All data must be converted to binary to be processed by logic gates and stored in registers.
Bases of denary, binary and hexadecimal?|10, 2 and 16.
Why is hexadecimal used?|It is shorter than binary and easier for humans to read.
When does 8-bit overflow occur?|When a result is greater than 255, too large for the register.
What does a logical shift do?|Moves bits left (multiplies) or right (divides). Bits shifted out are lost and zeros fill the gap.
How do you make a two's complement number negative?|Invert the bits of the positive value and add 1.
ASCII vs Unicode?|Unicode represents more characters, including other languages and emojis, but uses more bits each.
What are sample rate and sample resolution?|Samples taken per second, and bits per sample.
What are resolution and colour depth?|The number of pixels, and the number of bits used for each colour.
Order the units from nibble to EiB.|Nibble, byte, KiB, MiB, GiB, TiB, PiB, EiB.
How many MiB are in 1 GiB?|1024
Sound file size formula?|Sample rate × resolution × length in seconds, in bits (× channels if given).
Why compress a file?|Less storage and bandwidth, and shorter transmission time.
Lossy vs lossless?|Lossy permanently removes data. Lossless, such as run-length encoding, loses none.
Where is hexadecimal used?|MAC addresses, IPv6 addresses, colour codes and error codes.
How is text stored?|Each character has a unique binary code from a character set.
How is sound recorded digitally?|The wave is sampled at intervals and each sample is stored in binary.
Effect of raising image resolution or colour depth?|Better quality and a larger file.
Denary 25 in binary?|00011001
Hex 2F in denary?|47
What is a nibble?|4 bits.`,
2:`What is in a packet header?|Destination address, packet number and originator's address.
Three parts of a packet?|Header, payload and trailer.
Describe packet switching.|Data is split into packets, routers choose routes, packets may arrive out of order and are reordered.
Serial vs parallel?|One bit at a time on one wire, or several bits at once on several wires.
Simplex, half-duplex, full-duplex?|One way only; both ways but not at once; both ways at once.
Give benefits and a drawback of USB.|Simple to connect, detected automatically and can supply power. Cable length is limited.
How can transmission errors happen?|Interference causes data loss, gain or change.
How does a parity block check find an error?|Parity is checked for each byte and each column. Where they meet shows the wrong bit.
How do checksum and echo check work?|Checksum: a value is recalculated and compared. Echo: data is sent back and compared.
What is a check digit?|A digit calculated from the others to catch data entry errors, as in ISBNs and barcodes.
How does ARQ work?|Positive or negative acknowledgements and a timeout decide whether data is resent.
Why encrypt data?|So it is meaningless to anyone who intercepts it.
Symmetric vs asymmetric encryption?|One shared key, or a public key to encrypt and a private key to decrypt.
Why is data sent in packets?|Small pieces can take different routes, and only faulty ones need resending.
Why is parallel unsuitable for long distances?|Bits can arrive out of step (skew) and it costs more.
What does a timeout do in ARQ?|If no acknowledgement arrives in time, the data is sent again.
What is encryption's cipher text?|The unreadable text produced by encrypting plain text.
What does a packet trailer do?|Marks the end of the packet and can hold error checking data.`,
3:`What is a microprocessor?|An integrated circuit on a single chip.
Jobs of the ALU and CU?|ALU does arithmetic and logic. CU sends control signals and manages the cycle.
What do the PC and CIR hold?|The next instruction's address, and the instruction being processed.
What do the MAR, MDR and ACC hold?|The address in use, the data or instruction transferred, and interim results.
Name the three buses.|Address, data and control.
Describe the fetch stage.|PC to MAR, instruction from RAM to MDR, then to CIR. PC is incremented.
What affects CPU performance?|Number of cores, cache size and clock speed.
What is an instruction set?|The list of all machine code commands a CPU can process.
What is an embedded system?|A computer doing a dedicated function, as in a washing machine or car.
Name the three touch screen types.|Resistive, capacitive and infra-red.
Which sensor detects movement or tilt?|Accelerometer.
Which sensors suit soil water and acidity?|Moisture and pH sensors.
What is primary storage?|Memory the CPU accesses directly: RAM and ROM.
RAM vs ROM?|RAM is volatile and holds data in use. ROM is non-volatile and holds start-up instructions.
How does magnetic storage work?|Electromagnets read and write data on platters split into tracks and sectors.
How does optical storage work?|A laser creates and reads pits and lands.
How does solid-state storage work?|Flash memory (NAND or NOR) stores data using control gates and floating gates.
What is virtual memory?|Secondary storage used when RAM is full, with pages moved between them.
Cloud storage: one benefit and one drawback?|Access from anywhere, but it needs an internet connection.
What is a NIC and MAC address?|A card needed to join a network; its address is set at manufacture from manufacturer and serial codes.
Static vs dynamic IP address?|Static stays the same. Dynamic can change each time.
IPv4 vs IPv6?|IPv4 is 32-bit denary groups. IPv6 is 128-bit hexadecimal groups.
What does a router do?|Sends data to its destination, can assign IP addresses and connects a network to the internet.
What is Von Neumann architecture?|Instructions and data are stored in the same memory and processed by a CPU.
What is cache?|Small, very fast memory in or near the CPU holding frequently used data.
Laser vs inkjet printer?|Laser uses toner and a charged drum. Inkjet sprays drops of liquid ink.
What is an actuator?|A device that turns a signal into movement.
Which sensor detects a nearby object?|A proximity sensor.
What does the address bus carry?|Memory addresses, in one direction from the CPU.
What is a core?|A processing unit that can carry out the fetch-decode-execute cycle.
Which sensor measures sound?|Acoustic.`,
4:`System vs application software?|System software provides services the computer needs. Applications provide services the user needs.
Name functions of an operating system.|Manages files, memory, peripherals, multitasking, interrupts, security and accounts; provides an interface.
What runs applications?|Applications run on the OS, which runs on firmware (bootloader), which runs on hardware.
What handles an interrupt?|An interrupt service routine.
Give a software and a hardware interrupt.|Division by zero; pressing a key.
High-level vs low-level language?|High-level is easier to read, debug and port. Low-level can directly manipulate hardware.
What translates assembly language?|An assembler. Assembly language uses mnemonics.
Compiler vs interpreter?|Compiler translates everything into an executable and reports errors. Interpreter runs line by line and stops at an error.
When is each translator used?|Interpreter while developing; compiler for the final program.
Name IDE functions.|Code editor, run-time environment, translator, error diagnostics, auto-completion, auto-correction, prettyprint.
What is utility software?|System software that maintains the computer, such as anti-virus.
What is multitasking?|The OS switches processor time between tasks so they appear to run together.
Why are interrupts useful?|The processor can respond to events without constantly checking for them.
What is a device driver?|Software that lets the OS communicate with a peripheral.
What is firmware stored in?|Non-volatile memory such as ROM.`,
5:`Internet vs World Wide Web?|The internet is the infrastructure. The web is the websites and pages accessed over it.
What can a URL contain?|Protocol, domain name and web page or file name.
HTTP vs HTTPS?|Both transfer web pages. HTTPS encrypts the data.
Main purpose of a web browser?|To render HTML and display web pages.
How is a web page retrieved?|The browser asks a DNS for the IP address, requests the page from the web server and renders the HTML.
Session vs persistent cookie?|Session: deleted when the browser closes. Persistent: stays until it expires or is deleted.
What is blockchain?|A digital ledger of time-stamped records that cannot be altered.
What is a brute-force attack?|Trying many password combinations until one works.
What is data interception?|Stealing data while it is being transmitted.
What is a DDoS attack?|Many computers flood a server so real users cannot access it.
Virus vs worm?|A virus needs a host file and user action. A worm spreads across networks by itself.
Trojan, spyware, adware, ransomware?|Disguised malware; records activity; shows unwanted adverts; locks files for payment.
Phishing vs pharming?|A fake message tricks you into clicking. Malicious code redirects you to a fake site.
What is social engineering?|Manipulating people into giving away information or access.
Name ways to authenticate a user.|Username and password, biometrics, two-step verification.
What does a proxy server do?|Sits between user and web server, hides the IP address and filters traffic.
Name other security solutions.|Firewall, anti-malware, access levels, automatic updates, privacy settings, SSL, checking links and spelling.
What does a web server do?|Stores web pages and sends them when requested.
What is malware?|Software designed to harm a system or steal data.
What do access levels do?|Limit what each user can see or change.
What is a domain name?|The readable name of a website, such as example.com.
What does SSL do?|Encrypts data sent between a browser and a server.`,
6:`How does an automated system work?|A sensor sends data to a microprocessor, which compares it with stored values and signals an actuator.
What is robotics?|The design, construction and operation of robots.
Characteristics of a robot?|Mechanical structure, electrical components and it is programmable.
What is AI?|Simulation of intelligent behaviour by computers, using data and rules, reasoning and possibly learning.
Parts of an expert system?|Knowledge base, rule base, inference engine and interface.
What is machine learning?|A program that automatically adapts its own processes or data.
Give a benefit and drawback of automation.|Consistent, continuous work; high set-up and maintenance cost.
Why use robots in industry?|They repeat tasks accurately and can work in dangerous places.
What does an inference engine do?|Applies the rules to the knowledge base to reach a conclusion.
Give a drawback of using robots.|High initial cost, and some jobs may be lost.`,
7:`Stages of the program development life cycle?|Analysis, design, coding and testing.
What happens during analysis?|Abstraction, decomposition and identifying the problem and requirements.
What is a problem decomposed into?|Inputs, processes, outputs and storage.
Three ways to design a solution?|Structure diagrams, flowcharts and pseudocode.
How does a linear search work?|Checks each item in turn until found or the list ends.
How does a bubble sort work?|Compares and swaps neighbours, repeating until a pass makes no swaps.
How do totalling and counting differ?|Total adds each value. Count adds 1 each time.
How do you find a maximum?|Set it to the first value, then replace it whenever a larger one is found.
Name the validation checks.|Range, length, type, presence, format and check digit.
Name two verification checks.|Visual check and double entry check.
Normal vs abnormal test data?|Normal is accepted. Abnormal should be rejected.
Extreme vs boundary data?|Extreme: the largest or smallest accepted value. Boundary: that value and the one just rejected.
What does a trace table record?|Variables, outputs and prompts at each step of a dry run.
What is a structure diagram?|A chart breaking a system into sub-systems.
Flowchart shape for a decision?|A diamond.
Flowchart shape for input or output?|A parallelogram.
What is pseudocode?|A way of writing an algorithm in structured, code-like English.
Why use test data?|To check a program gives the expected results and find errors.`,
8:`Basic data types?|INTEGER, REAL, CHAR, STRING, BOOLEAN.
How do you declare a constant?|CONSTANT Name ← value
Three programming constructs?|Sequence, selection and iteration.
Name the loop types.|FOR (count-controlled), WHILE (pre-condition), REPEAT UNTIL (post-condition).
When would you use CASE?|To choose between several paths based on one variable's value.
MOD(10,3) and DIV(10,3)?|1 and 3.
Name the string operations.|LENGTH, SUBSTRING, UCASE and LCASE.
What does RANDOM() return?|A random number from 0 to 1 inclusive.
What does ROUND(x, 2) do?|Rounds x to 2 decimal places.
Procedure vs function?|A function returns a value and is used in an expression. A procedure is run with CALL.
Local vs global variable?|Usable only in its subroutine, or throughout the program.
What makes a program maintainable?|Meaningful identifiers, comments, procedures and functions.
How do you declare a 2D array?|DECLARE Grid : ARRAY[1:3, 1:3] OF CHAR
File commands?|OPENFILE (READ or WRITE), READFILE, WRITEFILE, CLOSEFILE.
How long should the scenario question take?|About 30 minutes. It is worth 15 marks.
What is iteration?|Repeating a set of statements.
What is a parameter?|A value passed into a procedure or function.
What does <> mean?|Not equal to.
What is nesting?|Placing one statement, such as a loop, inside another.
What does SUBSTRING("Computer", 1, 4) give?|Comp
What is an array index?|The number giving an element's position.`,
9:`Field vs record?|A field is one item of data. A record is all the fields about one thing.
What is a primary key?|A field that uniquely identifies each record.
Database data types?|Text/alphanumeric, character, Boolean, integer, real, date/time.
What do SELECT, FROM and WHERE do?|Choose fields, name the table and set the condition.
How do you sort in descending order?|ORDER BY field DESCENDING, as named in the syllabus.
SUM vs COUNT?|SUM totals a numeric field. COUNT counts matching records.
AND vs OR in a query?|AND needs both conditions. OR needs at least one.
What is a database?|An organised collection of data.
Best data type for a phone number?|Text, so leading zeros are kept.
Why validate database fields?|To stop unreasonable data being entered.
What does COUNT do in SQL?|Counts the records that match the condition.`,
10:`When is AND 1?|When both inputs are 1.
When is OR 1?|When at least one input is 1.
What does NOT do?|Inverts its single input.
When is NAND 0?|When both inputs are 1.
When is NOR 1?|When both inputs are 0.
When is XOR 1?|When the inputs differ.
Rows in a 3-input truth table?|8
Should you simplify a drawn circuit?|No. Draw it exactly as the statement describes.
Which gate has only one input?|NOT.
Logic expression: A and not B?|A AND (NOT B)
How many inputs can a circuit have in the exam?|At most three, with one output.
What is a truth table?|A list of every input combination with its output.
A OR B when A=0, B=0?|0`};

// A Level 9618: keys 101-108 = Paper 1, 113-120 = Paper 3.
Object.assign(window.flashcards,{
101:`Binary vs decimal prefixes?|kibi = 1024 (2^10); kilo = 1000 (10^3).
What is BCD used for?|Each denary digit stored in 4 bits, e.g. digital displays and currency.
Range of 8-bit two's complement?|-128 to +127.
Bitmap file size (excluding header)?|Width × height × colour depth, in bits.
Vector graphic contents?|A drawing list of objects and their properties; scales without pixelation.
How does run-length encoding work?|Replaces runs of repeated values with the value and a count. Lossless.`,
102:`LAN vs WAN?|LAN covers a small area with own hardware; WAN covers a large area, often using third-party links.
Thin vs thick client?|Thin relies on the server for processing and storage; thick does most locally.
What does a router do (A Level)?|Forwards packets between networks using IP addresses.
What is CSMA/CD?|Listen before sending; on collision, stop and retry after a random delay.
Public vs private IP address?|Public is reachable over the internet; private is used only inside a LAN.
What does DNS do?|Translates a domain name into an IP address.`,
103:`SRAM vs DRAM?|SRAM uses flip-flops, is faster, used for cache. DRAM uses capacitors, needs refreshing, used for main memory.
PROM, EPROM, EEPROM?|Programmed once; erased with UV light; erased electrically.
What is a buffer?|Temporary store that compensates for speed differences between devices.
Monitoring vs control system?|Control uses actuators and feedback to change conditions; monitoring only observes.
When is NAND output 0?|Only when all inputs are 1.`,
104:`Role of the PC and MAR?|PC holds the next instruction's address; MAR holds the address being accessed.
Fetch stage in register notation?|MAR ← [PC]; PC ← [PC] + 1; MDR ← [[MAR]]; CIR ← [MDR]
Three system buses?|Address (one-way), data (two-way), control (two-way).
What does a two-pass assembler's first pass do?|Builds the symbol table of labels and addresses.
Direct vs indirect addressing?|Direct: operand is the data's address. Indirect: operand is the address holding that address.
What does AND with a mask do?|Tests or clears chosen bits.`,
105:`Why does a computer need an operating system?|It manages hardware resources and provides a user interface.
What does defragmentation do?|Puts each file's blocks together on a magnetic disk, reducing head movement.
What is a DLL?|Library code loaded at run time and shared between programs.
Compiler vs interpreter (A Level)?|Compiler translates the whole program first; interpreter translates and runs line by line.
Two IDE debugging features?|Breakpoints and single stepping (also variable watch windows).`,
106:`Security vs privacy vs integrity?|Protection against loss or unauthorised access; control over who sees data; accuracy and consistency of data.
What is pharming?|Redirecting users to a fake website, e.g. by altering DNS or using malware.
What does a firewall do?|Filters incoming and outgoing traffic against set rules.
Validation vs verification?|Validation checks data is reasonable; verification checks it was entered or transferred accurately.
What is a checksum?|A value calculated from a data block, recalculated by the receiver to detect errors.`,
107:`Why join BCS or IEEE?|Code of conduct, training and professional credibility.
Free Software Foundation licence freedoms?|Run, study, change and share the software.
Shareware vs freeware?|Shareware is a free trial then paid; freeware is free but copyright is kept.
Why does copyright exist?|To protect the creator's work from unauthorised copying and use.
Give one AI impact issue.|Job losses, or biased decisions from biased training data.`,
108:`Limitations of a file-based approach?|Data redundancy, inconsistency and program-data dependence.
First normal form?|Atomic values and no repeating groups.
Second and third normal form?|2NF: no partial key dependencies. 3NF: also no non-key dependencies.
What is referential integrity?|Every foreign key value matches an existing primary key (or is null).
DDL vs DML?|DDL defines the structure; DML queries and changes the data.
What does a data dictionary hold?|Metadata: table, field, type and relationship definitions.`,
113:`Composite vs non-composite type?|Composite is built from other types (record, set, class); non-composite is not (enumerated, pointer).
Serial vs sequential file?|Serial keeps arrival order; sequential is ordered by a key field.
What is a hashing collision?|Two keys give the same address; use the next free slot or an overflow area.
Parts of floating-point storage?|Mantissa and exponent, both two's complement.
Normalised mantissa starts with?|01 if positive, 10 if negative.
Mantissa vs exponent bits trade-off?|More mantissa bits: precision. More exponent bits: range.`,
114:`What is a protocol?|An agreed set of rules for communication.
TCP/IP layers, top down?|Application, transport, internet, link.
SMTP vs POP3 vs IMAP?|SMTP sends mail; POP3 downloads it; IMAP syncs it while it stays on the server.
Circuit vs packet switching?|Circuit reserves one dedicated path; packets are routed independently and share links.
BitTorrent: seed vs leech?|A seed has the whole file and uploads; a leech mostly downloads and shares little.`,
115:`RISC features?|Few simple fixed-length instructions, many registers, easy pipelining.
Flynn's four architectures?|SISD, SIMD, MISD, MIMD.
What is virtualisation?|Running guest operating systems as virtual machines on a host.
Half adder vs full adder?|Full adder also takes a carry in.
SR vs JK flip-flop?|JK removes SR's invalid state: J=K=1 toggles.
Why use a Karnaugh map?|To simplify Boolean expressions and avoid race hazards.
De Morgan's laws?|NOT(A·B) = A' + B'; NOT(A+B) = A'·B'`,
116:`Five process management states to know?|New, ready, running, blocked, terminated (ready/running/blocked are the core three).
What is round robin scheduling?|Each process gets a time slice in turn.
Paging vs segmentation?|Pages are fixed size; segments are variable-size logical blocks.
What is disk thrashing?|Constant page swapping leaves little time for processing.
Stages of compilation?|Lexical analysis, syntax analysis, code generation, optimisation.
RPN of (a+b)*c?|a b + c *`,
117:`Symmetric vs asymmetric encryption (A Level)?|One shared key; a public and private key pair.
What is quantum cryptography for?|Detectably secure key exchange using photons.
Purpose of SSL/TLS?|Encrypted, authenticated client-server connections, e.g. HTTPS.
What is in a digital certificate?|Owner, public key, serial number, expiry date and the CA's signature.
How is a digital signature made?|Hash the message, then encrypt the digest with the sender's private key.`,
118:`When does A* find the shortest path?|When its heuristic never overestimates the remaining cost.
Supervised vs unsupervised learning?|Labelled data; unlabelled data where patterns are found.
What is reinforcement learning?|Learning by trial and error using rewards and penalties.
What is deep learning?|Neural networks with many hidden layers.
What does back propagation do?|Feeds errors backwards to adjust weights.`,
119:`Binary search requirement and complexity?|Sorted data; O(log n).
Bubble vs insertion sort worst case?|Both O(n²).
LIFO and FIFO structures?|Stack is LIFO; queue is FIFO.
What does recursion need?|A base case and a general case that moves towards it.
What happens when recursion unwinds?|Stacked return addresses and local variables are popped in reverse order.`,
120:`What is encapsulation?|Bundling data and methods, with private attributes accessed via methods.
What is inheritance and polymorphism?|A subclass takes on a parent's members; a method behaves differently by class.
Declarative programming?|State facts and rules, then query a goal.
When use random file access?|To go straight to a record using its address, e.g. from a hash.
What is exception handling for?|Dealing with run-time errors without crashing.`
});
