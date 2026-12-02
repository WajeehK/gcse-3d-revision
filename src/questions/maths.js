// Practice questions for maths (original, written for Folio). Format: see src/core/qparse.js
import { parse } from '../core/qparse.js';
export default parse(String.raw`
@ m-place-value
? Which list is in order from smallest to largest?
+ $-7,\ -2,\ 0.5,\ 3$
- $-2,\ -7,\ 0.5,\ 3$
- $0.5,\ -2,\ -7,\ 3$
- $-7,\ 0.5,\ -2,\ 3$
= On a number line −7 is furthest left, then −2, then 0.5, then 3.
? Work out $-6 \times -4$.
+ $24$
- $-24$
- $-10$
- $10$
= Two negatives multiplied give a positive: 6 × 4 = 24.
? Work out $3 + 4 \times 5$.
+ $23$
- $35$
- $60$
- $27$
= BIDMAS: multiply first (4 × 5 = 20), then add 3.
? What is the value of the digit 7 in $3.072$?
+ 7 hundredths
- 7 tenths
- 7 thousandths
- 7 units
= The digits after the point are tenths (0), hundredths (7), thousandths (2).
? The temperature is $-3^\circ\text{C}$ and falls by $8^\circ\text{C}$. What is the new temperature?
+ $-11^\circ\text{C}$
- $5^\circ\text{C}$
- $-5^\circ\text{C}$
- $11^\circ\text{C}$
= Falling means subtract: −3 − 8 = −11.
? Work out $(-24) \div 6$.
+ $-4$
- $4$
- $-18$
- $-0.25$
= Different signs give a negative answer: 24 ÷ 6 = 4, so −4.
# 2
Work out $\dfrac{18 - 3 \times 4}{2^2 - 1}$.
* M1 for $18 - 12 = 6$ or $4 - 1 = 3$
* A1 for $2$
# 3
Here are five temperatures: $4^\circ\text{C},\ -9^\circ\text{C},\ -1^\circ\text{C},\ 7^\circ\text{C},\ -3^\circ\text{C}$.

(a) Write the temperatures in order, starting with the lowest. [1]

(b) Work out the difference between the highest and the lowest temperature. [2]
* (a) B1 $-9, -3, -1, 4, 7$
* (b) M1 for $7 - (-9)$
* (b) A1 $16^\circ\text{C}$
# 2
Insert one pair of brackets to make this calculation correct: $5 + 3 \times 6 - 2 = 46$.
* M1 for trying brackets that change the order of operations
* A1 $(5 + 3) \times 6 - 2 = 46$
@ m-fdp
? Work out $\dfrac{2}{3} + \dfrac{1}{4}$.
+ $\dfrac{11}{12}$
- $\dfrac{3}{7}$
- $\dfrac{3}{12}$
- $\dfrac{2}{12}$
= Use a common denominator of 12: 8/12 + 3/12 = 11/12.
? Work out $\dfrac{3}{5} \div \dfrac{3}{10}$.
+ $2$
- $\dfrac{9}{50}$
- $\dfrac{1}{2}$
- $\dfrac{6}{15}$
= Keep, change, flip: 3/5 × 10/3 = 30/15 = 2.
? Which of these is equal to $0.35$?
+ $\dfrac{7}{20}$
- $\dfrac{3}{5}$
- $\dfrac{35}{1000}$
- $\dfrac{1}{35}$
= 0.35 = 35/100, which simplifies to 7/20.
? What is $15\%$ of $240$?
+ $36$
- $16$
- $3.6$
- $24$
= 10% is 24 and 5% is 12, so 15% is 36.
? Which fraction is the largest?
+ $\dfrac{5}{8}$
- $\dfrac{3}{5}$
- $\dfrac{7}{12}$
- $\dfrac{4}{7}$
= As decimals: 0.625, 0.6, 0.583…, 0.571…, so 5/8 is the largest.
? Write $\dfrac{3}{8}$ as a percentage.
+ $37.5\%$
- $38\%$
- $3.8\%$
- $0.375\%$
= 3 ÷ 8 = 0.375, and 0.375 × 100 = 37.5%.
# 3
Work out $2\dfrac{1}{3} \times 1\dfrac{1}{2}$. Give your answer as a mixed number in its simplest form.
* M1 for converting to improper fractions $\dfrac{7}{3} \times \dfrac{3}{2}$
* M1 for $\dfrac{21}{6}$ or equivalent
* A1 $3\dfrac{1}{2}$
# 3
In a class of 30 students, $\dfrac{2}{5}$ walk to school, $30\%$ take the bus and the rest come by car.

How many students come by car?
* M1 for $\dfrac{2}{5} \times 30 = 12$ or $0.3 \times 30 = 9$
* M1 for $30 - 12 - 9$
* A1 $9$
# 2
Write these numbers in order of size, starting with the smallest: $0.7,\ \dfrac{2}{3},\ 69\%,\ \dfrac{17}{25}$
* M1 for converting all to the same form, e.g. $0.7, 0.666\ldots, 0.69, 0.68$
* A1 $\dfrac{2}{3},\ \dfrac{17}{25},\ 69\%,\ 0.7$
@ m-factors
? Which of these numbers is prime?
+ $29$
- $21$
- $27$
- $1$
= 29 has exactly two factors (1 and 29). 1 is not prime because it has only one factor.
? What is $60$ written as a product of prime factors?
+ $2^2 \times 3 \times 5$
- $2 \times 3 \times 10$
- $2^2 \times 15$
- $2 \times 3^2 \times 5$
= 60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. Every factor must be prime.
? What is the highest common factor (HCF) of $24$ and $36$?
+ $12$
- $6$
- $72$
- $4$
= 24 = 2³ × 3 and 36 = 2² × 3². Common primes: 2² × 3 = 12.
? What is the lowest common multiple (LCM) of $6$ and $8$?
+ $24$
- $48$
- $14$
- $2$
= Multiples of 8: 8, 16, 24. 24 is the first that is also a multiple of 6.
? Which number is a factor of $45$ but not a factor of $30$?
+ $9$
- $5$
- $15$
- $3$
= Factors of 45: 1, 3, 5, 9, 15, 45. Of these, 9 does not divide 30.
? $A = 2^3 \times 5$ and $B = 2 \times 5^2 \times 7$. What is the LCM of $A$ and $B$?
+ $2^3 \times 5^2 \times 7$
- $2 \times 5$
- $2^4 \times 5^3 \times 7$
- $2^3 \times 5 \times 7$
= The LCM uses the highest power of every prime that appears: 2³, 5² and 7.
# 2
Write $252$ as a product of its prime factors. Give your answer in index form.
* M1 for a correct method, e.g. a factor tree with at least two correct steps
* A1 $2^2 \times 3^2 \times 7$
# 3
Buses to the airport leave every 12 minutes. Buses to the city centre leave every 20 minutes. Both buses leave the station at 9:00 am.

When will both buses next leave at the same time?
* M1 for listing multiples of 12 and 20, or for prime factorisations
* M1 for identifying the LCM $= 60$
* A1 10:00 am
# 2
Find the highest common factor of $84$ and $126$.
* M1 for $84 = 2^2 \times 3 \times 7$ and $126 = 2 \times 3^2 \times 7$, or a list of factors
* A1 $42$
@ m-indices
? Simplify $x^5 \times x^3$.
+ $x^8$
- $x^{15}$
- $x^2$
- $2x^8$
= When multiplying, add the powers: 5 + 3 = 8.
? Simplify $(y^4)^3$.
+ $y^{12}$
- $y^7$
- $y^{64}$
- $3y^4$
= A power of a power: multiply the powers, 4 × 3 = 12.
? What is the value of $7^0$?
+ $1$
- $0$
- $7$
- $70$
= Any non-zero number to the power 0 is 1.
? What is the value of $5^{-2}$?
+ $\dfrac{1}{25}$
- $-25$
- $-10$
- $\dfrac{1}{10}$
= A negative power is a reciprocal: 5⁻² = 1/5² = 1/25.
? What is the value of $8^{\frac{2}{3}}$?
+ $4$
- $\dfrac{16}{3}$
- $2$
- $64$
= The denominator 3 means a cube root: ∛8 = 2, then square it: 2² = 4.
? Simplify $\dfrac{12a^6}{4a^2}$.
+ $3a^4$
- $3a^3$
- $8a^4$
- $3a^8$
= Divide the numbers (12 ÷ 4 = 3) and subtract the powers (6 − 2 = 4).
# 2
Work out the value of $\left(\dfrac{27}{64}\right)^{-\frac{1}{3}}$.
* M1 for $\left(\dfrac{64}{27}\right)^{\frac{1}{3}}$ or $\dfrac{3}{4}$ seen
* A1 $\dfrac{4}{3}$
# 2
Simplify fully $(3x^2y^3)^2$.
* M1 for two of $9$, $x^4$, $y^6$
* A1 $9x^4y^6$
# 3
Solve $2^{x} \times 4^{3} = 2^{11}$.
* M1 for writing $4^3$ as $2^6$
* M1 for $x + 6 = 11$
* A1 $x = 5$
@ m-standard-form
? Write $45\,000$ in standard form.
+ $4.5 \times 10^4$
- $45 \times 10^3$
- $4.5 \times 10^3$
- $0.45 \times 10^5$
= A must be between 1 and 10: 4.5, and the decimal point moves 4 places.
? Write $0.00062$ in standard form.
+ $6.2 \times 10^{-4}$
- $6.2 \times 10^{4}$
- $62 \times 10^{-5}$
- $6.2 \times 10^{-3}$
= Move the point 4 places right to get 6.2, so the power is −4.
? Work out $(3 \times 10^5) \times (4 \times 10^3)$ in standard form.
+ $1.2 \times 10^9$
- $12 \times 10^8$
- $7 \times 10^8$
- $1.2 \times 10^{15}$
= 3 × 4 = 12 and 10⁵ × 10³ = 10⁸, giving 12 × 10⁸ = 1.2 × 10⁹.
? Which number is the largest?
+ $2.1 \times 10^{5}$
- $9.8 \times 10^{4}$
- $3.0 \times 10^{-6}$
- $5.5 \times 10^{3}$
= The highest power of 10 wins: 10⁵ beats 10⁴ and 10³.
? Work out $(8 \times 10^6) \div (2 \times 10^{-2})$.
+ $4 \times 10^8$
- $4 \times 10^4$
- $6 \times 10^8$
- $4 \times 10^{-12}$
= 8 ÷ 2 = 4 and 10⁶ ÷ 10⁻² = 10⁶⁻⁽⁻²⁾ = 10⁸.
# 2
Work out $(5.2 \times 10^4) + (3.1 \times 10^3)$. Give your answer in standard form.
* M1 for $52\,000 + 3100$ or $52 \times 10^3 + 3.1 \times 10^3$
* A1 $5.51 \times 10^4$
# 3
The mass of an atom of gold is $3.27 \times 10^{-22}$ grams.

How many atoms are there in 1 kilogram of gold? Give your answer in standard form to 3 significant figures.
* M1 for converting 1 kg to $1000$ g
* M1 for $1000 \div (3.27 \times 10^{-22})$
* A1 $3.06 \times 10^{24}$
# 2
Light travels at $3 \times 10^8$ m/s. The Sun is $1.5 \times 10^{11}$ m from the Earth. How many seconds does light take to reach the Earth from the Sun?
* M1 for $(1.5 \times 10^{11}) \div (3 \times 10^8)$
* A1 $500$ seconds (or $5 \times 10^2$)
@ m-surds
? Simplify $\sqrt{50}$.
+ $5\sqrt{2}$
- $25\sqrt{2}$
- $2\sqrt{5}$
- $10\sqrt{5}$
= 50 = 25 × 2, and √25 = 5.
? Simplify $\sqrt{12} + \sqrt{27}$.
+ $5\sqrt{3}$
- $\sqrt{39}$
- $6\sqrt{3}$
- $13\sqrt{3}$
= √12 = 2√3 and √27 = 3√3, so the sum is 5√3.
? Work out $\sqrt{6} \times \sqrt{6}$.
+ $6$
- $36$
- $2\sqrt{6}$
- $\sqrt{12}$
= √a × √a = a.
? Expand $(2 + \sqrt{3})(2 - \sqrt{3})$.
+ $1$
- $7$
- $4 - \sqrt{3}$
- $1 - 4\sqrt{3}$
= Difference of two squares: 2² − (√3)² = 4 − 3 = 1.
? Rationalise the denominator of $\dfrac{10}{\sqrt{5}}$.
+ $2\sqrt{5}$
- $\dfrac{\sqrt{5}}{2}$
- $5\sqrt{2}$
- $10\sqrt{5}$
= Multiply top and bottom by √5: 10√5 / 5 = 2√5.
# 2
Show that $\sqrt{75} - \sqrt{12} = 3\sqrt{3}$.
* M1 for $\sqrt{75} = 5\sqrt{3}$ or $\sqrt{12} = 2\sqrt{3}$
* A1 for $5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$ with all working shown
# 3
Expand and simplify $(3 + \sqrt{2})^2$. Give your answer in the form $a + b\sqrt{2}$ where $a$ and $b$ are integers.
* M1 for $9 + 3\sqrt{2} + 3\sqrt{2} + 2$ (four terms, at least three correct)
* M1 for $\sqrt{2} \times \sqrt{2} = 2$
* A1 $11 + 6\sqrt{2}$
# 3
Rationalise the denominator and simplify $\dfrac{4}{3 - \sqrt{5}}$.
* M1 for multiplying numerator and denominator by $3 + \sqrt{5}$
* M1 for denominator $9 - 5 = 4$
* A1 $3 + \sqrt{5}$
@ m-rounding
? Round $0.04582$ to 2 significant figures.
+ $0.046$
- $0.05$
- $0.045$
- $0.04$
= The first significant figure is 4; the next is 5, and the following 8 rounds it up to 6.
? Round $7.3649$ to 2 decimal places.
+ $7.36$
- $7.37$
- $7.4$
- $7.365$
= Look at the third decimal place (4): less than 5, so round down.
? Estimate $\dfrac{39.2 \times 5.9}{0.21}$.
+ $1200$
- $120$
- $1180$
- $12$
= Round each to 1 s.f.: 40 × 6 = 240, and 240 ÷ 0.2 = 1200.
? A length is $8.4$ cm correct to 1 decimal place. What is its error interval?
+ $8.35 \le l < 8.45$
- $8.3 \le l < 8.5$
- $8.35 < l \le 8.45$
- $8.4 \le l < 8.5$
= Half of 0.1 is 0.05, so the bounds are 8.4 ± 0.05; the upper bound is not included.
? $a = 12$ and $b = 3$, both to the nearest whole number. What is the upper bound of $a \div b$?
+ $\dfrac{12.5}{2.5} = 5$
- $\dfrac{12.5}{3.5}$
- $\dfrac{11.5}{2.5}$
- $4$
= For the largest quotient, divide the upper bound of a by the lower bound of b.
# 2
$x = 5.6$ correct to 1 decimal place. Write down the error interval for $x$.
* B1 for $5.55$ seen as the lower bound
* B1 for $5.55 \le x < 5.65$
# 3
A rectangle has length $12$ cm and width $7$ cm, both measured to the nearest centimetre.

Calculate the lower bound of the area of the rectangle.
* B1 for $11.5$ or $6.5$
* M1 for $11.5 \times 6.5$
* A1 $74.75$ cm²
# 3
Use estimation to find an approximate value of $\dfrac{612 \times 0.48}{29.6}$. You must show your working.
* M1 for rounding to $\dfrac{600 \times 0.5}{30}$
* M1 for $300 \div 30$
* A1 $10$
@ m-recurring
? Which fraction is equal to $0.\dot{3}$?
+ $\dfrac{1}{3}$
- $\dfrac{3}{10}$
- $\dfrac{33}{100}$
- $\dfrac{3}{100}$
= 0.333… = 1/3. 3/10 is exactly 0.3, which terminates.
? Which of these fractions gives a terminating decimal?
+ $\dfrac{7}{40}$
- $\dfrac{5}{12}$
- $\dfrac{2}{7}$
- $\dfrac{1}{15}$
= 40 = 2³ × 5 has only the prime factors 2 and 5, so 7/40 terminates (0.175).
? Write $0.\dot{4}\dot{5}$ as a fraction in its simplest form.
+ $\dfrac{5}{11}$
- $\dfrac{45}{100}$
- $\dfrac{9}{20}$
- $\dfrac{4}{9}$
= 100x − x = 45 so x = 45/99 = 5/11.
? To convert $x = 0.1\dot{2}$ into a fraction, which subtraction removes the recurring part?
+ $100x - 10x$
- $10x - x$
- $1000x - x$
- $100x - x$
= 10x = 1.222… and 100x = 12.222…, so 100x − 10x = 11 and x = 11/90.
? What is $\dfrac{2}{11}$ as a recurring decimal?
+ $0.\dot{1}\dot{8}$
- $0.\dot{2}$
- $0.\dot{1}\dot{2}$
- $0.1\dot{8}$
= 2 ÷ 11 = 0.181818…, so the block 18 repeats.
# 3
Prove algebraically that $0.\dot{2}\dot{7} = \dfrac{3}{11}$.
* M1 for $x = 0.2727\ldots$ and $100x = 27.2727\ldots$
* M1 for $99x = 27$
* A1 for $x = \dfrac{27}{99} = \dfrac{3}{11}$ with full working
# 3
Write $0.3\dot{8}$ as a fraction in its simplest form.
* M1 for $10x = 3.888\ldots$ and $100x = 38.888\ldots$
* M1 for $90x = 35$
* A1 $\dfrac{7}{18}$
# 2
Explain why $\dfrac{9}{24}$ can be written as a terminating decimal.
* M1 for simplifying to $\dfrac{3}{8}$
* A1 for explaining that $8 = 2^3$, so the denominator has no prime factors other than 2 and 5 (or $0.375$)
@ m-sets
? $\xi = \{1, 2, 3, \ldots, 10\}$ and $A = \{\text{even numbers}\}$. What is $n(A')$?
+ $5$
- $4$
- $6$
- $10$
= A′ is the odd numbers 1, 3, 5, 7, 9: five elements.
? $P = \{2, 3, 5, 7\}$ and $Q = \{1, 3, 5, 9\}$. What is $P \cap Q$?
+ $\{3, 5\}$
- $\{1, 2, 3, 5, 7, 9\}$
- $\{2, 7\}$
- $\{1, 9\}$
= The intersection contains elements in both sets.
? Using the same sets, what is $P \cup Q$?
+ $\{1, 2, 3, 5, 7, 9\}$
- $\{3, 5\}$
- $\{1, 2, 3, 3, 5, 5, 7, 9\}$
- $\{2, 7, 1, 9\}$
= The union contains everything in either set, each element listed once.
? What does $x \in B$ mean?
+ $x$ is an element of set $B$
- $x$ is not in set $B$
- $B$ is a subset of $x$
- $x$ is the number of elements in $B$
= The symbol ∈ means "is a member of".
? In a group of 30, 18 play football, 12 play tennis and 5 play both. How many play neither?
+ $5$
- $0$
- $10$
- $25$
= Football or tennis: 18 + 12 − 5 = 25. Neither: 30 − 25 = 5.
# 4
In a survey of 50 students: 28 study French, 20 study Spanish and 9 study neither.

(a) Draw a Venn diagram to show this information. [3]

(b) How many students study both French and Spanish? [1]
* (a) M1 for $50 - 9 = 41$ studying at least one language
* (a) M1 for $28 + 20 - 41 = 7$ in the intersection
* (a) A1 fully correct diagram: $21$, $7$, $13$ and $9$ outside
* (b) B1 $7$
# 2
$\xi = \{x : x \text{ is an integer}, 1 \le x \le 12\}$, $A = \{\text{multiples of } 3\}$, $B = \{\text{factors of } 12\}$.

List the members of $A \cap B$.
* M1 for listing A as $\{3, 6, 9, 12\}$ or B as $\{1, 2, 3, 4, 6, 12\}$
* A1 $\{3, 6, 12\}$
# 2
Shade the region $(A \cup B)'$ on a Venn diagram and describe it in words.
* B1 for shading only the region outside both circles
* B1 for "elements that are in neither A nor B"
@ m-expressions
? Simplify $5a + 3b - 2a + b$.
+ $3a + 4b$
- $7a + 4b$
- $3a + 3b$
- $7ab$
= Collect like terms: 5a − 2a = 3a and 3b + b = 4b.
? Expand $4(2x - 3)$.
+ $8x - 12$
- $8x - 3$
- $6x - 7$
- $8x + 12$
= Multiply every term inside the bracket by 4.
? Expand and simplify $(x + 5)(x - 2)$.
+ $x^2 + 3x - 10$
- $x^2 - 3x - 10$
- $x^2 + 3x + 10$
- $x^2 - 10$
= x² − 2x + 5x − 10 = x² + 3x − 10.
? Simplify $3x \times 4x^2$.
+ $12x^3$
- $7x^3$
- $12x^2$
- $7x^2$
= Multiply the numbers (12) and add the powers of x (1 + 2 = 3).
? Expand $(2x - 1)^2$.
+ $4x^2 - 4x + 1$
- $4x^2 + 1$
- $4x^2 - 2x + 1$
- $2x^2 - 4x + 1$
= (2x − 1)(2x − 1) = 4x² − 2x − 2x + 1.
# 2
Expand and simplify $3(2y + 4) - 2(y - 5)$.
* M1 for $6y + 12 - 2y + 10$ (allow one sign error)
* A1 $4y + 22$
# 3
Expand and simplify $(x + 2)(x - 1)(x + 3)$.
* M1 for expanding two brackets correctly, e.g. $x^2 + x - 2$
* M1 for multiplying by the third bracket with at least 4 terms correct
* A1 $x^3 + 4x^2 + x - 6$
# 2
Show that $(n + 3)^2 - (n - 3)^2 = 12n$.
* M1 for $n^2 + 6n + 9$ and $n^2 - 6n + 9$
* A1 for subtracting to give $12n$ with all steps shown
@ m-factorising
? Factorise fully $6x^2 + 9x$.
+ $3x(2x + 3)$
- $3(2x^2 + 3x)$
- $x(6x + 9)$
- $6x(x + 9)$
= The highest common factor of both terms is 3x.
? Factorise $x^2 + 7x + 12$.
+ $(x + 3)(x + 4)$
- $(x + 2)(x + 6)$
- $(x + 12)(x + 1)$
- $(x - 3)(x - 4)$
= Find two numbers that multiply to 12 and add to 7: 3 and 4.
? Factorise $x^2 - 49$.
+ $(x + 7)(x - 7)$
- $(x - 7)^2$
- $(x + 7)^2$
- $x(x - 49)$
= Difference of two squares: a² − b² = (a + b)(a − b).
? Factorise $x^2 - 2x - 15$.
+ $(x - 5)(x + 3)$
- $(x + 5)(x - 3)$
- $(x - 5)(x - 3)$
- $(x - 15)(x + 1)$
= −5 × 3 = −15 and −5 + 3 = −2.
? Factorise $2x^2 + 7x + 3$.
+ $(2x + 1)(x + 3)$
- $(2x + 3)(x + 1)$
- $(2x + 7)(x + 3)$
- $(x + 1)(x + 3)$
= Check: (2x + 1)(x + 3) = 2x² + 6x + x + 3 = 2x² + 7x + 3.
# 1
Factorise $5ab - 10a^2$.
* B1 $5a(b - 2a)$
# 2
Factorise $3x^2 - 10x - 8$.
* M1 for $(3x \pm a)(x \pm b)$ where $ab = \pm 8$
* A1 $(3x + 2)(x - 4)$
# 3
Simplify fully $\dfrac{x^2 - 9}{x^2 + x - 6}$.
* M1 for $(x + 3)(x - 3)$
* M1 for $(x + 3)(x - 2)$
* A1 $\dfrac{x - 3}{x - 2}$
@ m-linear-equations
? Solve $3x + 7 = 22$.
+ $x = 5$
- $x = 29/3$
- $x = 15$
- $x = 3$
= Subtract 7: 3x = 15, then divide by 3.
? Solve $5(x - 2) = 20$.
+ $x = 6$
- $x = 2$
- $x = 4.4$
- $x = 22$
= Divide by 5: x − 2 = 4, so x = 6.
? Solve $4x - 3 = 2x + 9$.
+ $x = 6$
- $x = 2$
- $x = 3$
- $x = 1$
= Subtract 2x and add 3: 2x = 12.
? Solve $\dfrac{x + 4}{3} = 5$.
+ $x = 11$
- $x = 19$
- $x = 1/3$
- $x = 15$
= Multiply by 3: x + 4 = 15.
? The angles in a triangle are $x$, $2x$ and $3x$. What is $x$?
+ $30^\circ$
- $60^\circ$
- $36^\circ$
- $90^\circ$
= x + 2x + 3x = 180, so 6x = 180.
# 3
Solve $\dfrac{2x - 1}{3} - \dfrac{x + 2}{4} = 1$.
* M1 for multiplying through by 12: $4(2x - 1) - 3(x + 2) = 12$
* M1 for $8x - 4 - 3x - 6 = 12$
* A1 $x = \dfrac{22}{5}$ (or $4.4$)
# 4
The perimeter of this rectangle is $46$ cm. The length is $(3x + 2)$ cm and the width is $(x + 1)$ cm.

Find the area of the rectangle.
* M1 for $2(3x + 2) + 2(x + 1) = 46$
* A1 $x = 5$
* M1 for $17 \times 6$
* A1 $102$ cm²
# 2
Solve $7 - 2x = 3(x + 4)$.
* M1 for $7 - 2x = 3x + 12$ and collecting terms
* A1 $x = -1$
@ m-formulae
? Make $t$ the subject of $v = u + at$.
+ $t = \dfrac{v - u}{a}$
- $t = \dfrac{v}{a} - u$
- $t = a(v - u)$
- $t = \dfrac{v + u}{a}$
= Subtract u from both sides, then divide by a.
? Using $A = \frac{1}{2}bh$, find $A$ when $b = 8$ and $h = 5$.
+ $20$
- $40$
- $13$
- $6.5$
= ½ × 8 × 5 = 20.
? Make $r$ the subject of $A = \pi r^2$.
+ $r = \sqrt{\dfrac{A}{\pi}}$
- $r = \dfrac{A}{2\pi}$
- $r = \sqrt{A\pi}$
- $r = \dfrac{\sqrt{A}}{\pi^2}$
= Divide by π, then square root.
? Find $y$ when $x = -3$ in $y = 2x^2 - x$.
+ $21$
- $15$
- $-21$
- $39$
= 2 × 9 − (−3) = 18 + 3 = 21.
? Which is an identity rather than an equation?
+ $2(x + 3) \equiv 2x + 6$
- $2x + 3 = 9$
- $x^2 = 16$
- $3x - 1 = x$
= An identity is true for every value of x.
# 3
Make $x$ the subject of $y = \dfrac{3x + 2}{x - 1}$.
* M1 for $y(x - 1) = 3x + 2$
* M1 for $xy - 3x = y + 2$
* A1 $x = \dfrac{y + 2}{y - 3}$
# 2
$s = ut + \frac{1}{2}at^2$. Work out $s$ when $u = 4$, $t = 3$ and $a = -2$.
* M1 for $4 \times 3 + \frac{1}{2} \times (-2) \times 9$
* A1 $3$
# 2
Make $h$ the subject of $V = \dfrac{1}{3}\pi r^2 h$.
* M1 for $3V = \pi r^2 h$
* A1 $h = \dfrac{3V}{\pi r^2}$
@ m-sequences
? What is the nth term of $5, 8, 11, 14, \ldots$?
+ $3n + 2$
- $5n + 3$
- $3n + 5$
- $n + 3$
= The difference is 3, so 3n; the first term is 5 = 3 + 2.
? What is the 10th term of the sequence with nth term $4n - 7$?
+ $33$
- $47$
- $3$
- $40$
= 4 × 10 − 7 = 33.
? Is $100$ a term of the sequence $3n + 1$?
+ Yes, it is the 33rd term
- No, because 100 is even
- Yes, it is the 34th term
- No, because $n$ would not be a whole number
= 3n + 1 = 100 gives n = 33, a whole number.
? What type of sequence is $2, 6, 18, 54, \ldots$?
+ Geometric
- Arithmetic
- Quadratic
- Fibonacci-type
= Each term is multiplied by 3: a geometric sequence.
? What is the next term of the Fibonacci-type sequence $1, 3, 4, 7, 11, \ldots$?
+ $18$
- $15$
- $14$
- $22$
= Each term is the sum of the previous two: 7 + 11 = 18.
# 2
Here are the first four terms of an arithmetic sequence: $20, 17, 14, 11$.

Find an expression for the nth term.
* M1 for $-3n$ seen
* A1 $23 - 3n$
# 3
Find the nth term of the quadratic sequence $4, 9, 16, 25, 36, \ldots$
* M1 for second difference 2 so $n^2$
* M1 for residual sequence $3, 5, 7, 9$ giving $2n + 1$
* A1 $n^2 + 2n + 1$ (or $(n + 1)^2$)
# 2
The nth term of a sequence is $2n^2 - 3$. Is $125$ a term of this sequence? Show how you decide.
* M1 for $2n^2 - 3 = 125$ giving $n^2 = 64$
* A1 Yes: $n = 8$ (the 8th term)
@ m-linear-graphs
? What is the gradient of $y = 4x - 3$?
+ $4$
- $-3$
- $3$
- $\dfrac{1}{4}$
= In y = mx + c, m is the gradient.
? What is the y-intercept of $2y = 6x + 8$?
+ $4$
- $8$
- $6$
- $3$
= Divide by 2: y = 3x + 4.
? Find the gradient of the line through $(1, 2)$ and $(4, 11)$.
+ $3$
- $\dfrac{1}{3}$
- $9$
- $\dfrac{13}{5}$
= Change in y ÷ change in x = 9 ÷ 3.
? Which line is parallel to $y = 2x + 5$?
+ $y = 2x - 1$
- $y = -2x + 5$
- $y = \dfrac{1}{2}x + 5$
- $y = 5x + 2$
= Parallel lines have the same gradient.
? A line is perpendicular to $y = 3x + 1$. What is its gradient?
+ $-\dfrac{1}{3}$
- $3$
- $-3$
- $\dfrac{1}{3}$
= Perpendicular gradients multiply to −1.
# 3
Find the equation of the line that passes through $(2, 7)$ and $(6, 15)$.
* M1 for gradient $\dfrac{15 - 7}{6 - 2} = 2$
* M1 for substituting a point, e.g. $7 = 2 \times 2 + c$
* A1 $y = 2x + 3$
# 3
Find the equation of the line perpendicular to $y = \frac{1}{2}x + 4$ that passes through $(3, 1)$.
* M1 for gradient $-2$
* M1 for $1 = -2 \times 3 + c$
* A1 $y = -2x + 7$
# 2
Point A is $(-1, 4)$ and point B is $(5, 10)$. Find the midpoint of AB.
* M1 for $\left(\dfrac{-1 + 5}{2}, \dfrac{4 + 10}{2}\right)$
* A1 $(2, 7)$
@ m-graphs
? What shape is the graph of $y = x^2 - 4$?
+ A U-shaped parabola crossing the y-axis at $-4$
- A straight line with gradient $-4$
- An n-shaped parabola through the origin
- A curve with asymptotes at both axes
= A positive x² term gives a U-shaped curve; the constant −4 is the y-intercept.
? Where does $y = x^2 - 4$ cross the x-axis?
+ $x = 2$ and $x = -2$
- $x = 4$ only
- $x = -4$ and $x = 4$
- It does not cross the x-axis
= Set y = 0: x² = 4.
? Which equation has a graph with asymptotes along both axes?
+ $y = \dfrac{1}{x}$
- $y = x^3$
- $y = x^2$
- $y = 2x$
= The reciprocal graph never touches the x- or y-axis.
? What is the turning point of $y = (x - 3)^2 + 1$?
+ $(3, 1)$
- $(-3, 1)$
- $(1, 3)$
- $(3, -1)$
= In completed-square form y = (x − a)² + b, the minimum is at (a, b).
? Which graph has rotational symmetry and passes through the origin with an S-shape?
+ $y = x^3$
- $y = x^2$
- $y = \dfrac{1}{x}$
- $y = 2^x$
= The cubic y = x³ has an S-shape through (0, 0).
# 4
(a) Complete the table of values for $y = x^2 - 2x - 3$. [2]

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $y$ | | $0$ | | $-4$ | | $0$ | |

(b) Use your table to write down the roots of $x^2 - 2x - 3 = 0$. [2]
* (a) B2 for $5, -3, -3, 5$ (B1 for two or three correct)
* (b) B1 $x = -1$
* (b) B1 $x = 3$
# 2
Write down the coordinates of the turning point of $y = x^2 + 6x + 5$.
* M1 for $(x + 3)^2 - 4$ or $x = -3$ from symmetry
* A1 $(-3, -4)$
# 2
Sketch $y = \dfrac{1}{x}$ for $x \neq 0$, and state the equations of its asymptotes.
* B1 for two branches in the first and third quadrants
* B1 for asymptotes $x = 0$ and $y = 0$
@ m-quadratics
? Solve $x^2 - 5x + 6 = 0$.
+ $x = 2$ or $x = 3$
- $x = -2$ or $x = -3$
- $x = 6$ or $x = -1$
- $x = 1$ or $x = 6$
= (x − 2)(x − 3) = 0.
? Solve $x^2 = 81$.
+ $x = 9$ or $x = -9$
- $x = 9$ only
- $x = 40.5$
- $x = \pm 3$
= Square roots come in positive and negative pairs.
? In the quadratic formula for $2x^2 + 3x - 5 = 0$, what is $b^2 - 4ac$?
+ $49$
- $-31$
- $9$
- $1$
= 3² − 4 × 2 × (−5) = 9 + 40 = 49.
? Write $x^2 + 8x + 3$ in completed-square form.
+ $(x + 4)^2 - 13$
- $(x + 8)^2 - 61$
- $(x + 4)^2 + 3$
- $(x + 4)^2 - 16$
= (x + 4)² = x² + 8x + 16, so subtract 13 to get +3.
? How many real solutions does $x^2 + 2x + 5 = 0$ have?
+ None
- One
- Two
- Infinitely many
= The discriminant 4 − 20 = −16 is negative.
# 3
Solve $3x^2 - 4x - 2 = 0$. Give your answers correct to 2 decimal places.
* M1 for correct substitution into the formula: $\dfrac{4 \pm \sqrt{16 + 24}}{6}$
* A1 $x = 1.72$
* A1 $x = -0.39$
# 3
Solve $x^2 + 4x - 21 = 0$ by factorising.
* M1 for $(x + 7)(x - 3)$
* A1 $x = -7$
* A1 $x = 3$
# 4
A rectangle has length $(x + 5)$ cm and width $(x - 2)$ cm. Its area is $30$ cm².

(a) Show that $x^2 + 3x - 40 = 0$. [2]

(b) Find the length of the rectangle. [2]
* (a) M1 for $(x + 5)(x - 2) = 30$
* (a) A1 for expanding to $x^2 + 3x - 10 = 30$ and rearranging
* (b) M1 for $(x + 8)(x - 5) = 0$ and rejecting $x = -8$
* (b) A1 length $= 10$ cm
@ m-simultaneous
? Solve $x + y = 10$ and $x - y = 4$.
+ $x = 7,\ y = 3$
- $x = 3,\ y = 7$
- $x = 6,\ y = 4$
- $x = 14,\ y = -4$
= Add the equations: 2x = 14.
? Solve $2x + y = 11$ and $x + y = 7$.
+ $x = 4,\ y = 3$
- $x = 3,\ y = 4$
- $x = 2,\ y = 5$
- $x = 9,\ y = -2$
= Subtract: x = 4, then y = 3.
? Graphically, the solution to a pair of simultaneous equations is…
+ the point where the two graphs intersect
- the y-intercept of each graph
- the gradient of the two lines
- the point where each graph crosses the x-axis
= Both equations are true only at the intersection.
? Two pens and a ruler cost £1.30. One pen and a ruler cost 80p. What does a pen cost?
+ 50p
- 30p
- 65p
- 40p
= Subtract the equations: one pen = 130 − 80 = 50p.
? When solving $y = x^2$ and $y = x + 2$ by substitution, which equation do you get?
+ $x^2 - x - 2 = 0$
- $x^2 + x + 2 = 0$
- $x^2 = 2$
- $2x = x^2$
= Set x² = x + 2 and rearrange.
# 3
Solve the simultaneous equations
$3x + 2y = 16$
$5x - 3y = 14$
* M1 for a correct method to eliminate one variable, e.g. $9x + 6y = 48$ and $10x - 6y = 28$
* A1 $x = 4$
* A1 $y = 2$
# 4
Three adult tickets and two child tickets cost £39. Two adult tickets and three child tickets cost £36. Find the cost of one adult ticket and one child ticket.
* M1 for forming $3a + 2c = 39$ and $2a + 3c = 36$
* M1 for a correct elimination method
* A1 adult £9
* A1 child £6
# 5
Solve algebraically $y = 2x + 1$ and $x^2 + y^2 = 13$.
* M1 for substituting: $x^2 + (2x + 1)^2 = 13$
* M1 for $5x^2 + 4x - 12 = 0$
* M1 for $(5x - 6)(x + 2) = 0$
* A1 $x = \dfrac{6}{5},\ y = \dfrac{17}{5}$
* A1 $x = -2,\ y = -3$
@ m-inequalities
? Solve $2x + 5 > 13$.
+ $x > 4$
- $x > 9$
- $x < 4$
- $x > 6.5$
= Subtract 5, then divide by 2.
? Which integers satisfy $-2 < n \le 2$?
+ $-1, 0, 1, 2$
- $-2, -1, 0, 1, 2$
- $-2, -1, 0, 1$
- $-1, 0, 1$
= −2 is excluded (strict inequality) and 2 is included.
? Solve $-3x \ge 12$.
+ $x \le -4$
- $x \ge -4$
- $x \le 4$
- $x \ge 4$
= Dividing by a negative number reverses the inequality sign.
? On a number line, an open circle at 3 with an arrow to the right shows…
+ $x > 3$
- $x \ge 3$
- $x < 3$
- $x \le 3$
= An open circle means 3 is not included.
? Solve $x^2 < 25$.
+ $-5 < x < 5$
- $x < 5$
- $x < -5$ or $x > 5$
- $x < \pm 5$
= The parabola y = x² − 25 is below the axis between its roots.
# 3
Solve $5 \le 3x - 1 < 14$ and list the integer values of $x$.
* M1 for $6 \le 3x < 15$
* A1 $2 \le x < 5$
* B1 $2, 3, 4$
# 3
Solve $x^2 - 3x - 10 > 0$.
* M1 for critical values $x = 5$ and $x = -2$
* M1 for a sketch or test showing the regions
* A1 $x < -2$ or $x > 5$
# 3
On a grid, shade the region that satisfies $y \ge 1$, $x + y \le 6$ and $y < 2x$. Label it R.
* B1 for drawing $y = 1$ and $x + y = 6$ correctly
* B1 for drawing $y = 2x$ as a dashed line
* B1 for the correct triangular region labelled R
@ m-functions
? $f(x) = 3x - 2$. What is $f(4)$?
+ $10$
- $14$
- $12$
- $6$
= 3 × 4 − 2 = 10.
? $f(x) = 2x + 1$. What is $f^{-1}(x)$?
+ $\dfrac{x - 1}{2}$
- $\dfrac{x + 1}{2}$
- $2x - 1$
- $\dfrac{1}{2x + 1}$
= Write y = 2x + 1, swap x and y, rearrange: x = 2y + 1 so y = (x − 1)/2.
? $f(x) = x^2$ and $g(x) = x + 3$. What is $fg(x)$?
+ $(x + 3)^2$
- $x^2 + 3$
- $x^2(x + 3)$
- $x^3 + 3$
= fg(x) means apply g first, then f.
? $f(x) = x^2$ and $g(x) = x + 3$. What is $gf(2)$?
+ $7$
- $25$
- $10$
- $5$
= f(2) = 4, then g(4) = 7.
? $h(x) = \dfrac{1}{x - 5}$. Which value must be excluded from the domain?
+ $x = 5$
- $x = 0$
- $x = -5$
- $x = 1$
= Division by zero is undefined when x − 5 = 0.
# 2
$f(x) = 4x - 3$ and $g(x) = x^2 + 1$. Find $gf(x)$ in its simplest form.
* M1 for $(4x - 3)^2 + 1$
* A1 $16x^2 - 24x + 10$
# 3
$f(x) = \dfrac{3x + 1}{x - 2}$. Find $f^{-1}(x)$.
* M1 for $y = \dfrac{3x + 1}{x - 2}$ leading to $xy - 2y = 3x + 1$
* M1 for $x(y - 3) = 2y + 1$
* A1 $f^{-1}(x) = \dfrac{2x + 1}{x - 3}$
# 2
$f(x) = 2x + 5$. Solve $f(x) = f^{-1}(x)$.
* M1 for $f^{-1}(x) = \dfrac{x - 5}{2}$ and $2x + 5 = \dfrac{x - 5}{2}$
* A1 $x = -5$
@ m-graph-transformations
? The graph of $y = f(x)$ is transformed to $y = f(x) + 3$. Which transformation is this?
+ Translation by $\begin{pmatrix} 0 \\ 3 \end{pmatrix}$
- Translation by $\begin{pmatrix} 3 \\ 0 \end{pmatrix}$
- Translation by $\begin{pmatrix} -3 \\ 0 \end{pmatrix}$
- Stretch by scale factor 3
= Adding outside the function moves the graph up.
? Which transformation maps $y = f(x)$ to $y = f(x - 2)$?
+ Translation 2 units right
- Translation 2 units left
- Translation 2 units down
- Reflection in $x = 2$
= Inside the brackets the effect is the opposite: −2 moves right.
? $y = -f(x)$ is a…
+ reflection in the x-axis
- reflection in the y-axis
- rotation of 180° about the origin
- translation down
= Every y-value changes sign.
? The point $(3, 5)$ lies on $y = f(x)$. Where does it move under $y = f(-x)$?
+ $(-3, 5)$
- $(3, -5)$
- $(-3, -5)$
- $(5, 3)$
= f(−x) reflects in the y-axis, changing the sign of x.
? The minimum of $y = f(x)$ is at $(1, -4)$. What is the minimum of $y = f(x + 3)$?
+ $(-2, -4)$
- $(4, -4)$
- $(1, -1)$
- $(1, -7)$
= f(x + 3) translates 3 units left.
# 2
The graph of $y = x^2$ is translated to give $y = (x - 4)^2 + 1$. Describe the transformation fully.
* B1 for translation
* B1 by vector $\begin{pmatrix} 4 \\ 1 \end{pmatrix}$
# 2
The curve $y = f(x)$ has a maximum point at $(2, 6)$. Write down the coordinates of the maximum point of (a) $y = f(x) - 5$ (b) $y = f(-x)$.
* B1 (a) $(2, 1)$
* B1 (b) $(-2, 6)$
# 2
The graph of $y = \sin x$ is transformed to $y = \sin(x + 90^\circ)$. Describe the transformation and name the graph it produces.
* B1 translation $90^\circ$ to the left (vector $\begin{pmatrix} -90 \\ 0 \end{pmatrix}$)
* B1 it produces $y = \cos x$
@ m-real-graphs
? On a distance–time graph, what does the gradient represent?
+ Speed
- Acceleration
- Distance travelled
- Time taken
= Gradient = change in distance ÷ change in time.
? On a velocity–time graph, what does the area under the graph represent?
+ Distance travelled
- Acceleration
- Average speed
- Time
= Area = velocity × time = distance.
? A velocity–time graph goes from 0 to 12 m/s in 4 s. What is the acceleration?
+ $3\ \text{m/s}^2$
- $48\ \text{m/s}^2$
- $0.33\ \text{m/s}^2$
- $8\ \text{m/s}^2$
= Gradient = 12 ÷ 4 = 3.
? What does a horizontal section on a distance–time graph mean?
+ The object is stationary
- The object is moving at constant speed
- The object is accelerating
- The object is returning
= Distance is not changing.
? A taxi charges a fixed fee plus a cost per mile. What does the y-intercept of the cost graph show?
+ The fixed fee
- The cost per mile
- The total cost of the journey
- The average speed
= When the distance is 0, the cost is the fixed charge.
# 3
A car accelerates uniformly from rest to $20$ m/s in $8$ seconds, travels at $20$ m/s for $12$ seconds, then decelerates uniformly to rest in $5$ seconds. Calculate the total distance travelled.
* M1 for finding the area of at least one section, e.g. $\frac{1}{2} \times 8 \times 20 = 80$
* M1 for $80 + 240 + 50$
* A1 $370$ m
# 3
A curved velocity–time graph passes through $(2, 6)$ and $(6, 14)$, and the tangent at $t = 4$ passes through both points. Estimate the acceleration at $t = 4$ seconds and explain what it represents.
* M1 for $\dfrac{14 - 6}{6 - 2}$
* A1 $2$ m/s²
* B1 the rate of change of velocity at that instant
# 2
Use 4 strips of equal width to explain how you would estimate the area under a curved velocity–time graph from $t = 0$ to $t = 8$, and state whether trapezia give an over- or underestimate for a curve that bends upwards (concave up).
* B1 split into trapezia of width 2 and add their areas
* B1 overestimate (the chords lie above the curve)
@ m-proof
? Which expression is always even when $n$ is an integer?
+ $2n + 4$
- $2n + 1$
- $n + 2$
- $3n$
= 2n + 4 = 2(n + 2), a multiple of 2.
? How can you represent three consecutive integers?
+ $n,\ n + 1,\ n + 2$
- $n,\ 2n,\ 3n$
- $n,\ n + 2,\ n + 4$
- $2n,\ 2n + 1,\ 2n + 3$
= Consecutive integers differ by 1.
? Which is a general odd number, where $n$ is an integer?
+ $2n + 1$
- $n + 1$
- $2n$
- $n^2$
= 2n is always even, so 2n + 1 is always odd.
? To disprove the statement "all primes are odd", you need…
+ one counter-example, such as 2
- an algebraic proof
- to check the first ten primes
- a Venn diagram
= A single counter-example disproves a general statement.
? The sum of two consecutive odd numbers $2n + 1$ and $2n + 3$ is…
+ $4n + 4$, a multiple of 4
- $4n + 3$, an odd number
- $2n + 4$, an even number
- $4n$, a square number
= 2n + 1 + 2n + 3 = 4n + 4 = 4(n + 1).
# 3
Prove that the sum of any three consecutive integers is a multiple of 3.
* M1 for $n + (n + 1) + (n + 2)$
* M1 for $3n + 3$
* A1 for $3(n + 1)$ with a conclusion
# 3
Prove that $(2n + 1)^2 - (2n - 1)^2$ is a multiple of 8 for all positive integers $n$.
* M1 for $4n^2 + 4n + 1$ or $4n^2 - 4n + 1$
* M1 for $8n$
* A1 for "$8n = 8 \times n$, which is a multiple of 8"
# 3
Prove that the product of two odd numbers is always odd.
* M1 for $(2m + 1)(2n + 1)$
* M1 for $4mn + 2m + 2n + 1$
* A1 for $2(2mn + m + n) + 1$, which is odd
@ m-iteration
? The iteration formula $x_{n+1} = \sqrt{5 + x_n}$ starts with $x_0 = 2$. What is $x_1$ to 3 decimal places?
+ $2.646$
- $2.236$
- $7.000$
- $3.000$
= √(5 + 2) = √7 = 2.6457…
? Why is a change of sign useful?
+ It shows a root lies between two values of a continuous function
- It shows the function is a straight line
- It gives the exact root
- It shows there are no roots
= If f(a) and f(b) have opposite signs, the graph crosses zero between them.
? $f(x) = x^3 - x - 4$. What is $f(1)$ and $f(2)$?
+ $-4$ and $2$
- $4$ and $2$
- $-4$ and $-2$
- $2$ and $4$
= f(1) = 1 − 1 − 4 = −4; f(2) = 8 − 2 − 4 = 2.
? Rearranging $x^3 + 2x - 7 = 0$ gives which iteration formula?
+ $x_{n+1} = \sqrt[3]{7 - 2x_n}$
- $x_{n+1} = \sqrt[3]{7 + 2x_n}$
- $x_{n+1} = 7 - 2x_n^3$
- $x_{n+1} = \dfrac{x_n^3}{7}$
= x³ = 7 − 2x, then take the cube root.
? When should you stop iterating to find a root to 2 d.p.?
+ When successive values agree when rounded to 2 d.p.
- After exactly three iterations
- When $x_n$ becomes negative
- When $x_{n+1} = 0$
= Agreement to the required accuracy shows convergence.
# 2
Show that the equation $x^3 - 4x + 1 = 0$ has a solution between $x = 1$ and $x = 2$.
* M1 for $f(1) = -2$ and $f(2) = 1$
* A1 for "change of sign (and the function is continuous), so there is a root between 1 and 2"
# 3
Use the iteration formula $x_{n+1} = \sqrt[3]{4x_n - 1}$ with $x_0 = 2$ to find $x_3$, giving your answer to 4 decimal places.
* M1 for $x_1 = \sqrt[3]{7} = 1.9129\ldots$
* M1 for $x_2 = 1.8806\ldots$
* A1 $x_3 = 1.8684$
# 2
Show that $x^3 - 4x + 1 = 0$ can be rearranged to give $x = \sqrt[3]{4x - 1}$.
* M1 for $x^3 = 4x - 1$
* A1 for taking the cube root of both sides
@ m-calculus
? Differentiate $y = x^4$.
+ $\dfrac{dy}{dx} = 4x^3$
- $\dfrac{dy}{dx} = x^3$
- $\dfrac{dy}{dx} = 4x^4$
- $\dfrac{dy}{dx} = \dfrac{x^5}{5}$
= Multiply by the power and reduce the power by 1.
? Differentiate $y = 3x^2 - 5x + 7$.
+ $6x - 5$
- $6x - 5 + 7$
- $3x - 5$
- $6x^2 - 5x$
= 3x² → 6x, −5x → −5, and a constant differentiates to 0.
? What is the gradient of $y = x^3$ at $x = 2$?
+ $12$
- $8$
- $6$
- $3$
= dy/dx = 3x², and 3 × 2² = 12.
? At a turning point, the value of $\dfrac{dy}{dx}$ is…
+ $0$
- $1$
- undefined
- equal to $y$
= The tangent is horizontal at a turning point.
? Differentiate $y = \dfrac{1}{x}$.
+ $-\dfrac{1}{x^2}$
- $\dfrac{1}{x^2}$
- $\ln x$
- $-\dfrac{1}{x}$
= y = x⁻¹, so dy/dx = −x⁻².
# 4
Find the coordinates of the turning point of $y = x^2 - 6x + 11$ and determine whether it is a maximum or a minimum.
* M1 for $\dfrac{dy}{dx} = 2x - 6$
* M1 for $2x - 6 = 0$ so $x = 3$
* A1 $(3, 2)$
* B1 minimum, since $\dfrac{d^2y}{dx^2} = 2 > 0$ (or the $x^2$ coefficient is positive)
# 3
Find the equation of the tangent to $y = x^3 - 2x$ at the point where $x = 1$.
* M1 for $\dfrac{dy}{dx} = 3x^2 - 2$, giving gradient $1$
* M1 for the point $(1, -1)$
* A1 $y = x - 2$
# 3
The displacement of a particle is $s = t^3 - 6t^2 + 9t$ metres at time $t$ seconds. Find the times when the particle is instantaneously at rest.
* M1 for $v = \dfrac{ds}{dt} = 3t^2 - 12t + 9$
* M1 for $3(t - 1)(t - 3) = 0$
* A1 $t = 1$ s and $t = 3$ s
@ m-circle-equation
? What is the equation of a circle with centre the origin and radius 5?
+ $x^2 + y^2 = 25$
- $x^2 + y^2 = 5$
- $x + y = 25$
- $x^2 - y^2 = 25$
= A circle centred at O with radius r is x² + y² = r².
? What is the radius of $x^2 + y^2 = 49$?
+ $7$
- $49$
- $24.5$
- $14$
= r² = 49, so r = 7.
? Does the point $(3, 4)$ lie on $x^2 + y^2 = 25$?
+ Yes
- No, it lies inside
- No, it lies outside
- It cannot be decided
= 3² + 4² = 9 + 16 = 25.
? What is the gradient of the radius from the origin to $(3, 4)$?
+ $\dfrac{4}{3}$
- $\dfrac{3}{4}$
- $-\dfrac{3}{4}$
- $7$
= Gradient = 4 ÷ 3.
? What is the gradient of the tangent to $x^2 + y^2 = 25$ at $(3, 4)$?
+ $-\dfrac{3}{4}$
- $\dfrac{4}{3}$
- $\dfrac{3}{4}$
- $-\dfrac{4}{3}$
= The tangent is perpendicular to the radius, so its gradient is −3/4.
# 3
Find the equation of the tangent to the circle $x^2 + y^2 = 20$ at the point $(2, 4)$.
* M1 for gradient of radius $= 2$
* M1 for gradient of tangent $= -\dfrac{1}{2}$ and substituting $(2, 4)$
* A1 $y = -\dfrac{1}{2}x + 5$
# 2
Show that the point $(-5, 12)$ lies on the circle with centre $(0, 0)$ and radius $13$.
* M1 for $(-5)^2 + 12^2$
* A1 $25 + 144 = 169 = 13^2$, so it lies on the circle
# 4
The line $y = x + 1$ meets the circle $x^2 + y^2 = 13$ at points A and B. Find the coordinates of A and B.
* M1 for $x^2 + (x + 1)^2 = 13$
* M1 for $2x^2 + 2x - 12 = 0$, i.e. $x^2 + x - 6 = 0$
* A1 $(2, 3)$
* A1 $(-3, -2)$
@ m-ratio
? Simplify the ratio $18 : 24$.
+ $3 : 4$
- $9 : 12$
- $6 : 8$
- $4 : 3$
= Divide both parts by the HCF, 6.
? Share £60 in the ratio $2 : 3$. What is the larger share?
+ £36
- £24
- £30
- £40
= 5 parts = £60, so 1 part = £12 and 3 parts = £36.
? A recipe uses flour and sugar in the ratio $5 : 2$. How much sugar is needed with 300 g of flour?
+ 120 g
- 150 g
- 60 g
- 750 g
= 5 parts = 300 g, so 1 part = 60 g and 2 parts = 120 g.
? The ratio of boys to girls is $3 : 5$. What fraction of the group are girls?
+ $\dfrac{5}{8}$
- $\dfrac{5}{3}$
- $\dfrac{3}{5}$
- $\dfrac{3}{8}$
= There are 8 parts in total and 5 of them are girls.
? Write $250\text{ g} : 1\text{ kg}$ in the form $1 : n$.
+ $1 : 4$
- $1 : 0.25$
- $1 : 40$
- $250 : 1$
= Convert to the same units: 250 g : 1000 g = 1 : 4.
# 3
Amir and Bea share some money in the ratio $4 : 7$. Bea gets £45 more than Amir. How much money do they share altogether?
* M1 for $7 - 4 = 3$ parts $= £45$
* M1 for 1 part $= £15$ and $11 \times 15$
* A1 £165
# 3
Orange paint is made by mixing red and yellow in the ratio $3 : 5$. Jo has 2.4 litres of red paint and 3.5 litres of yellow paint. What is the greatest amount of orange paint she can make?
* M1 for red needed for 3.5 l of yellow $= 2.1$ l, or yellow needed for 2.4 l of red $= 4$ l
* M1 for identifying that yellow limits the amount
* A1 $5.6$ litres
# 2
$x : y = 2 : 5$ and $y : z = 3 : 4$. Find $x : y : z$ in its simplest form.
* M1 for scaling to a common $y$: $6 : 15$ and $15 : 20$
* A1 $6 : 15 : 20$
@ m-proportion
? $y$ is directly proportional to $x$. When $x = 4$, $y = 20$. What is $y$ when $x = 7$?
+ $35$
- $23$
- $28$
- $11.4$
= y = 5x, so y = 35.
? 6 workers take 10 days to build a wall. How long would 4 workers take?
+ 15 days
- 6.7 days
- 8 days
- 12 days
= Inverse proportion: 6 × 10 = 60 worker-days, and 60 ÷ 4 = 15.
? Which graph shows direct proportion?
+ A straight line through the origin
- A straight line with a positive y-intercept
- A curve that gets closer to the axes
- A horizontal line
= y = kx is a straight line through (0, 0).
? $y \propto \dfrac{1}{x}$. If $x$ doubles, what happens to $y$?
+ It halves
- It doubles
- It quadruples
- It stays the same
= y = k/x, so doubling x halves y.
? 5 pens cost £3.40. How much do 8 pens cost?
+ £5.44
- £5.40
- £6.80
- £2.13
= One pen costs 68p, and 8 × 68p = £5.44.
# 3
$y$ is directly proportional to the square of $x$. When $x = 3$, $y = 36$. Find $y$ when $x = 5$.
* M1 for $y = kx^2$
* M1 for $k = 4$
* A1 $100$
# 3
$T$ is inversely proportional to $\sqrt{d}$. When $d = 16$, $T = 5$. Find $T$ when $d = 25$.
* M1 for $T = \dfrac{k}{\sqrt{d}}$
* M1 for $k = 20$
* A1 $4$
# 2
A car uses 18 litres of fuel to travel 240 km. How far can it travel on 45 litres at the same rate?
* M1 for $240 \div 18 \times 45$ or equivalent
* A1 $600$ km
@ m-percentages
? Increase £80 by 15%.
+ £92
- £95
- £68
- £12
= £80 × 1.15 = £92.
? A jacket costs £60 after a 25% reduction. What was the original price?
+ £80
- £75
- £45
- £85
= £60 is 75% of the original, so £60 ÷ 0.75 = £80.
? What is the multiplier for a 7% decrease?
+ $0.93$
- $0.07$
- $1.07$
- $0.7$
= 100% − 7% = 93%.
? A value rises from 40 to 50. What is the percentage increase?
+ 25%
- 20%
- 10%
- 50%
= Increase ÷ original = 10 ÷ 40 = 0.25.
? £2000 is invested at 3% compound interest per year. Which calculation gives the value after 5 years?
+ $2000 \times 1.03^5$
- $2000 \times 1.15$
- $2000 + 5 \times 60$
- $2000 \times 1.3^5$
= Compound interest multiplies by 1.03 each year.
# 3
A car is bought for £18 000. It depreciates by 12% each year. Work out its value after 3 years.
* M1 for $0.88$ as a multiplier
* M1 for $18\,000 \times 0.88^3$
* A1 £12 266.50 (accept £12 266 or £12 267)
# 2
Compare simple interest and compound interest: £5000 is invested for 2 years at 4% per year. How much more does compound interest earn than simple interest?
* M1 for simple $= £400$ and compound $= 5000 \times 1.04^2 - 5000 = £408$
* A1 £8
# 3
In a sale, prices are reduced by 30%. Then a further 10% is taken off the sale price. Sam says this is the same as a 40% reduction. Is Sam correct? Show your working.
* M1 for $0.7 \times 0.9$
* A1 $0.63$, i.e. a 37% reduction
* A1 No, Sam is wrong: the second discount is taken from a smaller price
@ m-compound-measures
? A car travels 150 km in 2.5 hours. What is its average speed?
+ 60 km/h
- 375 km/h
- 52.5 km/h
- 65 km/h
= Speed = distance ÷ time = 150 ÷ 2.5.
? A block has mass 600 g and volume 75 cm³. What is its density?
+ 8 g/cm³
- 45 000 g/cm³
- 0.125 g/cm³
- 525 g/cm³
= Density = mass ÷ volume.
? A force of 120 N acts on an area of 0.4 m². What is the pressure?
+ 300 N/m²
- 48 N/m²
- 120.4 N/m²
- 0.0033 N/m²
= Pressure = force ÷ area.
? Convert 72 km/h into m/s.
+ 20 m/s
- 72 000 m/s
- 1.2 m/s
- 259.2 m/s
= 72 000 m ÷ 3600 s = 20 m/s.
? How long does it take to travel 45 miles at 30 mph?
+ 1 hour 30 minutes
- 1 hour 15 minutes
- 1 hour 50 minutes
- 40 minutes
= Time = 45 ÷ 30 = 1.5 hours.
# 3
Liquid A has density $0.8$ g/cm³ and liquid B has density $1.2$ g/cm³. 200 cm³ of A is mixed with 300 cm³ of B. Find the density of the mixture.
* M1 for masses $160$ g and $360$ g
* M1 for $520 \div 500$
* A1 $1.04$ g/cm³
# 3
A runner completes 5 km in 22 minutes 30 seconds. Work out her average speed in km/h.
* M1 for $22.5$ minutes $= 0.375$ hours
* M1 for $5 \div 0.375$
* A1 $13.3$ km/h (accept $13\frac{1}{3}$)
# 2
A box weighing 450 N rests on a face measuring 0.5 m by 0.3 m. Calculate the pressure on the floor.
* M1 for area $= 0.15$ m²
* A1 $3000$ N/m² (Pa)
@ m-angles
? What do the interior angles of a pentagon add up to?
+ $540^\circ$
- $360^\circ$
- $720^\circ$
- $900^\circ$
= (n − 2) × 180 = 3 × 180.
? What is each exterior angle of a regular hexagon?
+ $60^\circ$
- $120^\circ$
- $30^\circ$
- $72^\circ$
= Exterior angles add to 360°, so 360 ÷ 6.
? Two parallel lines are crossed by a transversal. Alternate angles are…
+ equal
- supplementary (add to 180°)
- complementary (add to 90°)
- always 90°
= Alternate angles (a Z-shape) are equal.
? Angles on a straight line are $3x$ and $x + 20$. What is $x$?
+ $40^\circ$
- $50^\circ$
- $20^\circ$
- $45^\circ$
= 4x + 20 = 180, so x = 40.
? A regular polygon has exterior angles of $24^\circ$. How many sides does it have?
+ 15
- 12
- 24
- 18
= 360 ÷ 24 = 15.
# 3
The interior angle of a regular polygon is $156^\circ$. How many sides does it have? Give a reason.
* M1 for exterior angle $= 180 - 156 = 24^\circ$
* M1 for $360 \div 24$
* A1 15 sides
# 3
ABC is an isosceles triangle with AB = AC. Angle BAC is $40^\circ$. Line BC is extended to D. Work out angle ACD, giving reasons for each step.
* M1 for angle ABC = angle ACB $= 70^\circ$ (base angles of an isosceles triangle are equal, angles in a triangle sum to $180^\circ$)
* M1 for $180 - 70$ (angles on a straight line sum to $180^\circ$)
* A1 $110^\circ$ with reasons
# 2
Two parallel lines are cut by a transversal. One of the co-interior angles is $3y$ and the other is $2y + 30$. Find $y$.
* M1 for $3y + 2y + 30 = 180$ (co-interior angles sum to $180^\circ$)
* A1 $y = 30$
@ m-shapes
? Which quadrilateral has diagonals that bisect each other at right angles but has unequal angles?
+ Rhombus
- Rectangle
- Kite
- Trapezium
= A rhombus has perpendicular diagonals that bisect each other; its angles need not be 90°.
? Which condition is NOT enough to prove two triangles congruent?
+ AAA (three equal angles)
- SSS
- SAS
- RHS
= AAA proves triangles similar, not congruent: they could be different sizes.
? Two similar triangles have corresponding sides 4 cm and 10 cm. What is the scale factor?
+ $2.5$
- $6$
- $0.4$
- $40$
= 10 ÷ 4 = 2.5.
? Two similar shapes have a length scale factor of 3. What is the area scale factor?
+ $9$
- $3$
- $6$
- $27$
= Area scale factor = (length scale factor)².
? How many lines of symmetry does a regular pentagon have?
+ 5
- 2
- 10
- 1
= A regular polygon with n sides has n lines of symmetry.
# 3
Triangles ABC and PQR are similar. AB = 6 cm, BC = 9 cm, PQ = 10 cm. Find QR.
* M1 for scale factor $\dfrac{10}{6}$
* M1 for $9 \times \dfrac{10}{6}$
* A1 $15$ cm
# 3
Two similar cylinders have volumes 54 cm³ and 250 cm³. The smaller has height 6 cm. Find the height of the larger cylinder.
* M1 for volume scale factor $\dfrac{250}{54} = \dfrac{125}{27}$
* M1 for length scale factor $\dfrac{5}{3}$
* A1 $10$ cm
# 3
ABCD is a parallelogram. Prove that triangles ABD and CDB are congruent.
* B1 AB = CD (opposite sides of a parallelogram are equal) and AD = CB
* B1 BD is common to both triangles
* B1 congruent by SSS
@ m-constructions
? What is the locus of points 3 cm from a fixed point P?
+ A circle of radius 3 cm centred on P
- A straight line 3 cm long
- A square of side 3 cm
- Two parallel lines
= Every point on the circle is exactly 3 cm from P.
? The locus of points equidistant from two points A and B is…
+ the perpendicular bisector of AB
- the angle bisector at A
- a circle through A and B
- the line AB itself
= Points on the perpendicular bisector are the same distance from A and B.
? A bearing of $070^\circ$ is measured…
+ clockwise from north
- anticlockwise from north
- clockwise from east
- from the nearest axis
= Bearings are three-figure angles measured clockwise from north.
? The bearing of B from A is $070^\circ$. What is the bearing of A from B?
+ $250^\circ$
- $110^\circ$
- $290^\circ$
- $070^\circ$
= Add 180° to reverse a bearing.
? The locus of points equidistant from two intersecting lines is…
+ the angle bisectors of the lines
- a circle
- the perpendicular bisector
- a parallel line
= Bisecting the angle gives points equally distant from both arms.
# 2
A ship sails from port P on a bearing of $135^\circ$. Describe its direction in words and state the bearing it must sail on to return directly to P.
* B1 south-east
* B1 $315^\circ$
# 3
A garden is a rectangle 10 m by 6 m. A tree is planted so that it is more than 3 m from every side and closer to corner A than to corner B (A and B are the ends of a long side). Describe how you would construct the region where the tree can be planted.
* B1 lines 3 m inside each side, parallel to the sides
* B1 the perpendicular bisector of AB, constructed with compasses
* B1 the region inside the inner rectangle on A's side of the bisector identified
# 2
Describe how to construct the bisector of angle ABC using a ruler and compasses only.
* B1 arc from B crossing both arms
* B1 equal arcs from those two points intersecting; join the intersection to B
@ m-transformations
? Which transformation keeps a shape the same size and orientation but moves it?
+ Translation
- Rotation
- Reflection
- Enlargement
= A translation slides the shape without turning or flipping.
? A shape is enlarged by scale factor $\frac{1}{2}$. What happens to its lengths?
+ They halve
- They double
- They stay the same
- They become negative
= A scale factor between 0 and 1 makes the shape smaller.
? The point $(2, 5)$ is reflected in the line $y = x$. What is its image?
+ $(5, 2)$
- $(-2, 5)$
- $(2, -5)$
- $(-5, -2)$
= Reflecting in y = x swaps the coordinates.
? What information is needed to describe a rotation fully?
+ Angle, direction and centre
- Angle only
- Centre and scale factor
- A vector
= For example, 90° clockwise about (0, 0).
? The point $(3, 1)$ is rotated $180^\circ$ about the origin. What is its image?
+ $(-3, -1)$
- $(1, 3)$
- $(-1, -3)$
- $(3, -1)$
= A half-turn about O changes the sign of both coordinates.
# 2
Triangle A has vertices $(1, 1)$, $(3, 1)$ and $(1, 4)$. Translate it by the vector $\begin{pmatrix} -4 \\ 2 \end{pmatrix}$ and give the new vertices.
* M1 for at least one vertex correct
* A1 $(-3, 3)$, $(-1, 3)$, $(-3, 6)$
# 3
Shape P is enlarged with scale factor $-2$ about the origin. One vertex of P is at $(1, 3)$. (a) Find its image. [1] (b) Describe two effects of a negative scale factor. [2]
* (a) B1 $(-2, -6)$
* (b) B1 the image is on the opposite side of the centre of enlargement
* (b) B1 the image is inverted (rotated $180^\circ$), with lengths doubled
# 2
Describe fully the single transformation that maps triangle T with vertices $(1, 2)$, $(3, 2)$, $(3, 5)$ onto triangle U with vertices $(-1, 2)$, $(-3, 2)$, $(-3, 5)$.
* B1 reflection
* B1 in the y-axis (the line $x = 0$)
@ m-area
? What is the area of a triangle with base 10 cm and height 6 cm?
+ 30 cm²
- 60 cm²
- 16 cm²
- 15 cm²
= Area = ½ × base × height.
? What is the area of a trapezium with parallel sides 5 cm and 9 cm and height 4 cm?
+ 28 cm²
- 56 cm²
- 180 cm²
- 18 cm²
= ½(a + b)h = ½ × 14 × 4.
? What is the circumference of a circle of diameter 10 cm, to 1 d.p.?
+ 31.4 cm
- 78.5 cm
- 62.8 cm
- 15.7 cm
= C = πd = π × 10.
? What is the area of a circle of radius 3 cm, in terms of $\pi$?
+ $9\pi$ cm²
- $6\pi$ cm²
- $3\pi$ cm²
- $36\pi$ cm²
= A = πr² = π × 3².
? A sector has radius 6 cm and angle $90^\circ$. What is its area in terms of $\pi$?
+ $9\pi$ cm²
- $36\pi$ cm²
- $3\pi$ cm²
- $18\pi$ cm²
= A quarter of π × 6² = 36π ÷ 4.
# 3
A semicircle has diameter 12 cm. Work out its perimeter, giving your answer to 1 decimal place.
* M1 for $\dfrac{1}{2} \times \pi \times 12 = 18.849\ldots$
* M1 for adding the diameter, 12
* A1 $30.8$ cm
# 3
A sector has radius 8 cm and angle $135^\circ$. Calculate (a) the arc length, (b) the area. Give your answers in terms of $\pi$.
* M1 for $\dfrac{135}{360}$ used
* A1 (a) arc length $= 6\pi$ cm
* A1 (b) area $= 24\pi$ cm²
# 4
A square of side 10 cm has a circle of diameter 10 cm cut out of it. What percentage of the square is left? Give your answer to 1 decimal place.
* M1 for circle area $= \pi \times 5^2 = 78.53\ldots$
* M1 for $100 - 78.53\ldots = 21.46\ldots$
* M1 for $\dfrac{21.46\ldots}{100} \times 100$
* A1 $21.5\%$
@ m-volume
? What is the volume of a cuboid 4 cm by 5 cm by 6 cm?
+ 120 cm³
- 15 cm³
- 148 cm³
- 60 cm³
= Volume = length × width × height.
? A prism has cross-sectional area 12 cm² and length 9 cm. What is its volume?
+ 108 cm³
- 21 cm³
- 54 cm³
- 1296 cm³
= Volume of a prism = area of cross-section × length.
? What is the volume of a cylinder with radius 2 cm and height 5 cm, in terms of $\pi$?
+ $20\pi$ cm³
- $10\pi$ cm³
- $50\pi$ cm³
- $100\pi$ cm³
= V = πr²h = π × 4 × 5.
? What is the surface area of a cube with side 3 cm?
+ 54 cm²
- 27 cm²
- 36 cm²
- 9 cm²
= 6 faces × 9 cm².
? The volume of a cone is…
+ $\dfrac{1}{3}\pi r^2 h$
- $\pi r^2 h$
- $\dfrac{4}{3}\pi r^3$
- $2\pi r h$
= A cone has one third of the volume of a cylinder with the same base and height.
# 3
A cylinder has radius 4 cm and height 10 cm. Calculate its total surface area to 3 significant figures.
* M1 for curved surface $2\pi \times 4 \times 10 = 80\pi$
* M1 for two circles $2 \times \pi \times 16 = 32\pi$
* A1 $352$ cm²
# 3
A sphere has volume 288π cm³. Find its radius.
* M1 for $\dfrac{4}{3}\pi r^3 = 288\pi$
* M1 for $r^3 = 216$
* A1 $r = 6$ cm
# 3
Water flows into a cuboid tank 80 cm by 50 cm by 60 cm at 4 litres per minute. How long does it take to fill the tank? (1 litre = 1000 cm³)
* M1 for volume $= 240\,000$ cm³
* M1 for $240$ litres $\div 4$
* A1 $60$ minutes
@ m-pythagoras-trig
? A right-angled triangle has shorter sides 6 cm and 8 cm. How long is the hypotenuse?
+ 10 cm
- 14 cm
- 100 cm
- 48 cm
= √(6² + 8²) = √100.
? Which ratio is $\tan\theta$?
+ $\dfrac{\text{opposite}}{\text{adjacent}}$
- $\dfrac{\text{opposite}}{\text{hypotenuse}}$
- $\dfrac{\text{adjacent}}{\text{hypotenuse}}$
- $\dfrac{\text{hypotenuse}}{\text{opposite}}$
= SOH CAH TOA: tan = opposite ÷ adjacent.
? What is the exact value of $\sin 30^\circ$?
+ $\dfrac{1}{2}$
- $\dfrac{\sqrt{3}}{2}$
- $\dfrac{\sqrt{2}}{2}$
- $1$
= A standard exact value.
? The hypotenuse is 13 cm and one side is 5 cm. What is the third side?
+ 12 cm
- 8 cm
- 18 cm
- 13.9 cm
= √(13² − 5²) = √144.
? Find $x$ if $\cos x = \dfrac{4}{8}$.
+ $60^\circ$
- $30^\circ$
- $45^\circ$
- $0.5^\circ$
= cos⁻¹(0.5) = 60°.
# 3
A ladder 5 m long leans against a wall. Its foot is 1.4 m from the wall. How far up the wall does it reach?
* M1 for $5^2 - 1.4^2$
* M1 for $\sqrt{23.04}$
* A1 $4.8$ m
# 3
In triangle ABC, angle B $= 90^\circ$, AB $= 7$ cm and BC $= 11$ cm. Calculate angle BAC to 1 decimal place.
* M1 for $\tan A = \dfrac{11}{7}$
* M1 for $\tan^{-1}\left(\dfrac{11}{7}\right)$
* A1 $57.5^\circ$
# 2
Find the distance between the points $(1, 2)$ and $(7, 10)$.
* M1 for $\sqrt{6^2 + 8^2}$
* A1 $10$
@ m-trig-advanced
? Which rule should you use when you know two sides and the included angle and want the third side?
+ The cosine rule
- The sine rule
- Pythagoras' theorem
- SOH CAH TOA
= a² = b² + c² − 2bc cos A uses two sides and the angle between them.
? What is the formula for the area of a triangle using an angle?
+ $\dfrac{1}{2}ab\sin C$
- $\dfrac{1}{2}ab\cos C$
- $ab\sin C$
- $\dfrac{1}{2}bh\tan C$
= Area = ½ab sin C, where C is the angle between sides a and b.
? The sine rule is…
+ $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$
- $a^2 = b^2 + c^2$
- $\dfrac{\sin A}{b} = \dfrac{\sin B}{a}$
- $a \sin A = b \sin B$
= Each side is divided by the sine of its opposite angle.
? Find the area of a triangle with sides 8 cm and 5 cm and included angle $30^\circ$.
+ 10 cm²
- 20 cm²
- 40 cm²
- 17.3 cm²
= ½ × 8 × 5 × sin 30° = 20 × 0.5.
? Why can the sine rule give two possible angles?
+ Because $\sin x = \sin(180^\circ - x)$
- Because sine is negative for obtuse angles
- Because the triangle is right-angled
- Because the cosine rule is always used first
= An acute and an obtuse angle can have the same sine (the ambiguous case).
# 3
In triangle PQR, PQ $= 9$ cm, PR $= 12$ cm and angle QPR $= 50^\circ$. Calculate QR to 3 significant figures.
* M1 for $QR^2 = 9^2 + 12^2 - 2 \times 9 \times 12 \times \cos 50^\circ$
* M1 for $QR^2 = 86.15\ldots$
* A1 $9.28$ cm
# 3
In triangle ABC, angle A $= 42^\circ$, angle B $= 71^\circ$ and BC $= 15$ cm. Calculate AC to 3 significant figures.
* M1 for $\dfrac{AC}{\sin 71^\circ} = \dfrac{15}{\sin 42^\circ}$
* M1 for $AC = \dfrac{15 \sin 71^\circ}{\sin 42^\circ}$
* A1 $21.2$ cm
# 4
A cuboid is 8 cm long, 6 cm wide and 5 cm high. Calculate the angle between the longest diagonal and the base, to 1 decimal place.
* M1 for base diagonal $= \sqrt{8^2 + 6^2} = 10$
* M1 for identifying the right-angled triangle with sides 10 and 5
* M1 for $\tan\theta = \dfrac{5}{10}$
* A1 $26.6^\circ$
@ m-trig-graphs
? What is the period of $y = \sin x$?
+ $360^\circ$
- $180^\circ$
- $90^\circ$
- $720^\circ$
= The sine graph repeats every 360°.
? What is the maximum value of $y = \cos x$?
+ $1$
- $360$
- $0$
- $\infty$
= Cosine oscillates between −1 and 1.
? Which graph has asymptotes at $x = 90^\circ$ and $x = 270^\circ$?
+ $y = \tan x$
- $y = \sin x$
- $y = \cos x$
- $y = x^2$
= tan x is undefined where cos x = 0.
? $\sin 30^\circ = 0.5$. Which other angle between $0^\circ$ and $360^\circ$ has $\sin x = 0.5$?
+ $150^\circ$
- $210^\circ$
- $330^\circ$
- $60^\circ$
= By symmetry of the sine graph, sin(180° − 30°) = sin 30°.
? Where does $y = \cos x$ cross the x-axis between $0^\circ$ and $360^\circ$?
+ $90^\circ$ and $270^\circ$
- $0^\circ$ and $180^\circ$
- $180^\circ$ and $360^\circ$
- $45^\circ$ and $225^\circ$
= cos 90° = cos 270° = 0.
# 3
Solve $\cos x = -0.5$ for $0^\circ \le x \le 360^\circ$.
* M1 for $x = 120^\circ$
* M1 for using symmetry, $360 - 120$
* A1 $x = 120^\circ$ and $x = 240^\circ$
# 2
Sketch $y = \sin x$ for $0^\circ \le x \le 360^\circ$, marking the coordinates of the maximum and minimum points.
* B1 correct shape through $(0, 0)$, $(180, 0)$, $(360, 0)$
* B1 maximum $(90, 1)$ and minimum $(270, -1)$
# 3
Solve $2\sin x + 1 = 0$ for $0^\circ \le x \le 360^\circ$.
* M1 for $\sin x = -\dfrac{1}{2}$
* A1 $x = 210^\circ$
* A1 $x = 330^\circ$
@ m-circle-theorems
? The angle at the centre is $140^\circ$. What is the angle at the circumference subtended by the same arc?
+ $70^\circ$
- $140^\circ$
- $280^\circ$
- $40^\circ$
= The angle at the centre is twice the angle at the circumference.
? What is the angle in a semicircle?
+ $90^\circ$
- $180^\circ$
- $60^\circ$
- $45^\circ$
= The angle subtended by a diameter at the circumference is a right angle.
? Opposite angles of a cyclic quadrilateral…
+ add up to $180^\circ$
- are equal
- add up to $360^\circ$
- add up to $90^\circ$
= A cyclic quadrilateral has all four vertices on the circle.
? A tangent meets a radius at the point of contact. What is the angle between them?
+ $90^\circ$
- $45^\circ$
- $180^\circ$
- It depends on the radius
= A tangent is perpendicular to the radius at the point of contact.
? Two tangents are drawn to a circle from a point outside it. What can you say about their lengths?
+ They are equal
- One is twice the other
- They add up to the diameter
- They are always equal to the radius
= Tangents from an external point are equal in length.
# 3
A, B and C lie on a circle with centre O. Angle AOC $= 128^\circ$. B is on the major arc. Find angle ABC, giving a reason.
* M1 for $128 \div 2$
* A1 $64^\circ$
* B1 the angle at the centre is twice the angle at the circumference
# 3
ABCD is a cyclic quadrilateral. Angle DAB $= 3x$ and angle BCD $= x + 40^\circ$. Find $x$, giving a reason.
* M1 for $3x + x + 40 = 180$
* A1 $x = 35^\circ$
* B1 opposite angles of a cyclic quadrilateral add up to $180^\circ$
# 3
PA and PB are tangents to a circle with centre O. Angle APB $= 50^\circ$. Find angle AOB, giving reasons.
* B1 angles OAP and OBP are $90^\circ$ (tangent perpendicular to radius)
* M1 for $360 - 90 - 90 - 50$ (angles in a quadrilateral)
* A1 $130^\circ$
@ m-vectors
? $\mathbf{a} = \begin{pmatrix} 3 \\ -1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 2 \\ 5 \end{pmatrix}$. What is $\mathbf{a} + \mathbf{b}$?
+ $\begin{pmatrix} 5 \\ 4 \end{pmatrix}$
- $\begin{pmatrix} 1 \\ -6 \end{pmatrix}$
- $\begin{pmatrix} 6 \\ -5 \end{pmatrix}$
- $\begin{pmatrix} 5 \\ 6 \end{pmatrix}$
= Add the top components and the bottom components.
? What is $3\begin{pmatrix} 2 \\ -4 \end{pmatrix}$?
+ $\begin{pmatrix} 6 \\ -12 \end{pmatrix}$
- $\begin{pmatrix} 5 \\ -1 \end{pmatrix}$
- $\begin{pmatrix} 6 \\ -4 \end{pmatrix}$
- $\begin{pmatrix} 2 \\ -12 \end{pmatrix}$
= Multiply each component by 3.
? If $\overrightarrow{AB} = \mathbf{p}$, what is $\overrightarrow{BA}$?
+ $-\mathbf{p}$
- $\mathbf{p}$
- $2\mathbf{p}$
- $\dfrac{1}{2}\mathbf{p}$
= Reversing direction changes the sign.
? Two vectors are parallel if…
+ one is a scalar multiple of the other
- they have the same length
- they start at the same point
- their components add to zero
= For example, 2a + 4b = 2(a + 2b) is parallel to a + 2b.
? What is the magnitude of $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$?
+ $10$
- $14$
- $48$
- $2$
= √(6² + 8²) = 10.
# 2
$\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. M is the midpoint of AB. Find $\overrightarrow{OM}$ in terms of $\mathbf{a}$ and $\mathbf{b}$.
* M1 for $\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$
* A1 $\overrightarrow{OM} = \dfrac{1}{2}(\mathbf{a} + \mathbf{b})$
# 4
OABC is a parallelogram with $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OC} = \mathbf{c}$. P lies on AB such that AP : PB $= 1 : 2$. Q is the point such that $\overrightarrow{OQ} = 3\mathbf{a} + \mathbf{c}$. Prove that O, P and Q are collinear.
* M1 for $\overrightarrow{AB} = \mathbf{c}$ and $\overrightarrow{AP} = \dfrac{1}{3}\mathbf{c}$
* M1 for $\overrightarrow{OP} = \mathbf{a} + \dfrac{1}{3}\mathbf{c}$
* M1 for $\overrightarrow{OQ} = 3\left(\mathbf{a} + \dfrac{1}{3}\mathbf{c}\right) = 3\overrightarrow{OP}$
* A1 parallel vectors with a common point O, so O, P and Q are collinear
# 2
$\mathbf{p} = \begin{pmatrix} 4 \\ 1 \end{pmatrix}$ and $\mathbf{q} = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$. Work out $2\mathbf{p} - 3\mathbf{q}$ as a column vector.
* M1 for $\begin{pmatrix} 8 \\ 2 \end{pmatrix} - \begin{pmatrix} -6 \\ 9 \end{pmatrix}$
* A1 $\begin{pmatrix} 14 \\ -7 \end{pmatrix}$
@ m-probability
? A fair dice is rolled. What is the probability of a number greater than 4?
+ $\dfrac{1}{3}$
- $\dfrac{1}{2}$
- $\dfrac{2}{3}$
- $\dfrac{1}{6}$
= 5 and 6 are two outcomes out of six.
? The probability it rains tomorrow is 0.35. What is the probability it does not rain?
+ $0.65$
- $0.35$
- $0.75$
- $1.35$
= Probabilities of complementary events add to 1.
? A bag has 4 red and 6 blue counters. What is P(red)?
+ $\dfrac{2}{5}$
- $\dfrac{4}{6}$
- $\dfrac{3}{5}$
- $\dfrac{1}{4}$
= 4 red out of 10 counters.
? A coin is flipped 200 times and lands heads 116 times. What is the relative frequency of heads?
+ $0.58$
- $0.5$
- $0.42$
- $1.16$
= 116 ÷ 200.
? A spinner has P(win) = 0.15. How many wins would you expect in 60 spins?
+ 9
- 15
- 6
- 4
= Expected frequency = 0.15 × 60.
# 3
A spinner has four colours. The table shows some probabilities.

| Colour | Red | Blue | Green | Yellow |
| Probability | 0.3 | 0.25 | $x$ | $2x$ |

Find the probability of yellow.
* M1 for $0.3 + 0.25 + 3x = 1$
* M1 for $x = 0.15$
* A1 $0.3$
# 2
Two fair dice are rolled and the scores are added. Find the probability of a total of 7.
* M1 for a sample space with 36 outcomes, or 6 favourable outcomes
* A1 $\dfrac{6}{36} = \dfrac{1}{6}$
# 2
A bag contains only red, green and white sweets in the ratio $2 : 3 : 5$. A sweet is taken at random. What is the probability it is not white?
* M1 for $\dfrac{5}{10}$ white or $\dfrac{2 + 3}{10}$
* A1 $\dfrac{1}{2}$
@ m-combined-probability
? A coin is flipped twice. What is the probability of two heads?
+ $\dfrac{1}{4}$
- $\dfrac{1}{2}$
- $\dfrac{1}{3}$
- $1$
= Independent events: ½ × ½.
? On a tree diagram, how do you find the probability of following one branch then another?
+ Multiply along the branches
- Add along the branches
- Subtract the smaller from the larger
- Divide the first by the second
= The AND rule for independent (or conditional) events is multiplication.
? A bag has 3 red and 2 blue balls. Two are taken without replacement. What is P(both red)?
+ $\dfrac{3}{10}$
- $\dfrac{9}{25}$
- $\dfrac{6}{25}$
- $\dfrac{1}{2}$
= 3/5 × 2/4 = 6/20.
? Events A and B are mutually exclusive with P(A) = 0.2 and P(B) = 0.5. What is P(A or B)?
+ $0.7$
- $0.1$
- $0.3$
- $0.6$
= For mutually exclusive events, add the probabilities.
? In a class, 12 of 20 students have a dog and 5 of those 12 also have a cat. What is P(cat | dog)?
+ $\dfrac{5}{12}$
- $\dfrac{5}{20}$
- $\dfrac{12}{20}$
- $\dfrac{7}{12}$
= Conditional probability restricts to the 12 dog owners.
# 4
A bag contains 5 red and 3 green counters. Two counters are taken at random without replacement. Find the probability that they are different colours.
* M1 for $\dfrac{5}{8} \times \dfrac{3}{7}$ or $\dfrac{3}{8} \times \dfrac{5}{7}$
* M1 for adding both products
* A1 for $\dfrac{15}{56} + \dfrac{15}{56}$
* A1 $\dfrac{30}{56} = \dfrac{15}{28}$
# 3
The probability that Mia is late on any day is 0.1, independently. Find the probability that she is late on at least one of two days.
* M1 for P(not late on both) $= 0.9 \times 0.9 = 0.81$
* M1 for $1 - 0.81$
* A1 $0.19$
# 3
Of 50 people, 30 like tea, 25 like coffee and 10 like both. One person is chosen at random. Given that they like coffee, find the probability that they also like tea.
* M1 for a Venn diagram with 20, 10, 15 and 5
* M1 for restricting to the 25 coffee drinkers
* A1 $\dfrac{10}{25} = \dfrac{2}{5}$
@ m-averages
? What is the median of $3, 8, 5, 12, 7$?
+ $7$
- $5$
- $8$
- $7.5$
= In order: 3, 5, 7, 8, 12; the middle value is 7.
? What is the range of $14, 9, 21, 6, 17$?
+ $15$
- $11$
- $21$
- $6$
= 21 − 6 = 15.
? The mean of four numbers is 9. Three of them are 6, 8 and 12. What is the fourth?
+ $10$
- $9$
- $36$
- $26$
= The total must be 36, and 36 − 26 = 10.
? Which average is most affected by an extreme value?
+ The mean
- The median
- The mode
- They are all affected equally
= Every value contributes to the mean, so an outlier pulls it.
? In a grouped frequency table, how do you estimate the mean?
+ Multiply each midpoint by its frequency, add, then divide by the total frequency
- Add the class widths and divide by the number of classes
- Use the modal class only
- Divide the total frequency by the number of classes
= Midpoints stand in for the unknown individual values.
# 3
The table shows the number of goals scored in 20 matches.

| Goals | 0 | 1 | 2 | 3 | 4 |
| Frequency | 3 | 6 | 5 | 4 | 2 |

Work out the mean number of goals.
* M1 for $0 \times 3 + 1 \times 6 + 2 \times 5 + 3 \times 4 + 4 \times 2$
* M1 for $36 \div 20$
* A1 $1.8$
# 3
The heights of 40 plants are grouped in the table. Estimate the mean height.

| Height $h$ (cm) | $0 < h \le 10$ | $10 < h \le 20$ | $20 < h \le 30$ | $30 < h \le 40$ |
| Frequency | 6 | 14 | 12 | 8 |
* M1 for midpoints 5, 15, 25, 35
* M1 for $30 + 210 + 300 + 280 = 820$ divided by 40
* A1 $20.5$ cm
# 2
Explain why your answer to an estimated mean from grouped data is only an estimate.
* B1 the exact values within each group are not known
* B1 the midpoint is used to represent every value in the group
@ m-charts
? On a scatter graph, as one variable increases the other decreases. What is this?
+ Negative correlation
- Positive correlation
- No correlation
- Causation
= The points slope downwards from left to right.
? Why should you not use a line of best fit far outside the data range?
+ Extrapolation may be unreliable because the trend might not continue
- The line becomes curved
- The correlation becomes negative
- It is always accurate
= Predictions inside the data range (interpolation) are more reliable.
? In a pie chart of 60 people, 15 chose blue. What angle represents blue?
+ $90^\circ$
- $15^\circ$
- $60^\circ$
- $45^\circ$
= 15 ÷ 60 × 360 = 90°.
? A strong correlation between ice-cream sales and sunburn shows that…
+ they are related, but one does not necessarily cause the other
- ice cream causes sunburn
- sunburn causes ice-cream sales
- there is no link
= Both are likely caused by hot, sunny weather.
? What does a time series graph show?
+ How a variable changes over time
- The relationship between two independent variables
- The frequency of each category
- Cumulative totals only
= Time is plotted on the horizontal axis.
# 2
A scatter graph shows the age and value of 10 cars. Describe the relationship you would expect and explain it in context.
* B1 negative correlation
* B1 older cars tend to be worth less
# 3
In a pie chart showing 90 students' favourite sports, football has an angle of $144^\circ$. (a) How many students chose football? [2] (b) Tennis was chosen by 9 students. What angle represents tennis? [1]
* (a) M1 for $\dfrac{144}{360} \times 90$
* (a) A1 36
* (b) B1 $36^\circ$
# 2
Explain why a line of best fit drawn for heights between 150 cm and 180 cm should not be used to predict the shoe size of a person 120 cm tall.
* B1 120 cm is outside the range of the data (extrapolation)
* B1 the relationship may not continue in the same way
@ m-cumulative-frequency
? On a cumulative frequency graph for 80 values, where do you read the median?
+ At a cumulative frequency of 40
- At a cumulative frequency of 80
- At the highest point of the curve
- At a cumulative frequency of 20
= The median is the middle value: half of 80.
? What is the interquartile range?
+ Upper quartile − lower quartile
- Maximum − minimum
- Median − lower quartile
- Mean − median
= The IQR measures the spread of the middle 50%.
? On a histogram, what does the area of each bar represent?
+ Frequency
- Frequency density
- Class width
- Cumulative frequency
= The height is frequency density, so area = frequency.
? A class $10 < x \le 30$ has frequency 40. What is the frequency density?
+ $2$
- $40$
- $0.5$
- $1200$
= Frequency density = frequency ÷ class width = 40 ÷ 20.
? A box plot shows a median of 24, LQ of 18 and UQ of 31. What is the IQR?
+ $13$
- $7$
- $6$
- $24$
= 31 − 18 = 13.
# 3
The table shows the times taken by 50 runners. Use it to complete the cumulative frequencies.

| Time $t$ (min) | $20 < t \le 25$ | $25 < t \le 30$ | $30 < t \le 35$ | $35 < t \le 40$ |
| Frequency | 7 | 20 | 14 | 9 |

Which class contains the median?
* B1 cumulative frequencies $7, 27, 41, 50$
* M1 for identifying the 25th (or 25.5th) value
* A1 $25 < t \le 30$
# 3
Two classes sat a test. Class A: median 62, IQR 14. Class B: median 55, IQR 25. Compare the results.
* B1 class A had a higher median, so on average did better
* B1 class A had a smaller IQR, so results were more consistent
* B1 comments made in context
# 3
A histogram has a bar for $0 < w \le 5$ with frequency density 4, and a bar for $5 < w \le 15$ with frequency density 2.5. How many values are in these two classes altogether?
* M1 for $4 \times 5 = 20$
* M1 for $2.5 \times 10 = 25$
* A1 $45$
@ m-sampling
? Why might a sample be used instead of a census?
+ It is quicker and cheaper
- It is always more accurate
- It includes everyone
- It removes all bias
= Asking everyone (a census) can be too slow or expensive.
? Which sample is most likely to be biased?
+ Asking people at a gym about how often they exercise
- Choosing names at random from the full register
- Using a random number generator
- Selecting every 10th name from a full list
= Gym users exercise more than the general population.
? A school has 600 students, 240 in Year 7. In a stratified sample of 50, how many should be from Year 7?
+ 20
- 24
- 40
- 12
= 240 ÷ 600 × 50 = 20.
? What is a random sample?
+ Every member of the population has an equal chance of being chosen
- The first people you meet are chosen
- Only volunteers are chosen
- The sample is chosen in order
= Randomness avoids selection bias.
? Which is a fair survey question?
+ How many hours of TV did you watch yesterday? 0–1, 1–2, 2–3, more than 3
- Don't you agree TV is bad for you?
- Do you watch a lot of TV?
- How much TV do you watch? 0–2, 2–4, 3–5
= It is not leading, it is specific and its response boxes do not overlap.
# 2
Rob wants to find out how far students travel to school. He asks 10 of his friends. Give two reasons why his sample may not be representative.
* B1 the sample is too small
* B1 his friends may live in the same area (not random)
# 3
A factory has 120 day workers and 80 night workers. A stratified sample of 30 workers is needed. How many day workers and night workers should be chosen?
* M1 for $\dfrac{120}{200} \times 30$ or $\dfrac{80}{200} \times 30$
* A1 18 day workers
* A1 12 night workers
# 2
Here is a question from a survey: "How much do you spend on lunch? £0–£2, £2–£4, £4–£6". Give two criticisms of the response boxes.
* B1 the boxes overlap (e.g. £2 is in two boxes)
* B1 there is no option for more than £6
`);
