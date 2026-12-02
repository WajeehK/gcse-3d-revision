// Practice questions for computing (original, written for Folio). Format: see src/core/qparse.js
import { parse } from '../core/qparse.js';
export default parse(String.raw`
@ cs-thinking
? What is abstraction?
+ Removing unnecessary detail to focus on what is important
- Breaking a problem into smaller parts
- Writing code in a high-level language
- Testing a program with extreme data
= e.g. a London Underground map leaves out real distances.
? What is decomposition?
+ Breaking a problem down into smaller, more manageable sub-problems
- Removing detail from a problem
- Converting code to machine code
- Sorting data into order
= Each part can be solved separately.
? In a flowchart, which shape shows a decision?
+ A diamond
- A rectangle
- A parallelogram
- A rounded rectangle
= Decisions have Yes/No branches.
? Which flowchart shape is used for input or output?
+ A parallelogram
- A diamond
- A rectangle
- A circle
= Rectangles are processes.
? What is a trace table used for?
+ Recording the values of variables as an algorithm runs, to find errors or the output
- Drawing flowcharts
- Storing data permanently
- Compressing files
= Each row shows the state after a step.
# 4
Complete a trace table for this algorithm.
~~~
total = 0
for i in range(1, 5):
    total = total + i * 2
print(total)
~~~
* i = 1, total = 2 (1)
* i = 2, total = 6 (1)
* i = 3, total = 12 and i = 4, total = 20 (1)
* output 20 (1)
# 2
Explain how abstraction is used in a satellite navigation map.
* unnecessary details such as individual buildings / trees are removed (1)
* only roads, junctions and key landmarks are shown, making routes easier to follow (1)
# 3
Write an algorithm (pseudocode or flowchart description) that asks for a test mark out of 100 and outputs "Pass" if the mark is 40 or more and "Fail" otherwise.
* input the mark (1)
* if mark >= 40 (1)
* output "Pass", else output "Fail" (1)
@ cs-searching
? Which search requires the data to be sorted?
+ Binary search
- Linear search
- Both
- Neither
= Binary search halves the list each time.
? What is the maximum number of comparisons a binary search needs for 16 items?
+ 5
- 16
- 8
- 4
= 16 → 8 → 4 → 2 → 1: up to 5 comparisons.
? How does a linear search work?
+ It checks each item in turn until the target is found or the list ends
- It looks at the middle item first
- It sorts the list first
- It checks only the first and last items
= Works on unsorted data.
? A binary search looks for 9 in [1, 3, 5, 7, 9, 11, 13]. Which item is checked first?
+ 7
- 1
- 9
- 13
= The middle item of 7 items is the 4th.
? What is an advantage of linear search?
+ It works on unsorted lists
- It is always faster
- It halves the list each time
- It needs no loop
= Simple to code too.
# 3
Show the stages of a binary search for 30 in the list [4, 9, 15, 22, 30, 41, 52].
* middle item is 22; 30 > 22, so discard the left half (1)
* new list [30, 41, 52]; middle is 41; 30 < 41, so discard the right half (1)
* check 30: found (1)
# 2
Give one advantage and one disadvantage of binary search compared with linear search.
* advantage: much faster / fewer comparisons for large lists (1)
* disadvantage: the list must be sorted first / more complex to code (1)
# 3
Write a linear search in a high-level language that outputs the position of a name in an array called names, or "Not found".
* loop through every index of the array (1)
* compare each item with the target and output the index if equal (1)
* output "Not found" if the loop ends without a match (1)
@ cs-sorting
? How does a bubble sort work?
+ It compares adjacent items and swaps them if they are in the wrong order, repeating passes
- It splits the list in half repeatedly and merges
- It inserts each item into a sorted part
- It picks a random item
= It stops when a pass makes no swaps.
? Which sort uses a divide and conquer approach?
+ Merge sort
- Bubble sort
- Insertion sort
- Linear sort
= The list is split into single items then merged.
? After the first pass of a bubble sort on [5, 1, 4, 2], the list is…
+ [1, 4, 2, 5]
- [1, 2, 4, 5]
- [5, 4, 2, 1]
- [1, 5, 4, 2]
= The largest item bubbles to the end.
? An advantage of merge sort over bubble sort is…
+ it is much faster for large lists
- it uses less memory
- it is easier to code
- it only works on sorted data
= Bubble sort is slow on large lists.
? Insertion sort works by…
+ taking each item in turn and inserting it into the correct place in a sorted section
- swapping the first and last items
- splitting lists in half
- searching for the smallest item only
= The sorted section grows from the left.
# 3
Show the steps of a merge sort on [7, 3, 8, 2].
* split into [7, 3] and [8, 2], then into single items [7] [3] [8] [2] (1)
* merge into [3, 7] and [2, 8] (1)
* merge into [2, 3, 7, 8] (1)
# 4
Show each pass of a bubble sort on [6, 2, 9, 1] until it is sorted.
* pass 1: [2, 6, 1, 9] (1)
* pass 2: [2, 1, 6, 9] (1)
* pass 3: [1, 2, 6, 9] (1)
* pass 4 makes no swaps, so the sort ends (1)
# 2
Give two differences between bubble sort and insertion sort.
* bubble sort swaps adjacent items over repeated passes; insertion sort inserts each item into a sorted part (1)
* insertion sort is usually faster on nearly-sorted data / fewer comparisons (1)
@ cs-programming
? Which data type would store the value 3.75?
+ Real (float)
- Integer
- Boolean
- Character
= Reals have a decimal part.
? What does @@17 MOD 5@@ give?
+ 2
- 3
- 3.4
- 12
= MOD gives the remainder.
? What does @@17 DIV 5@@ give?
+ 3
- 2
- 3.4
- 85
= DIV gives the whole-number part of division.
? Which construct repeats a block of code a fixed number of times?
+ A count-controlled (FOR) loop
- An IF statement
- A WHILE loop with a condition
- A function call
= WHILE loops are condition-controlled.
? What is the difference between a variable and a constant?
+ A variable can change while the program runs; a constant cannot
- A constant can change; a variable cannot
- They are the same
- A constant is only used in loops
= Constants make code easier to read and maintain.
# 3
Write a program that asks the user to enter numbers until they enter 0, then outputs the total.
* uses a condition-controlled loop that stops when 0 is entered (1)
* adds each number to a running total (1)
* outputs the total after the loop (1)
# 2
State the output of this code.
~~~
x = 10
while x > 1:
    x = x // 2
    print(x)
~~~
* outputs 5, 2 (1)
* then 1 (1)
# 3
Explain the three basic programming constructs.
* sequence: instructions run in order (1)
* selection: a condition decides which path to take, e.g. IF (1)
* iteration: code is repeated, e.g. FOR / WHILE loops (1)
@ cs-data-structures
? What is an array?
+ A data structure that stores items of the same data type under one identifier
- A single variable
- A type of loop
- A file stored on disk
= Items are accessed using an index.
? In @@scores = [12, 7, 9]@@, what is @@scores[1]@@ (index from 0)?
+ 7
- 12
- 9
- 1
= Index 0 is 12; index 1 is 7.
? What is a record?
+ A data structure that groups related fields of different data types
- A list of identical items
- A loop
- A Boolean value
= e.g. a student with name, age and form.
? What does @@len("Hello")@@ return?
+ 5
- 4
- 6
- "H"
= It counts the characters.
? What is concatenation?
+ Joining two strings together
- Splitting a string
- Converting a string to an integer
- Finding a character
= e.g. "data" + "base" gives "database".
# 3
A 2D array @@grid@@ has 3 rows and 4 columns. Write code that outputs every value in the array.
* outer loop through rows (1)
* inner loop through columns (1)
* output @@grid[row][col]@@ (1)
# 2
@@word = "COMPUTER"@@. State the result of @@word[0:3]@@ and @@word.lower()@@.
* "COM" (1)
* "computer" (1)
# 2
Explain why an array is better than separate variables for storing 30 test scores.
* one identifier can store all 30 values (1)
* a loop can process every score, so the code is shorter and easier to maintain (1)
@ cs-subroutines
? What is the difference between a function and a procedure?
+ A function returns a value; a procedure does not have to
- A procedure returns a value; a function does not
- They are identical
- Functions cannot take parameters
= Both are subroutines.
? What is a parameter?
+ A value passed into a subroutine
- A loop counter
- A global variable
- An error message
= The actual value is called an argument.
? A local variable is…
+ only accessible inside the subroutine where it is declared
- accessible everywhere in the program
- a constant
- stored on the hard disk
= It is deleted when the subroutine ends.
? Which is an advantage of using subroutines?
+ Code can be reused and tested separately
- Programs always run faster
- No variables are needed
- Programs need no testing
= They also make code easier to read.
? What does this function return for @@square(4)@@? @@def square(n): return n * n@@
+ 16
- 8
- 4
- 2
= 4 × 4 = 16.
# 3
Write a function called @@area@@ that takes the width and height of a rectangle as parameters and returns the area.
* function definition with two parameters (1)
* calculates width × height (1)
* returns the result (1)
# 2
Explain why local variables are good practice.
* they cannot be changed accidentally by other parts of the program (1)
* memory is freed when the subroutine ends / the same name can be reused elsewhere (1)
# 2
Give two benefits of using subroutines in a large program.
* reuse code without rewriting it (1)
* different programmers can work on different subroutines / easier to debug (1)
@ cs-robust
? Which validation check makes sure an age is between 0 and 120?
+ Range check
- Length check
- Presence check
- Format check
= It checks a value lies within limits.
? What is authentication?
+ Confirming the identity of a user, e.g. with a username and password
- Checking a value is in range
- Removing errors from code
- Encrypting data
= It protects against misuse.
? Which test data is on the edge of what should be accepted?
+ Boundary data
- Normal data
- Erroneous data
- Random data
= e.g. 0 and 120 for an age range.
? What is a logic error?
+ An error that lets a program run but give an incorrect result
- A spelling mistake in a keyword
- An error that stops the program translating
- A hardware fault
= Syntax errors break the language rules.
? What is iterative testing?
+ Testing each module as it is developed
- Testing once at the end
- Testing only with normal data
- Never testing
= Final testing is done when the program is complete.
# 3
A program accepts a mark out of 50. Give one example of normal, boundary and erroneous test data.
* normal: e.g. 25 (1)
* boundary: 0 or 50 (1)
* erroneous: e.g. 75 / "ten" / −5 (1)
# 3
Write code that keeps asking for a password until it is at least 8 characters long.
* loop (e.g. while) (1)
* checks @@len(password) < 8@@ (1)
* asks again inside the loop / exits when valid (1)
# 2
Explain two ways to make a program more maintainable.
* use comments / meaningful variable names (1)
* use subroutines / indentation (1)
@ cs-number
? What is the binary number 1011 in denary?
+ 11
- 13
- 9
- 1011
= 8 + 2 + 1.
? What is 200 in hexadecimal?
+ C8
- 8C
- C2
- 200
= 200 = 12 × 16 + 8.
? What is the largest denary number that can be stored in 8 bits?
+ 255
- 256
- 128
- 8
= 2⁸ − 1 = 255 (00000000 to 11111111).
? Why do programmers use hexadecimal?
+ It is shorter and easier for humans to read than binary
- Computers process hex directly
- It uses less storage
- It is more accurate
= One hex digit = 4 bits.
? What is hexadecimal 3F in binary?
+ 0011 1111
- 0011 1110
- 1111 0011
- 0010 1111
= 3 = 0011 and F = 1111.
# 2
Convert the denary number 75 to 8-bit binary.
* $64 + 8 + 2 + 1$ (1)
* $01001011$ (1)
# 2
Convert the binary number 10110110 to hexadecimal.
* 1011 = B, 0110 = 6 (1)
* B6 (1)
# 2
Explain why computers use binary.
* computers are made of switches / transistors (1)
* that have two states, on and off (1)
@ cs-binary-arith
? What is 0101 + 0011 in binary?
+ 1000
- 0110
- 1110
- 0111
= 5 + 3 = 8.
? What is an overflow error?
+ The result of a calculation is too large to fit in the available bits
- A number is negative
- A file is too large
- A program loops forever
= e.g. adding two 8-bit numbers to get a 9-bit result.
? A left shift of 2 places multiplies a binary number by…
+ 4
- 2
- 8
- 16
= Each left shift doubles it.
? What is 00011000 after a right shift of 3 places?
+ 00000011
- 11000000
- 00001100
- 00000110
= 24 ÷ 8 = 3.
? Which is the 8-bit result of 11110000 + 00010000?
+ 00000000 with an overflow
- 11110000
- 100000000 stored in 8 bits
- 00010000
= 240 + 16 = 256, which needs 9 bits.
# 3
Add the binary numbers 01101101 and 00110110. Show your working.
* correct carries shown (1)
* result 10100011 (1)
* check: $109 + 54 = 163$ (1)
# 2
Apply a 2-place left shift to 00010110 and state the effect on its denary value.
* 01011000 (1)
* multiplied by 4: 22 → 88 (1)
# 2
Explain why a right shift on an odd number loses accuracy.
* the least significant bit, which is 1, is shifted off the end (1)
* so the result is rounded down / the remainder is lost (1)
@ cs-text
? How many characters can 7-bit ASCII represent?
+ 128
- 256
- 7
- 65 536
= 7 bits give 2⁷ = 128 codes.
? Why was Unicode introduced?
+ To represent characters from all the world's languages and symbols
- To make files smaller
- To replace binary
- To speed up the CPU
= ASCII only covers English characters.
? The ASCII code for 'A' is 65. What is the code for 'D'?
+ 68
- 67
- 69
- 4
= Codes for letters are sequential.
? What is a character set?
+ A defined list of characters and the binary codes that represent them
- A font
- A type of keyboard
- A compression method
= e.g. ASCII and Unicode.
? What is a disadvantage of Unicode compared with ASCII?
+ Each character uses more bits, so files are larger
- It has fewer characters
- It cannot store letters
- It is not supported by computers
= Unicode often uses 16 or 32 bits per character.
# 2
The ASCII code for 'a' is 97. State the code for 'e' and explain how you worked it out.
* 101 (1)
* codes are in sequence: e is 4 letters after a (1)
# 3
Calculate the file size in bytes of the word "REVISION" stored in 8-bit ASCII and in 16-bit Unicode.
* 8 characters (1)
* ASCII: 8 bytes (1)
* Unicode: 16 bytes (1)
# 2
Explain why the ASCII code for '7' is not the same as the binary value 7.
* '7' is stored as a character code (55) (1)
* the number 7 is stored as the binary value 00000111 (1)
@ cs-images
? What is a pixel?
+ The smallest element of a bitmap image
- A type of file
- A colour
- A compression algorithm
= Each pixel is stored as a binary code.
? How many colours can be represented with a colour depth of 4 bits?
+ 16
- 4
- 8
- 256
= 4 bits give 2⁴ = 16 combinations.
? What does resolution mean for an image?
+ The number of pixels in the image (width × height)
- The number of colours
- The file type
- The brightness
= Higher resolution means more detail.
? What is metadata in an image file?
+ Data about the image, such as width, height and colour depth
- The pixels only
- A backup of the image
- Compressed data
= It tells the computer how to display the image.
? An image is 100 × 50 pixels with 8-bit colour depth. What is its size in bytes?
+ 5000
- 40 000
- 400
- 150
= 100 × 50 × 8 = 40 000 bits = 5000 bytes.
# 3
Calculate the file size in kilobytes of an image 800 × 600 pixels with a colour depth of 24 bits. (1 KB = 1000 bytes)
* $800 \times 600 \times 24 = 11\,520\,000$ bits (1)
* $\div 8 = 1\,440\,000$ bytes (1)
* $1440$ KB (1)
# 2
Explain the effect of increasing colour depth on an image.
* more colours can be represented, so the image is more realistic (1)
* the file size increases (1)
# 2
A black and white image uses 1 bit per pixel. Explain why.
* only two colours are needed (1)
* 1 bit has two values, 0 and 1 (1)
@ cs-sound
? What is the sample rate?
+ The number of samples taken per second
- The number of bits per sample
- The length of the sound
- The volume
= Measured in hertz (Hz).
? What is bit depth in sound?
+ The number of bits used for each sample
- The number of samples per second
- The duration of the recording
- The file type
= More bits give a more accurate amplitude.
? What happens if the sample rate increases?
+ Quality improves and file size increases
- Quality decreases
- File size decreases
- Nothing changes
= The digital wave is closer to the analogue one.
? A sound is sampled at 1000 Hz with 8-bit depth for 10 s. What is the size in bits?
+ 80 000
- 8000
- 10 000
- 1018
= 1000 × 8 × 10.
? Sound is converted to digital by…
+ measuring the amplitude of the wave at regular intervals
- storing the whole wave
- recording only the highest notes
- using a camera
= An ADC does this.
# 3
Calculate the file size in megabytes of a 60-second mono recording sampled at 44 100 Hz with a bit depth of 16 bits. (1 MB = 1 000 000 bytes)
* $44\,100 \times 16 \times 60 = 42\,336\,000$ bits (1)
* $\div 8 = 5\,292\,000$ bytes (1)
* $5.292$ MB (1)
# 2
Explain why a music file is larger in stereo than in mono.
* stereo has two channels (1)
* so twice as many samples are stored (1)
# 2
Explain one reason why a lower sample rate might be chosen.
* smaller file size (1)
* faster to stream / download, or to save storage space (1)
@ cs-compression
? Which type of compression permanently removes data?
+ Lossy
- Lossless
- RLE
- Huffman
= e.g. MP3 and JPEG.
? Which type should be used for a text document?
+ Lossless
- Lossy
- Either
- Neither
= Every character must be restored exactly.
? RLE stands for…
+ Run-length encoding
- Real-life encryption
- Random letter encoding
- Repeated length estimation
= Runs of repeated data are stored as count and value.
? Using RLE, how is AAAABBBCC stored?
+ 4A 3B 2C
- 4AB 3C
- AABBC
- 9ABC
= Count, then character.
? In Huffman coding, the most frequent characters get…
+ the shortest codes
- the longest codes
- 8 bits each
- no codes
= This reduces the total number of bits.
# 2
Give one advantage and one disadvantage of lossy compression.
* advantage: much smaller file size (1)
* disadvantage: quality is lost / data cannot be recovered (1)
# 3
A Huffman tree gives these codes: E = 0, T = 10, A = 110, S = 111. Calculate the number of bits needed to store "TEASE".
* T 2 + E 1 + A 3 + S 3 + E 1 (1)
* $= 10$ bits (1)
* compared with $5 \times 8 = 40$ bits in ASCII (1)
# 2
Explain why compression is used when sending files over the internet.
* smaller files transfer faster (1)
* use less bandwidth / storage (1)
@ cs-logic
? What is the output of an AND gate with inputs 1 and 0?
+ 0
- 1
- 2
- Undefined
= AND gives 1 only when both inputs are 1.
? What is the output of an OR gate with inputs 0 and 1?
+ 1
- 0
- 2
- Undefined
= OR gives 1 if either input is 1.
? A NOT gate with input 1 outputs…
+ 0
- 1
- 2
- 10
= NOT inverts the input.
? For Q = NOT (A AND B), what is Q when A = 1 and B = 1?
+ 0
- 1
- 2
- Undefined
= A AND B = 1, so NOT gives 0.
? How many rows are in a truth table with 3 inputs?
+ 8
- 3
- 6
- 9
= Each input doubles the rows: 2³ = 8.
# 4
Complete the truth table for Q = (A OR B) AND NOT C for the rows shown.
| A | B | C | Q |
| 0 | 0 | 0 | ? |
| 1 | 0 | 0 | ? |
| 1 | 1 | 1 | ? |
| 0 | 1 | 0 | ? |
* 0 (1)
* 1 (1)
* 0 (1)
* 1 (1)
# 2
A burglar alarm sounds (Q = 1) if the alarm is set (S = 1) and either the door (D) or window (W) is opened. Write the Boolean expression.
* Q = S AND (D OR W): S joined to the rest with AND (1)
* D OR W inside brackets (1)
# 2
Describe the output of an XOR gate.
* outputs 1 when the inputs are different (1)
* outputs 0 when the inputs are the same (1)
@ cs-architecture
? Which register holds the address of the next instruction?
+ Program counter
- Accumulator
- MDR
- CIR
= It increments after each fetch.
? What does the ALU do?
+ Performs arithmetic and logical operations
- Stores programs permanently
- Controls the flow of data
- Holds the next address
= Arithmetic Logic Unit.
? Which register holds data fetched from or sent to memory?
+ MDR
- MAR
- PC
- ALU
= Memory Data Register.
? Which factor improves CPU performance?
+ A higher clock speed
- Fewer cores
- Smaller cache
- Lower clock speed
= More instructions per second.
? In the von Neumann architecture…
+ data and instructions are stored in the same memory
- data and instructions are stored separately
- there is no memory
- there is no CPU
= This is the stored program concept.
# 4
Describe the fetch stage of the fetch–execute cycle.
* the address in the PC is copied to the MAR (1)
* the instruction at that address is fetched into the MDR (1)
* the PC is incremented (1)
* the instruction is copied to the CIR (1)
# 3
Explain how cache size, clock speed and number of cores affect CPU performance.
* larger cache: more frequently used data stored close to the CPU, so fewer slow RAM accesses (1)
* higher clock speed: more fetch–execute cycles per second (1)
* more cores: more instructions processed at the same time (if the software supports it) (1)
# 2
Explain why doubling the number of cores does not always double performance.
* some programs cannot be split into parallel tasks (1)
* cores may wait for each other / share resources (1)
@ cs-memory
? Which memory is volatile?
+ RAM
- ROM
- SSD
- Hard disk
= Its contents are lost when power is turned off.
? What is stored in ROM?
+ The boot-up instructions (BIOS)
- Open documents
- The user's photos
- Temporary internet files
= ROM is read only and non-volatile.
? What is virtual memory?
+ Part of secondary storage used as extra RAM when RAM is full
- Memory in the cloud
- A type of cache
- ROM
= It is slower than RAM.
? Which storage has no moving parts?
+ Solid state (SSD)
- Magnetic hard disk
- Optical DVD drive
- Tape drive
= It uses flash memory.
? Which storage is best for distributing a film to many customers cheaply?
+ Optical (e.g. Blu-ray)
- SSD
- Magnetic hard disk
- RAM
= Cheap and portable.
# 3
Explain why a computer with more RAM may run faster.
* more programs / data can be held in RAM at once (1)
* less need to use virtual memory (1)
* virtual memory is slow because secondary storage is accessed (1)
# 3
Recommend a type of secondary storage for a laptop, giving reasons.
* solid state (1)
* no moving parts, so durable if dropped (1)
* fast access / low power use / light (1)
# 2
Give two differences between RAM and ROM.
* RAM is volatile; ROM is non-volatile (1)
* RAM can be written to; ROM is read only (1)
@ cs-software
? Which is a function of an operating system?
+ Managing memory and peripherals
- Editing photos
- Writing essays
- Playing music
= Also file management and user interface.
? What is a utility program?
+ Software that helps maintain the computer, e.g. defragmentation
- An operating system
- A word processor
- A game
= Also encryption and compression software.
? What does defragmentation do?
+ Rearranges files on a hard disk so their parts are stored together
- Deletes viruses
- Encrypts data
- Backs up files
= Files load faster.
? Why is defragmenting an SSD not recommended?
+ SSDs have no moving parts, and writes reduce their lifespan
- SSDs cannot store files
- SSDs are already encrypted
- SSDs are always full
= Access time does not depend on location.
? What is a device driver?
+ Software that lets the operating system communicate with a hardware device
- A cable
- A type of virus
- A CPU register
= e.g. a printer driver.
# 3
Describe three functions of an operating system.
* memory management (1)
* peripheral management using drivers (1)
* user management / file management / providing a user interface (1)
# 2
Explain the difference between a full backup and an incremental backup.
* full: copies all files (1)
* incremental: only copies files changed since the last backup (1)
# 2
Explain how an operating system allows multitasking.
* it gives each process a small amount of CPU time in turn (1)
* switching quickly so they appear to run at once (1)
@ cs-languages
? What is a high-level language?
+ A language close to English that must be translated before running
- Machine code
- Binary
- A language only CPUs understand
= e.g. Python, Java.
? What does a compiler do?
+ Translates the whole program into machine code before it runs
- Translates and runs one line at a time
- Converts assembly to binary only
- Finds viruses
= It produces an executable file.
? What does an interpreter do?
+ Translates and executes the program one line at a time
- Translates the whole program at once
- Converts machine code to Python
- Compresses code
= It stops at the first error.
? What does an assembler do?
+ Converts assembly language into machine code
- Converts Python into Java
- Runs programs
- Debugs code
= Assembly is a low-level language.
? Which IDE feature helps find errors?
+ A debugger with breakpoints
- A colour scheme
- A file browser
- A screensaver
= You can step through code line by line.
# 3
Compare a compiler and an interpreter.
* compiler translates the whole program at once; interpreter line by line (1)
* compiler produces an executable file; interpreter does not (1)
* interpreter stops at the first error, which helps debugging; compiled code runs faster (1)
# 2
Give two reasons why a programmer might use a low-level language.
* direct control of hardware / registers (1)
* code runs quickly and uses little memory (1)
# 3
Describe three features of an IDE.
* editor with syntax highlighting / auto-indent (1)
* error diagnostics / debugger (1)
* run-time environment / translator (1)
@ cs-networks
? What is a LAN?
+ A network covering a small geographical area, such as a school
- A network covering a country
- The internet
- A single computer
= WANs cover large areas.
? In a star topology…
+ each device connects to a central switch
- devices are connected in a loop
- every device connects to every other
- devices share one cable
= If one cable fails, only that device is affected.
? What does a router do?
+ Forwards data packets between networks
- Stores web pages
- Prints documents
- Converts analogue to digital only
= It connects a LAN to the internet.
? Which uses an IP address?
+ Identifying a device on a network
- Identifying the manufacturer
- Encrypting data
- Storing data
= MAC addresses identify the network card.
? What is a disadvantage of wireless networks?
+ Slower and less secure than wired networks
- Need cables to every device
- Cannot connect phones
- Do not work indoors
= Signals can be intercepted.
# 3
Describe two advantages and one disadvantage of a star topology.
* if one cable fails, other devices are not affected (1)
* fast / easy to add new devices (1)
* if the central switch fails, the whole network fails / more cable needed (1)
# 2
Explain the difference between a client-server and a peer-to-peer network.
* client-server: a central server manages files, security and backups (1)
* peer-to-peer: all computers have equal status and share resources directly (1)
# 3
Give three factors that affect the performance of a network.
* bandwidth (1)
* number of users (1)
* transmission media / errors / interference (1)
@ cs-protocols
? What does HTTPS add to HTTP?
+ Encryption of data sent between browser and server
- Faster downloads
- Email support
- File compression
= It uses SSL/TLS.
? Which protocol is used to send emails?
+ SMTP
- IMAP
- FTP
- HTTP
= IMAP and POP retrieve emails.
? Which layer of the TCP/IP model includes HTTP and FTP?
+ Application layer
- Transport layer
- Internet layer
- Link layer
= Transport handles TCP; Internet handles IP.
? In packet switching, packets…
+ may take different routes and are reassembled in order at the destination
- always take the same route
- are never numbered
- are sent all at once on one cable
= Each packet has a sequence number.
? Why are protocols divided into layers?
+ Each layer can be developed and changed independently
- To make networks slower
- To stop data being sent
- So only one protocol is ever used
= Layers break the problem down.
# 3
Describe how packet switching sends a file across the internet.
* the file is split into packets with headers containing destination address and sequence number (1)
* packets travel separately via routers, possibly by different routes (1)
* they are reassembled in order at the destination; missing packets are re-requested (1)
# 2
State the purpose of TCP and IP.
* TCP: splits data into packets, checks they arrive and reassembles them (1)
* IP: addresses and routes packets across networks (1)
# 2
Explain the difference between IMAP and POP.
* IMAP keeps emails on the server and syncs across devices (1)
* POP downloads emails to one device and usually deletes them from the server (1)
@ cs-security
? What is phishing?
+ Emails or messages pretending to be from a trusted source to trick users into giving personal data
- A virus that copies itself
- Trying every password
- Overloading a server
= Users should check links and senders.
? What is a brute-force attack?
+ Trying every possible password combination
- Sending fake emails
- Listening to network traffic
- Physically stealing a computer
= Long passwords and account lockouts help.
? What does a firewall do?
+ Monitors and controls incoming and outgoing network traffic
- Removes viruses from files
- Encrypts the hard disk
- Backs up data
= It blocks unauthorised access.
? What is SQL injection?
+ Entering SQL code into an input box to access or change a database
- A type of hardware failure
- Encrypting a database
- A fast search method
= Input validation helps prevent it.
? What is social engineering?
+ Manipulating people into giving away information or access
- Writing secure code
- Designing networks
- A firewall rule
= Examples: phishing and shouldering.
# 3
Explain how encryption protects data sent over a network.
* data is scrambled using a key (1)
* if it is intercepted it cannot be understood (1)
* only the receiver with the correct key can decrypt it (1)
# 4
A school wants to protect its network. Describe two threats and how each can be prevented.
* threat 1 described, e.g. malware infects computers (1)
* prevention, e.g. anti-malware software kept up to date (1)
* threat 2 described, e.g. brute-force attack on passwords (1)
* prevention, e.g. strong passwords and account lockout after failed attempts (1)
# 2
Explain why penetration testing is used.
* authorised testers try to break into the system (1)
* to find weaknesses before criminals do (1)
@ cs-databases
? In a database, what is a field?
+ A single item of data about each record, like a column
- A whole table
- A row of data
- A database file
= e.g. Surname.
? What is a primary key?
+ A field that uniquely identifies each record
- The first field in a table
- A password
- A foreign table
= e.g. StudentID.
? What does @@SELECT Name FROM Students WHERE Age > 15@@ return?
+ The names of students older than 15
- All fields for every student
- The ages of all students
- Nothing
= SELECT chooses fields; WHERE filters records.
? What is a foreign key?
+ A field that links to the primary key in another table
- A key that opens the database
- A random field
- The first record
= It creates relationships between tables.
? What does @@ORDER BY Score DESC@@ do?
+ Sorts results from highest to lowest score
- Sorts from lowest to highest
- Deletes scores
- Counts scores
= ASC is ascending.
# 3
A table called Books has fields BookID, Title, Author and Year. Write an SQL query to show the title and author of books published after 2010, in alphabetical order of title.
* SELECT Title, Author FROM Books (1)
* WHERE Year > 2010 (1)
* ORDER BY Title ASC (1)
# 2
Explain why storing data in two linked tables reduces data redundancy.
* data is stored once rather than repeated (1)
* reducing errors / inconsistency when updating (1)
# 2
Write an SQL statement to insert a book with ID 101, title "Atlas", author "Lee" and year 2021.
* INSERT INTO Books (BookID, Title, Author, Year) (1)
* VALUES (101, "Atlas", "Lee", 2021) (1)
@ cs-impacts
? Which UK law makes unauthorised access to computer material illegal?
+ Computer Misuse Act 1990
- Data Protection Act 2018
- Copyright, Designs and Patents Act 1988
- Freedom of Information Act
= Hacking is a criminal offence.
? The Data Protection Act requires that personal data is…
+ used fairly, lawfully, and kept no longer than necessary
- shared freely
- stored forever
- sold to advertisers
= The UK GDPR sets out the principles.
? What is open-source software?
+ Software whose source code is available to view and modify
- Software that must be paid for
- Software that cannot be changed
- Software with no licence
= Proprietary software hides its code.
? Which is an environmental impact of computers?
+ E-waste containing toxic materials
- Reduced energy use in data centres
- More trees planted
- Less mining
= Old devices are often dumped.
? What is the digital divide?
+ The gap between people who have access to technology and those who do not
- A type of network
- A split screen
- A compression method
= Caused by cost, location or skills.
# 4
Discuss the ethical and privacy issues of using facial recognition cameras in a city centre.
* may help catch criminals / improve safety (1)
* people are tracked without consent / loss of privacy (1)
* data could be hacked or misused; must comply with data protection law (1)
* risk of errors / bias leading to wrong identification (1)
# 2
Give two ways technology can reduce environmental impact.
* video calls reduce travel (1)
* smart heating / energy monitoring reduces energy use (1)
# 2
Explain the difference between open-source and proprietary software.
* open source: code available, can be modified, usually free (1)
* proprietary: code hidden, licence usually paid, cannot be modified (1)
`);
