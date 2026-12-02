const r = String.raw;
export default {
'cs-thinking': r`
**Computational thinking** is the set of skills used to turn a messy real-world problem into something a computer can solve. Exam questions ask you to apply each skill to a scenario, not just define it.

## The three skills
:: Decomposition :: Breaking a problem into smaller sub-problems that can each be solved (and tested) separately. A school timetable app might be decomposed into: storing rooms, storing teachers, clash checking, printing.
:: Abstraction :: Removing unnecessary detail so you focus on what matters. A London Underground map keeps the order of stations and line connections but throws away real distances.
:: Algorithmic thinking :: Working out the exact sequence of steps (an algorithm) that always solves the problem, including every decision and repetition.

## Writing algorithms
Algorithms are written in **pseudocode** (structured English close to code) or as **flowcharts**.
- **Terminator** (rounded box): start and end.
- **Process** (rectangle): an action such as @@total ← total + x@@.
- **Decision** (diamond): a yes/no question with two exits.
- **Input/output** (parallelogram): reading or displaying data.
- **Subroutine** (rectangle with double sides): a call to another algorithm.

~~~
max ← list[0]
FOR i ← 1 TO LEN(list) - 1
    IF list[i] > max THEN
        max ← list[i]
    ENDIF
ENDFOR
OUTPUT max
~~~

## Trace tables
A **trace table** has a column for each variable (and for output) and a row each time something changes. It lets you find logic errors by "being the computer".

!ex Trace the algorithm above for list = [4, 9, 2, 9, 11]
Q: Record max each time it changes.
Start: max = 4. i = 1: 9 > 4 so max = 9. i = 2: 2 is not > 9. i = 3: 9 is not > 9 (the comparison is strictly greater). i = 4: 11 > 9 so max = 11.
A: Output **11**. The second 9 does not change max, because the test is > not ≥.
!end

!tip When asked to "complete the trace table", copy every row carefully. Marks are given per correct row, so one early mistake does not lose everything.
!! Writing a value in every column on every row. Only fill in what changes.
!! Confusing abstraction (removing detail) with decomposition (splitting up).
`,

'cs-searching': r`
Searching means finding whether (and where) a target value appears in a list. You need to describe, trace and compare two standard algorithms.

## Linear search
Start at the first item and check each one in turn until the target is found or the list ends.
~~~
found ← False
i ← 0
WHILE i < LEN(list) AND found = False
    IF list[i] = target THEN
        found ← True
    ELSE
        i ← i + 1
    ENDIF
ENDWHILE
~~~
- Works on **unsorted** data.
- Worst case: checks every one of the n items.

## Binary search
Only works on a **sorted** list.
1. Look at the **middle** item (if there is an even number of items, most boards round the midpoint index down).
2. If it is the target, stop.
3. If the target is smaller, discard the middle item and everything after it; if larger, discard it and everything before it.
4. Repeat on the remaining half until found or no items are left.

Each comparison halves the list, so a list of 1,000 items needs at most about **10** comparisons ($2^{10} = 1024$), and a million items about 20.

!ex Binary search for 31 in [3, 8, 12, 19, 24, 31, 40]
Q: Show each midpoint.
Middle of 7 items is index 3 → 19. 31 > 19, so keep [24, 31, 40]. Middle is 31 → found.
A: Found in **2 comparisons**. A linear search would have needed 6.
!end

## Comparing them
:: Linear :: Simple to code; works on any list; slow for long lists.
:: Binary :: Much faster on large lists; needs the data sorted first (sorting takes time too).

!tip If a question says the list is unsorted, binary search is not an option unless you sort it first.
!! Choosing the middle item by value instead of by position.
!! Forgetting to discard the middle item itself after comparing it.
`,

'cs-sorting': r`
Sorting puts data into order (ascending or descending). You must be able to describe each algorithm and show the state of a list after each pass or merge.

## Bubble sort
1. Compare the first two items; if they are in the wrong order, swap them.
2. Move along one place and repeat to the end of the list. That is one **pass**: the largest item has "bubbled" to the end.
3. Repeat passes until a pass makes **no swaps**.
- Simple, sorts in place (little extra memory).
- Slow: about $n^2$ comparisons for n items.

## Insertion sort
Take items one at a time from the unsorted part and **insert** each into the correct position in the sorted part (shifting larger items right).
- Efficient for small or nearly-sorted lists.
- Also sorts in place.

## Merge sort
A **divide and conquer** algorithm:
1. Split the list in half repeatedly until every sub-list has one item (a single item is sorted).
2. **Merge** pairs of sub-lists: compare the front items of each and take the smaller, until both are empty.
3. Keep merging until one sorted list remains.
- Much faster on large lists (about $n \log_2 n$ steps).
- Needs extra memory for the sub-lists; more complex to code.

!ex Bubble sort [5, 1, 4, 2] – first pass
Q: Show each comparison.
(5,1) swap → [1,5,4,2]; (5,4) swap → [1,4,5,2]; (5,2) swap → [1,4,2,5].
A: After pass 1: **[1, 4, 2, 5]**. Pass 2 gives [1, 2, 4, 5]. Pass 3 makes no swaps, so it stops.
!end

!tip "Compare" questions want a point about speed AND a point about memory or ease of coding.
!! Stopping bubble sort after one pass with no proof that it is sorted. It needs a full pass with no swaps.
!! In merge sort, merging by just joining lists together instead of comparing front items.
`,

'cs-programming': r`
Every program is built from three constructs: **sequence**, **selection** and **iteration**. Questions ask you to read, trace and write short programs in your board's pseudocode or a high-level language.

## Variables, constants and data types
A **variable** is a named memory location whose value can change; a **constant** cannot change while the program runs (e.g. VAT = 0.2), which prevents accidental changes and makes code easier to update.
:: Integer :: Whole number, e.g. 42.
:: Real / float :: Number with a decimal part, e.g. 3.75.
:: Boolean :: True or False.
:: Character :: A single symbol, e.g. 'G'.
:: String :: A sequence of characters, e.g. "Folio".
**Casting** converts between types: @@int("12")@@ gives 12; @@str(7)@@ gives "7". Inputs from a keyboard are strings until cast.

## Operators
- Arithmetic: + − * / and **MOD** (remainder), **DIV** (integer division), ^ (power). 17 MOD 5 = 2, 17 DIV 5 = 3.
- Comparison: ==, !=, <, >, <=, >=.
- Boolean: AND, OR, NOT.

## Selection
~~~
IF mark >= 70 THEN
    OUTPUT "Distinction"
ELSEIF mark >= 50 THEN
    OUTPUT "Pass"
ELSE
    OUTPUT "Not yet"
ENDIF
~~~
CASE / SWITCH statements choose between many fixed values more neatly.

## Iteration
:: Count-controlled :: FOR i ← 1 TO 10 … repeats a known number of times.
:: Condition-controlled :: WHILE (checks before each loop, may run 0 times) or REPEAT … UNTIL / DO … WHILE (checks after, runs at least once).
**Nested** structures place one inside another, e.g. a loop inside a loop to print a times table.

!tip Use meaningful variable names and comments: many mark schemes give a mark for readable code.
!! Using = for comparison when your language needs ==.
!! Off-by-one loops: check whether your FOR loop's end value is included.
`,

'cs-data-structures': r`
Data structures organise many values so a program can process them with loops.

## Arrays
An **array** is a fixed-size, ordered collection of items of the **same data type**, stored under one identifier. Each item is accessed by its **index**, usually starting from 0.
~~~
scores ← [12, 18, 9, 15]
OUTPUT scores[1]        // 18
scores[2] ← 11
~~~
Loop through an array with a FOR loop from 0 to LEN − 1.

## Two-dimensional arrays
A **2D array** is like a table. @@grid[row][col]@@ (check your board's order). A 3 × 4 array of test marks might store 3 students' marks for 4 tests: @@marks[2][0]@@ is student 2's first test.

## Records
A **record** groups related **fields** that can be different data types:
~~~
RECORD Student
    name : STRING
    age : INTEGER
    paid : BOOLEAN
ENDRECORD
~~~
Records are how a row of a database table is held in a program.

## String handling
- @@LEN(s)@@ gives the length.
- Substring: @@SUBSTRING(s, start, length)@@ or slicing, e.g. "Computer"[0:3] = "Com".
- Concatenation joins strings: "Comp" + "uter".
- Case conversion: @@UPPER(s)@@, @@LOWER(s)@@.
- Character codes: @@ORD("A")@@ = 65, @@CHR(66)@@ = "B".

## Files
Programs can **open**, **read**, **write/append** and **close** text files so data persists after the program ends.

!tip Explain why an array is better than separate variables: one loop can process every item, however many there are.
!! Accessing index LEN(list), which is one past the end.
`,

'cs-subroutines': r`
A **subroutine** is a named, self-contained block of code that performs a specific task and can be called from anywhere in the program.

## Functions and procedures
:: Function :: Returns a value, e.g. @@area(l, w)@@ returns l × w. Used inside an expression.
:: Procedure :: Carries out a task but does not return a value, e.g. @@printMenu()@@.
~~~
FUNCTION area(length, width)
    RETURN length * width
ENDFUNCTION

total ← area(3, 4) + area(2, 5)    // 12 + 10 = 22
~~~

## Parameters and arguments
**Parameters** are the variables named in the subroutine definition (length, width). **Arguments** are the actual values passed when it is called (3, 4).

## Scope
:: Local variable :: Declared inside a subroutine; exists only while it runs. Avoids accidental changes elsewhere and lets different subroutines reuse names.
:: Global variable :: Declared in the main program and accessible everywhere. Easy to use but harder to debug, because any part of the program might change it.

## Why use subroutines?
- Code is written once and **reused**, so programs are shorter.
- Each subroutine can be **tested** on its own.
- Programs are easier to **read** and **maintain**; teams can work on different subroutines.
- Libraries of built-in subroutines (e.g. random number generation) save time.

!tip "Explain the benefit of using a subroutine here" – name the repeated job in the scenario (e.g. "calculating the delivery cost is needed in three places").
!! Saying a procedure returns a value.
!! Using a global variable where a parameter would be safer.
`,

'cs-robust': r`
A **robust** program keeps working when users make mistakes or try to misuse it.

## Defensive design
- **Anticipate misuse**: think about what a user could type or click.
- **Input validation**: check data is sensible before using it.
- **Authentication**: check who the user is (passwords, 2FA).
- **Maintainability**: comments, indentation, meaningful names and subroutines.

## Validation checks
:: Range :: Between limits, e.g. 1 ≤ month ≤ 12.
:: Length :: Correct number of characters, e.g. password at least 8.
:: Presence :: Something has been entered.
:: Type :: The right data type, e.g. a number not text.
:: Format :: Matches a pattern, e.g. a UK postcode or date dd/mm/yyyy.
:: Check digit :: An extra digit calculated from the others (barcodes, ISBNs) (Cambridge, Edexcel IG).
**Verification** checks data has been entered or copied correctly: **double entry** (type a password twice) or **visual check**.
Validation only checks data is *reasonable*, not that it is *correct*: 15/03/2008 might pass a format check but be the wrong birthday.

## Errors
:: Syntax error :: Breaks the rules of the language, so the program will not translate/run (e.g. a missing bracket).
:: Logic error :: The program runs but produces the wrong result (e.g. > instead of ≥).

## Testing
Test with three types of data:
- **Normal** – typical valid data (age 25).
- **Boundary** – on the edge of the valid range (0 and 120, and just outside: −1, 121).
- **Erroneous / invalid** – data that should be rejected ("ten", 500).
**Iterative testing** happens repeatedly during development; **final (terminal) testing** happens at the end against the requirements.

!tip In a test plan, give the test data, the type of test and the expected outcome for each row.
!! Calling boundary data "extreme" when your board uses "boundary" – use the board's term.
`,
};
