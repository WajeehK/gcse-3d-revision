const r = String.raw;
// [id, title, boards('' = all), flags, keyPoints, equations, tip]
// Boards: A AQA 8525 · E Edexcel 1CP2 · O OCR J277 · W Eduqas · I Edexcel IG 4CP0 · C Cambridge IGCSE 0478
export default { id: 'computing', name: 'Computer Science', units: [
['Algorithms & computational thinking', [
['cs-thinking', 'Computational thinking, flowcharts & trace tables', '', '', [
  'Decomposition breaks a problem into smaller sub-problems; abstraction removes detail that is not needed.',
  'Algorithmic thinking means writing a precise sequence of steps that always solves the problem.',
  'Algorithms are written as pseudocode or flowcharts (terminator, process, decision, input/output).',
  'A trace table records the value of each variable as an algorithm runs, line by line.'], [], 'In a trace table, only write a new value in a row when that variable actually changes.'],
['cs-searching', 'Searching algorithms', '', '', [
  'Linear search checks every item in turn; it works on unsorted lists.',
  'Binary search needs a sorted list: compare with the middle item and discard half each time.',
  'Binary search on n items takes at most about log₂n comparisons (1,000 items → about 10).',
  'Linear search is simpler and fine for short lists; binary search is far faster for long ones.'], [], 'Be able to state the midpoint chosen at each step of a binary search, including how your board rounds (e.g. round down).'],
['cs-sorting', 'Sorting algorithms', '', '', [
  'Bubble sort compares adjacent pairs and swaps them; repeat passes until no swaps are made.',
  'Insertion sort builds a sorted section, inserting each new item into its correct place.',
  'Merge sort splits the list into single items, then merges pairs of sorted lists back together.',
  'Merge sort is much faster on large lists but uses more memory; bubble sort is simple but slow.'], [], 'For bubble sort, show the whole list after each pass, not just the swap.'],
]],
['Programming', [
['cs-programming', 'Variables, data types, selection & iteration', '', '', [
  'Data types: integer, real (float), Boolean, character and string; casting converts between them.',
  'The three programming constructs are sequence, selection (IF / CASE) and iteration (loops).',
  'Count-controlled loops (FOR) repeat a set number of times; condition-controlled loops (WHILE, REPEAT UNTIL) repeat until a condition changes.',
  'Operators: arithmetic (+ − * / MOD DIV ^), comparison (== != < > <= >=) and Boolean (AND OR NOT).'], [], 'MOD gives the remainder (17 MOD 5 = 2) and DIV gives the whole-number quotient (17 DIV 5 = 3).'],
['cs-data-structures', 'Arrays, records & string handling', '', '', [
  'An array stores many values of the same data type under one identifier, accessed by index (usually from 0).',
  'A 2D array is like a table: scores[row][column].',
  'A record groups related fields of different data types (e.g. name: string, age: integer).',
  'String handling: length, substring, concatenation, upper/lower case and character codes.'], [], 'State whether your index starts at 0 or 1 and stay consistent.'],
['cs-subroutines', 'Subroutines, parameters & scope', '', '', [
  'A subroutine is a named block of code: a function returns a value, a procedure does not.',
  'Parameters pass data into a subroutine; arguments are the actual values passed.',
  'Local variables exist only inside their subroutine; global variables can be used anywhere.',
  'Subroutines make code easier to read, test, reuse and maintain.'], [], 'Explain advantages of subroutines in context: name the repeated task in the scenario.'],
['cs-robust', 'Robust programs, validation & testing', '', '', [
  'Defensive design anticipates misuse: input validation, authentication and maintainable code.',
  'Validation checks: range, length, presence, type and format. Verification (double entry, proofreading) checks data was entered correctly.',
  'Syntax errors break the language rules; logic errors run but give the wrong result.',
  'Test data: normal, boundary (edge) and erroneous (invalid). Iterative testing happens during development, final testing at the end.'], [], 'Validation cannot check that data is correct, only that it is sensible.'],
]],
['Data representation', [
['cs-number', 'Binary, denary & hexadecimal', '', '', [
  'Computers use binary because their circuits have two states (on/off).',
  'Units: bit, nibble (4 bits), byte (8 bits); kilobyte = 1000 bytes (or kibibyte = 1024, depending on board).',
  'An 8-bit binary number has place values 128, 64, 32, 16, 8, 4, 2, 1 and stores 0–255.',
  'Hexadecimal is base 16 (0–9, A–F); one hex digit = one nibble. Programmers use it because it is shorter and easier to read than binary.'], [], 'Convert binary → hex by splitting into nibbles: 1101 0110 = D6.'],
['cs-binary-arith', 'Binary addition, overflow & shifts', '', '', [
  'Binary addition rules: 0+0=0, 0+1=1, 1+1=10 (write 0, carry 1), 1+1+1=11.',
  'Overflow happens when a result is too big for the number of bits available.',
  'A left shift by n places multiplies by 2ⁿ; a logical right shift divides by 2ⁿ (losing remainders).',
  'Two’s complement represents negative numbers: the most significant bit is worth −128 in 8 bits (Edexcel, Cambridge, Edexcel IG).'], [], 'Show the carries above the sum and circle any carry out of the last column as overflow.'],
['cs-text', 'Characters: ASCII & Unicode', '', '', [
  'A character set maps each character to a binary code.',
  'ASCII uses 7 bits (128 characters); extended ASCII uses 8 bits (256).',
  'Unicode uses more bits (up to 32) to represent characters from every language and emoji.',
  'Codes are ordered: ‘A’ = 65, ‘B’ = 66… ‘a’ = 97; so ‘a’ − ‘A’ = 32.'], [], 'Explain the trade-off: Unicode covers more characters but needs more storage per character.'],
['cs-images', 'Representing images', '', '', [
  'A bitmap image is a grid of pixels; each pixel stores a binary colour code.',
  'Resolution is the number of pixels (width × height); colour depth is the bits per pixel.',
  'Number of colours = 2^(colour depth).',
  'File size (bits) = width × height × colour depth; metadata (width, height, colour depth) is also stored.'], [r`\text{size (bits)} = W \times H \times \text{colour depth}`], 'Divide by 8 to give bytes, then by 1000 for kB.'],
['cs-sound', 'Representing sound', 'AEOWIC', '', [
  'Analogue sound is sampled: its amplitude is measured at regular intervals and stored as binary.',
  'Sample rate is samples per second (Hz); bit depth is the bits per sample.',
  'Higher sample rate and bit depth give a more accurate recording but a larger file.',
  'File size (bits) = sample rate × bit depth × duration (s) × channels.'], [r`\text{size} = \text{rate} \times \text{depth} \times \text{seconds}`], 'CD quality is 44,100 Hz at 16 bits.'],
['cs-compression', 'Compression: lossy, lossless, RLE & Huffman', '', '', [
  'Compression reduces file size: faster transfer, less storage and bandwidth.',
  'Lossy compression permanently removes data (JPEG, MP3); lossless keeps all data (PNG, ZIP).',
  'Run-length encoding stores runs as (count, value) pairs: AAAABB → 4A 2B.',
  'Huffman coding (AQA) gives the most frequent characters the shortest codes, using a binary tree.'], [], 'Text and program files must use lossless compression: losing a character would change the meaning.'],
]],
['Computer systems', [
['cs-logic', 'Boolean logic & logic gates', '', '', [
  'AND outputs 1 only if both inputs are 1; OR outputs 1 if either input is 1; NOT inverts.',
  'XOR outputs 1 if exactly one input is 1 (AQA, Cambridge, Edexcel, Edexcel IG).',
  'NAND and NOR are NOT AND and NOT OR (Cambridge, Edexcel IG).',
  'A truth table lists every combination of inputs: 2ⁿ rows for n inputs.'], [], 'Work through a circuit in stages: add a column to the truth table for each intermediate gate.'],
['cs-architecture', 'CPU architecture & the fetch–execute cycle', '', '', [
  'Von Neumann architecture stores both data and instructions in the same memory.',
  'CPU parts: ALU (calculations and logic), CU (decodes and controls), cache, clock and registers (PC, MAR, MDR, CIR, ACC).',
  'Fetch: PC → MAR, instruction → MDR → CIR, PC increments. Decode in the CU. Execute.',
  'Performance depends on clock speed, number of cores and cache size.'], [], 'Doubling cores does not double speed: not every task can be split up.'],
['cs-memory', 'Memory & secondary storage', '', '', [
  'RAM is volatile, read/write and holds running programs and data; ROM is non-volatile and holds the boot-up instructions (BIOS).',
  'Virtual memory uses secondary storage when RAM is full, but it is much slower.',
  'Secondary storage types: magnetic (HDD), solid state (SSD, flash) and optical (CD, DVD, Blu-ray).',
  'Compare storage by capacity, speed, portability, durability, reliability and cost per GB.'], [], 'Always justify a storage choice using the scenario: e.g. an SSD in a laptop because it has no moving parts.'],
['cs-software', 'Operating systems & utility software', '', '', [
  'The operating system manages memory, the processor (multitasking), peripherals (via drivers), users and files.',
  'It provides a user interface (GUI or command line).',
  'Utility software maintains the computer: encryption, defragmentation, compression and backup.',
  'Defragmentation rearranges file pieces on a hard disk so they are contiguous; it is not needed on SSDs.'], [], 'Full backups copy everything; incremental backups copy only files changed since the last backup.'],
['cs-languages', 'Languages, translators & IDEs', '', '', [
  'High-level languages are portable and easy to read; low-level languages (machine code, assembly) give direct hardware control.',
  'A compiler translates the whole program into an executable at once and reports all errors at the end.',
  'An interpreter translates and runs one line at a time, stopping at the first error.',
  'An assembler translates assembly language into machine code. An IDE offers an editor, error diagnostics, a run-time environment and a translator.'], [], 'Compiled programs run faster and the source code is not shared; interpreted code is easier to debug.'],
]],
['Networks & security', [
['cs-networks', 'Networks, topologies & hardware', '', '', [
  'A LAN covers a small area using owned hardware; a WAN covers a large area using third-party links.',
  'Star topology: every device connects to a central switch; mesh: devices connect to many others.',
  'Hardware: NIC, switch, router, wireless access point, transmission media (copper, fibre, wireless).',
  'Performance depends on bandwidth, number of users, transmission media, errors and latency.'], [], 'A star network fails completely if the central switch fails; a mesh keeps working if one link fails.'],
['cs-protocols', 'Protocols, layers & packet switching', '', '', [
  'A protocol is a set of rules for communication: TCP/IP, HTTP(S), FTP, SMTP, POP, IMAP.',
  'The TCP/IP model has four layers: application, transport, internet and link.',
  'Packet switching splits data into packets with a header (source, destination, sequence number); each packet may take a different route and is reassembled.',
  'IP addresses identify devices on a network (IPv4 32-bit, IPv6 128-bit); MAC addresses are fixed to a NIC.'], [], 'Layers mean each one can be changed without affecting the others.'],
['cs-security', 'Cyber security: threats & prevention', '', '', [
  'Threats: malware (viruses, worms, trojans, ransomware, spyware), phishing, social engineering, brute-force attacks, denial of service, data interception, SQL injection.',
  'Prevention: firewalls, anti-malware, encryption, strong passwords, two-factor authentication, user access levels, penetration testing, physical security.',
  'People are often the weakest point: training reduces social engineering.',
  'A longer password with more character types massively increases the number of combinations an attacker must try.'], [], 'Match each threat to a specific prevention and say how it helps.'],
]],
['Data & impacts', [
['cs-databases', 'Databases & SQL', 'AOWIC', '', [
  'A relational database stores data in tables of records (rows) and fields (columns).',
  'A primary key uniquely identifies each record; a foreign key links to the primary key of another table.',
  'SQL: SELECT fields FROM table WHERE condition ORDER BY field ASC/DESC.',
  'Linking tables reduces data redundancy and inconsistency.'], [], 'Use exact field names from the question, and quote text values: WHERE Town = "Leeds".'],
['cs-impacts', 'Ethical, legal & environmental impacts', 'AEOWI', '', [
  'Legislation: Data Protection Act 2018 (UK GDPR), Computer Misuse Act 1990, Copyright, Designs and Patents Act 1988.',
  'Ethical issues: privacy, surveillance, digital divide, automation and jobs, AI bias.',
  'Environmental issues: energy use of data centres, e-waste and mining of rare metals.',
  'Open-source software can be viewed and changed; proprietary software is closed and usually paid for.'], [], 'In extended answers, discuss more than one stakeholder and give both sides.'],
]],
] };
