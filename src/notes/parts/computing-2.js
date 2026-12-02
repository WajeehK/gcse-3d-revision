const r = String.raw;
export default {
'cs-number': r`
All data in a computer – numbers, text, images, sound and instructions – is stored in **binary**, because processors are made of billions of transistors that are either on (1) or off (0).

## Units
:: Bit :: A single binary digit, 0 or 1.
:: Nibble :: 4 bits.
:: Byte :: 8 bits.
:: Kilobyte (kB) :: 1,000 bytes. Then MB (1,000 kB), GB, TB, PB. Some boards also use kibibytes: 1 KiB = 1,024 bytes.

## Binary ↔ denary
In 8 bits the place values are **128, 64, 32, 16, 8, 4, 2, 1**. An 8-bit number holds 0 to 255; n bits hold $2^n$ different values.
!ex Convert 10110110 to denary
Q: Add the place values where there is a 1.
128 + 32 + 16 + 4 + 2 = 182.
A: **182**.
!end
To convert denary to binary, subtract the largest place value that fits and repeat: 100 = 64 + 32 + 4 → **01100100**.

## Hexadecimal
Base 16 uses digits 0–9 then A (10), B (11), C (12), D (13), E (14), F (15). Two hex digits represent one byte.
- Binary → hex: split into nibbles. 1101 0110 → D (13) and 6 → **D6**.
- Hex → denary: first digit × 16 + second digit. D6 = 13 × 16 + 6 = 214.
- Denary → hex: divide by 16; quotient is the first digit, remainder the second. 200 = 12 r 8 → **C8**.

## Why hex?
Hex is shorter and easier for humans to read, write and remember, with fewer errors than long binary strings. It is used for colour codes (#FF8800), MAC addresses and memory addresses. The computer still stores it as binary.

!tip Always show your place-value working; it earns method marks if you make an addition slip.
!! Saying computers "use hex". They use binary; hex is for humans.
`,

'cs-binary-arith': r`
## Binary addition
Rules: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0 carry 1, 1 + 1 + 1 = 1 carry 1. Work right to left, writing carries above the next column.
!ex Add 01101101 and 01011011
Q: Show carries.
Column by column from the right gives **11001000**. Check: 109 + 91 = 200 ✓.
A: 11001000
!end

## Overflow
If the answer needs more bits than are available, the extra carry out of the leftmost column is lost. In 8 bits, 200 + 100 = 300 cannot be stored (the maximum is 255). This **overflow error** gives a wrong result, so the processor sets an overflow flag.

## Binary shifts
:: Left shift :: Move every bit n places left, filling with 0s. Multiplies by $2^n$. 00010110 (22) shifted left 2 → 01011000 (88).
:: Right shift (logical) :: Move every bit n places right, filling with 0s. Divides by $2^n$, discarding any remainder. 00010110 (22) right 1 → 00001011 (11).
Bits shifted off the end are lost, so shifts can lose precision (right) or overflow (left).

## Two’s complement (Edexcel, Edexcel IG, Cambridge)
Negative numbers are stored by making the most significant bit **negative**: in 8 bits the place values are −128, 64, 32, 16, 8, 4, 2, 1, giving a range of −128 to +127.
To make −x: write +x in binary, **flip every bit**, then **add 1**. −5: 00000101 → 11111010 → **11111011**.
An **arithmetic right shift** keeps the sign bit, so negative numbers stay negative.

!tip For shift questions, state both the new binary pattern and the effect (e.g. "multiplied by 4").
!! Forgetting to add 1 after inverting the bits in two’s complement.
`,

'cs-text': r`
Text is stored by giving every character a unique binary code. The set of characters a computer can represent, with their codes, is a **character set**.

## ASCII
- Standard **ASCII** uses **7 bits**, giving $2^7 = 128$ characters: English letters, digits, punctuation and control codes (like newline).
- **Extended ASCII** uses 8 bits (256 characters), adding some accented letters and symbols.
- Codes are in order: 'A' = 65, 'B' = 66 … 'Z' = 90; 'a' = 97; '0' = 48. So if you know one code you can work out others: 'E' = 65 + 4 = 69.
- Upper and lower case differ by 32, so the computer can convert case by adding or subtracting 32.

## Unicode
ASCII cannot store other alphabets (Arabic, Chinese, Cyrillic…) or emoji. **Unicode** uses up to 32 bits per character (UTF-8 uses 1–4 bytes), so it can represent well over a million characters, covering every writing system. The first 128 Unicode codes match ASCII, so it is backwards compatible.

## Storage
File size of plain text ≈ number of characters × bits per character. A 500-character message in 8-bit ASCII takes 500 bytes; in a 32-bit encoding it would take 2,000 bytes.

:: Advantage of Unicode :: Represents every language and symbol, so software can be used worldwide.
:: Disadvantage :: Uses more bits per character, so files are larger.

!tip If asked why 'a' and 'A' have different codes: they are different characters, and the codes are case-sensitive.
!! Saying ASCII uses 8 bits. Standard ASCII is 7-bit (often stored in a byte).
`,

'cs-images': r`
## Bitmaps
A **bitmap** image is a grid of tiny squares called **pixels** (picture elements). Each pixel's colour is stored as a binary number.
:: Resolution :: The number of pixels in the image, width × height (e.g. 1920 × 1080). More pixels → more detail.
:: Colour depth :: The number of bits used per pixel. With n bits there are $2^n$ possible colours: 1 bit = 2 colours (black and white), 8 bits = 256, 24 bits ≈ 16.7 million ("true colour").

## File size
$$ \text{size in bits} = \text{width} \times \text{height} \times \text{colour depth} $$
!ex A 640 × 480 image with 8-bit colour
Q: Find the size in kB.
640 × 480 × 8 = 2,457,600 bits. ÷ 8 = 307,200 bytes. ÷ 1000 = 307.2 kB.
A: **307.2 kB** (or 300 KiB if your board divides by 1024).
!end
Increasing resolution or colour depth improves quality but increases file size.

## Metadata
The file also stores **metadata** – data about the data – such as width, height and colour depth, so the computer knows how to rebuild the image. Photos may also store the date, camera and location.

## Vector graphics (some boards)
Vector images store shapes as instructions (e.g. circle: centre, radius, colour). They scale without losing quality and are often smaller for logos, but cannot store photographs well.

!tip Write the formula first, then substitute: it gets a method mark even if the final unit conversion is wrong.
!! Multiplying by the number of colours instead of the colour depth (bits).
`,

'cs-sound': r`
Sound is an **analogue** wave; computers store it digitally by **sampling**.

## Sampling
An analogue-to-digital converter measures the **amplitude** (height) of the sound wave at regular intervals and stores each measurement as a binary number.
:: Sample rate :: Number of samples taken per second, in hertz (Hz). CD quality is 44,100 Hz (44.1 kHz).
:: Bit depth (sample resolution) :: Number of bits used to store each sample. 16 bits gives 65,536 possible amplitude levels.
:: Duration :: Length of the recording in seconds.

## Quality and file size
- A **higher sample rate** captures the wave's changes more often, so it is closer to the original.
- A **higher bit depth** records each amplitude more precisely (less rounding).
- Both increase the file size.
$$ \text{size (bits)} = \text{sample rate} \times \text{bit depth} \times \text{duration} $$
(× 2 for stereo, which has two channels.)

!ex 30 seconds of mono audio at 44,100 Hz, 16-bit
Q: Size in MB?
44,100 × 16 × 30 = 21,168,000 bits ÷ 8 = 2,646,000 bytes ≈ **2.6 MB**.
A: About 2.6 MB.
!end

!tip Use the term "sample resolution" if your board does (OCR): it means the same as bit depth.
!! Saying a higher sample rate makes the sound louder. It makes it more accurate.
`,

'cs-compression': r`
**Compression** reduces file size so files take less storage, transfer faster and use less bandwidth (important for streaming and email limits).

## Lossy compression
Permanently removes data that people are unlikely to notice, e.g. similar colours in a photo or sounds outside human hearing.
- Much smaller files.
- The original cannot be rebuilt; quality drops if compressed heavily.
- Examples: **JPEG**, **MP3**, most streamed video.

## Lossless compression
Reduces size without losing any data; the original can be perfectly rebuilt.
- Smaller reduction than lossy.
- Essential for text, program code and spreadsheets, where every bit matters.
- Examples: **PNG**, **ZIP**, **FLAC**.

## Run-length encoding (RLE)
A lossless method that replaces runs of repeated data with a **count and value**.
!ex Compress the row of pixels WWWWWBBBWWWW
Q: Use RLE.
5W 3B 4W.
A: 12 characters become 6 symbols. RLE works well on data with long runs (simple images) but can make varied data *bigger* (ABAB → 1A1B1A1B).
!end

## Huffman coding (AQA)
1. Count how often each character appears.
2. Build a binary tree by repeatedly combining the two least frequent nodes.
3. Read each character's code from the tree (left = 0, right = 1).
Frequent characters get **short codes**, rare ones longer codes, so the total number of bits falls compared with 7- or 8-bit ASCII. The tree (or code table) must be stored with the file.

!tip Justify the choice: a photo for a website → lossy (small, fast to load); a program file → lossless (no data can be lost).
!! Saying lossless compression makes no difference to file size.
`,

'cs-logic': r`
Processors are built from **logic gates**: circuits that take binary inputs and produce a binary output.

## The gates
:: NOT :: Inverts: output = NOT A. Symbol: triangle with a circle.
:: AND :: Output 1 only if **both** inputs are 1. A ∧ B (or A.B).
:: OR :: Output 1 if **at least one** input is 1. A ∨ B (or A + B).
:: XOR :: Output 1 if the inputs are **different** (exactly one is 1). A ⊕ B.
:: NAND :: NOT AND – output 0 only when both inputs are 1.
:: NOR :: NOT OR – output 1 only when both inputs are 0.

## Truth tables
A truth table lists every combination of inputs and the output. With n inputs there are $2^n$ rows: 2 inputs → 4 rows, 3 inputs → 8 rows. Write inputs in binary counting order (000, 001, 010 …) so you do not miss any.

!ex Complete the truth table for Q = (A AND B) OR (NOT C)
Q: Add a column for each part.
Work out P = A AND B and R = NOT C, then Q = P OR R. Q is 0 only when C = 1 and A AND B = 0.
A: Q = 1 in 5 of the 8 rows: every row where C = 0, plus A = 1, B = 1, C = 1.
!end

## Logic circuits and expressions
You may be asked to draw a circuit from an expression, write the expression for a circuit, or design a circuit from a real situation ("an alarm sounds if the door is open AND the system is armed").

!tip Label intermediate outputs on the diagram (P, R…) and add them as truth table columns.
!! Drawing an OR gate when the scenario says "both".
`,

'cs-architecture': r`
## Von Neumann architecture
In the **Von Neumann** model, program instructions and data are stored together in the **same memory** and moved to the CPU along the same buses. The CPU follows the **fetch–decode–execute** cycle billions of times a second.

## Parts of the CPU
:: ALU :: Arithmetic Logic Unit: does calculations (+, −) and logical comparisons (AND, >).
:: CU :: Control Unit: decodes instructions and sends control signals to coordinate everything.
:: Cache :: Very fast memory inside the CPU that holds frequently used instructions and data.
:: Clock :: Sends regular pulses; each pulse can trigger one step of the cycle.
:: Registers :: Tiny, very fast storage locations inside the CPU:
- **PC** (program counter): address of the next instruction.
- **MAR** (memory address register): address being read from or written to.
- **MDR** (memory data register): data or instruction just fetched or about to be stored.
- **CIR** (current instruction register, some boards): the instruction being decoded/executed.
- **ACC** (accumulator): results from the ALU.

## The fetch–decode–execute cycle
1. The address in the **PC** is copied to the **MAR**.
2. The instruction at that address is fetched along the data bus into the **MDR** (and then the CIR).
3. The **PC is incremented** so it points to the next instruction.
4. The **CU decodes** the instruction.
5. The instruction is **executed** – e.g. the ALU adds a value and stores the result in the ACC.

## CPU performance
- **Clock speed** (GHz): more cycles per second → more instructions per second.
- **Number of cores**: each core can process instructions independently, but only if the software can split its tasks.
- **Cache size**: more cache means fewer slow trips to RAM.

## Embedded systems
An **embedded system** is a computer built into a larger device to do one dedicated job (washing machine, car engine management). They are small, cheap, low-power and reliable.

!tip Name the specific register at each step of the cycle; vague answers like "it gets the instruction" score little.
!! Saying the PC holds the current instruction – it holds the address of the next one.
`,
};
