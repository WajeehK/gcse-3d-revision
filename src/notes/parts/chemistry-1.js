const r = String.raw;
export default {
'c-atoms': r`
Everything is made of **atoms**. Knowing what is inside an atom, and how its electrons are arranged, explains the whole periodic table and how elements react.

@fig bohr-na | Sodium has 11 electrons arranged 2, 8, 1. Its single outer electron puts it in group 1.

## Inside an atom
:: Proton :: Relative mass 1, relative charge +1. Found in the nucleus.
:: Neutron :: Relative mass 1, charge 0. Found in the nucleus.
:: Electron :: Relative mass very small (about 1/1840), charge −1. Found in shells around the nucleus.
Atoms have **no overall charge** because the number of protons equals the number of electrons. The radius of an atom is about 0.1 nm (1 × 10⁻¹⁰ m); the nucleus is about 1/10 000 of that, but holds almost all the mass.

## Atomic number and mass number
:: Atomic number :: The number of protons. It defines the element.
:: Mass number :: The total number of protons and neutrons.
Number of neutrons = mass number − atomic number. Sodium-23 (atomic number 11) has 11 protons, 11 electrons and 23 − 11 = 12 neutrons.

## Isotopes and relative atomic mass
:: Isotopes :: Atoms of the same element with the same number of protons but different numbers of neutrons.
Isotopes have the same chemical properties because they have the same electron arrangement.
:: Relative atomic mass (Ar) :: The average mass of an element's atoms, taking into account the abundance of each isotope.
$$ A_r = \frac{\sum (\text{mass number} \times \text{abundance})}{100} $$

!ex Chlorine is 75% chlorine-35 and 25% chlorine-37. Calculate its relative atomic mass.
A: $A_r = \dfrac{(35 \times 75) + (37 \times 25)}{100} = \dfrac{2625 + 925}{100} = 35.5$
!end

## Electron arrangement
Electrons fill the lowest available energy level (shell) first. For the first 20 elements: **2 in the first shell, then up to 8 in the second and 8 in the third**. Examples: carbon 2,4; oxygen 2,6; chlorine 2,8,7; calcium 2,8,8,2.
The number of outer electrons gives the **group number**; the number of shells gives the **period**.

!tip Practise writing electron arrangements for elements 1 to 20 until they are automatic. They underpin bonding questions.
!! Calculating neutrons as mass number + atomic number.
!! Saying isotopes have different numbers of protons.
`,

'c-atom-history': r`
Scientists' model of the atom changed as new experiments gave new evidence. Exams test both the models and the evidence that replaced each one.

@fig models | Each model was replaced or refined when an experiment couldn't be explained by the old one.

## The models in order
1. **Dalton (early 1800s):** atoms are tiny solid spheres that cannot be divided.
2. **Thomson (1897):** discovered the **electron**. The **plum pudding model**: a ball of positive charge with negative electrons embedded in it.
3. **Rutherford (1911):** the **alpha particle scattering experiment** (by Geiger and Marsden). Most alpha particles passed straight through gold foil, some were deflected and a very few bounced back. Conclusion: the mass is concentrated in a tiny, positively charged **nucleus**, and most of the atom is empty space. This is the **nuclear model**.
4. **Bohr (1913):** electrons orbit the nucleus at specific distances, in **shells** (energy levels). His calculations agreed with experimental observations.
5. Later experiments showed the positive charge of the nucleus is made of smaller particles, **protons**.
6. **Chadwick (1932):** provided evidence for **neutrons** in the nucleus.

## Why the plum pudding model was rejected
If the positive charge were spread out, alpha particles (which are positive) would all pass through with only small deflections. Large deflections and rebounds can only be explained by a small, dense, positive centre.

!tip In comparison questions, describe where the positive charge and mass are in each model: spread out (plum pudding) versus concentrated in the nucleus (nuclear).
!! Saying Rutherford discovered the electron. Thomson did.
!! Saying the plum pudding model contains a nucleus.
`,

'c-periodic-table': r`
The **periodic table** arranges all the elements in order of atomic number, so that elements with similar properties line up in columns. Its layout lets you predict how an element behaves.

@fig ptable | Groups are columns, periods are rows. Metals are to the left of the stepped line.

## How the table is arranged
- Elements are arranged in order of **atomic (proton) number**.
- **Groups** (columns) contain elements with the **same number of outer electrons**, so they have similar chemical properties.
- **Periods** (rows) show the number of **electron shells**.

## How it developed
- Early tables ordered elements by **atomic weight**, and some elements ended up in the wrong groups.
- **Mendeleev (1869)** also ordered by atomic weight, but **swapped some elements** to put them with others of similar properties and **left gaps** for elements not yet discovered. He predicted their properties.
- When those elements (e.g. gallium, germanium) were found and matched his predictions, his table was accepted.
- The discovery of protons and isotopes explained why ordering by atomic weight was not always right: the correct order is atomic number.

## Metals and non-metals
- **Metals** (about three-quarters of elements, on the left and in the middle) form **positive ions** by losing electrons. They are shiny, conduct electricity and are malleable.
- **Non-metals** (on the right) do not usually form positive ions. They are dull, brittle and poor conductors (graphite is an exception).

!tip "Why did Mendeleev leave gaps?" → so that elements with similar properties stayed in the same group, and because he predicted undiscovered elements would fill them.
!! Saying the modern table is ordered by atomic mass.
`,

'c-groups': r`
Elements in the same group react in similar ways because they have the same number of outer electrons. The trends down each group come from how far those electrons are from the nucleus.

@fig groups | Group 1 gets more reactive down the group; group 7 gets less reactive.

## Group 1: the alkali metals
Lithium, sodium and potassium are soft, low-density metals with **one outer electron**. They react with water to form a metal **hydroxide** and **hydrogen**:
$$ 2\text{Na(s)} + 2\text{H}_2\text{O(l)} \rightarrow 2\text{NaOH(aq)} + \text{H}_2\text{(g)} $$
Lithium fizzes steadily; sodium melts into a ball and whizzes around; potassium gives a lilac flame. The solution is alkaline.
**Reactivity increases down the group** because the outer electron is **further from the nucleus** and more shielded by inner shells, so it is **lost more easily**.

## Group 7: the halogens
Fluorine, chlorine, bromine and iodine have **seven outer electrons** and exist as diatomic molecules (F₂, Cl₂, Br₂, I₂).
- Down the group: **melting and boiling points increase** and **reactivity decreases** (it is harder to gain an electron when the outer shell is further from the nucleus).
- A more reactive halogen **displaces** a less reactive one from a solution of its salt: chlorine + potassium bromide → potassium chloride + bromine (the solution turns orange).

## Group 0: the noble gases
Helium, neon, argon and so on have **full outer shells** (helium has 2), so they are **unreactive** and exist as single atoms. Their boiling points **increase** down the group.

!tip Trend explanations need the same three ideas: number of shells increases → outer electrons further from the nucleus → weaker attraction (more shielding).
!! Saying group 7 reactivity increases down the group. It decreases.
`,

'c-transition-metals': r`
The **transition metals** sit in the middle block of the periodic table. Compared with group 1 metals, they are harder, denser and far less reactive, and they have special properties.

@fig transition | Transition metal compounds are often coloured.

## Comparing with group 1
- **Higher melting points** (except mercury) and **higher densities**.
- **Stronger and harder**.
- **Much less reactive**: they don't react quickly with water or oxygen.

## Typical properties
- They form **ions with different charges**, e.g. Fe²⁺ and Fe³⁺, Cu⁺ and Cu²⁺.
- They form **coloured compounds**: copper(II) compounds are often blue, iron(II) pale green and iron(III) orange-brown.
- They are useful as **catalysts**: iron in the Haber process, nickel in the hydrogenation of vegetable oils, and manganese(IV) oxide in the decomposition of hydrogen peroxide.

!tip When asked for transition metal properties, give coloured compounds, ions with different charges, and catalysts. Those are the three marks.
!! Describing transition metals as reactive like group 1.
`,

'c-ionic-bonding': r`
**Ionic bonding** happens between a **metal and a non-metal**. Electrons are transferred from the metal to the non-metal, making oppositely charged ions that attract strongly.

@fig dot-ionic | Sodium gives its outer electron to chlorine. Both ions end up with a full outer shell.

## Forming ions
- **Metals lose electrons** to form **positive ions**. Group 1 forms 1+ ions; group 2 forms 2+ ions.
- **Non-metals gain electrons** to form **negative ions**. Group 6 forms 2− ions; group 7 forms 1− ions.
- The ions have the electron arrangement of a noble gas (a full outer shell).
$$ \text{Na} \rightarrow \text{Na}^+ + e^- \qquad \text{Cl} + e^- \rightarrow \text{Cl}^- $$

## Dot-and-cross diagrams
Show the metal's electrons as crosses and the non-metal's as dots (or vice versa). The ions are drawn in **square brackets** with the charge outside, top right. For magnesium oxide, Mg loses **two** electrons to O, giving Mg²⁺ and O²⁻.

## Ionic compounds
Ionic compounds form a **giant ionic lattice**: a regular 3D arrangement of oppositely charged ions held by strong **electrostatic forces of attraction** acting in all directions.
- **High melting and boiling points**: lots of energy is needed to overcome the strong forces.
- **Conduct electricity when molten or dissolved** in water, because the ions are free to move and carry charge. They do **not** conduct when solid: the ions are fixed in place.

## Working out formulae
The charges must balance to zero. Calcium (Ca²⁺) and chloride (Cl⁻) → CaCl₂. Aluminium (Al³⁺) and oxide (O²⁻) → Al₂O₃.

!tip Open the 3D model to watch the electron transfer and see how each ion in the lattice is surrounded by oppositely charged ions.
!! Saying ionic compounds conduct because electrons move. It is the ions that move.
!! Calling the attraction between ions "intermolecular forces". Ionic compounds have no molecules.
`,

'c-covalent': r`
**Covalent bonds** form between **non-metal atoms**, which **share pairs of electrons**. Most covalent substances are small molecules with low melting points.

@fig dot-covalent | Each line or overlapping region is one shared pair of electrons.

## Covalent bonds
:: Covalent bond :: A shared pair of electrons between two atoms. It is strong.
Atoms share electrons so that each gets a full outer shell. Single bonds share one pair (H–H, Cl–Cl, C–H); double bonds share two pairs (O=O, C=O in CO₂); nitrogen has a triple bond (N≡N).

## Drawing molecules
You need to draw dot-and-cross diagrams for H₂, Cl₂, O₂, N₂, HCl, H₂O, NH₃, CH₄ and CO₂. Only the outer shells need to be drawn. Remember lone pairs: water has two on O, ammonia has one on N.

## Simple molecular substances
- **Low melting and boiling points**, so many are gases or liquids at room temperature.
- The covalent bonds inside the molecules are strong, but the **intermolecular forces** between molecules are **weak**. When the substance melts or boils, it is the weak intermolecular forces that are overcome, **not** the covalent bonds.
- Intermolecular forces **increase with the size** of the molecule, so larger molecules have higher boiling points.
- They **do not conduct electricity** because molecules have no overall charge and there are no free electrons.

## Polymers
Polymers are very long chains of atoms joined by covalent bonds. They have stronger intermolecular forces than small molecules, so they are solids at room temperature.

!tip Say "weak intermolecular forces" every time you explain why a simple molecule has a low boiling point.
!! Saying covalent bonds break when water boils.
`,

'c-giant-covalent': r`
Some covalent substances are not small molecules but **giant structures** in which every atom is joined by strong covalent bonds. Carbon forms several of them.

@fig giant-cov | Diamond: each carbon bonds to four others. Graphite: each bonds to three, in layers.

## Giant covalent structures
Diamond, graphite and silicon dioxide (silica) have **very high melting points**, because many strong covalent bonds must be broken to melt them.

## Diamond
- Each carbon atom forms **four** covalent bonds in a rigid 3D lattice.
- **Very hard**, very high melting point, used in cutting tools.
- **Does not conduct electricity**: no free electrons.

## Graphite
- Each carbon atom forms **three** covalent bonds, making **layers of hexagonal rings**.
- There are **no covalent bonds between the layers**, only weak forces, so layers can slide over each other. Graphite is **soft and slippery** (used as a lubricant and in pencils).
- One electron from each carbon is **delocalised**, so graphite **conducts electricity** and heat (used for electrodes).

## Graphene and fullerenes
- **Graphene** is a single layer of graphite. It is very strong, light and conducts electricity, useful in electronics and composites.
- **Fullerenes** are molecules of carbon atoms with hollow shapes, based on rings of 5, 6 or 7 atoms. **Buckminsterfullerene** (C₆₀) is spherical. **Carbon nanotubes** are cylindrical fullerenes with a very high length-to-diameter ratio: strong and conductive, used to reinforce materials and in nanotechnology.

!tip "Explain why graphite conducts" → each carbon bonds to 3 others, so one electron per atom is delocalised and free to move through the structure.
!! Saying graphite is soft because its covalent bonds are weak.
`,

'c-metallic': r`
Metals are held together by **metallic bonding**: positive metal ions in a "sea" of delocalised electrons. This structure explains why metals conduct, bend and melt at high temperatures.

@fig metallic | In an alloy, atoms of a different size distort the layers so they can't slide as easily.

## Metallic bonding
Metal atoms lose their outer electrons, which become **delocalised**: free to move through the whole structure. The result is a giant lattice of **positive ions** held together by strong electrostatic attraction to the **sea of delocalised electrons**.

## Properties of metals
- **High melting and boiling points**: the metallic bonds are strong.
- **Good conductors of electricity and heat**: the delocalised electrons can move and carry charge and energy.
- **Malleable and ductile**: the layers of ions can slide over each other without the bonding being broken.

## Alloys
:: Alloy :: A mixture of a metal with at least one other element (usually another metal).
Pure metals are often too soft for many uses. In an alloy, the different-sized atoms **distort the regular layers**, so it is **harder for them to slide**. This makes alloys **harder and stronger** than pure metals.
Examples: steel (iron + carbon), brass (copper + zinc), bronze (copper + tin), and gold alloyed with copper or silver for jewellery (measured in carats: 24 carat = pure gold).

!tip For "why are alloys harder?", the key words are: different-sized atoms, distort the layers, layers can't slide.
!! Saying metals conduct because their ions move. It is the delocalised electrons.
`,

'c-states': r`
The three states of matter are explained by the particle model. Which state a substance is in depends on the strength of the forces between its particles and the temperature.

@fig state-changes | Melting and boiling need energy to overcome forces between particles; freezing and condensing release it.

## The particle model
- **Solid:** particles touch in a regular pattern and vibrate about fixed positions.
- **Liquid:** particles touch but are randomly arranged and move around each other.
- **Gas:** particles are far apart and move quickly in all directions.
The amount of energy needed to change state depends on the strength of the forces between particles. Stronger forces → higher melting and boiling points.

## Changes of state
- **Melting** happens at the melting point; **freezing** at the same temperature.
- **Boiling** happens at the boiling point; **condensing** at the same temperature.
- To decide the state at a given temperature: below the melting point → solid; between melting and boiling points → liquid; above the boiling point → gas.

## Limitations of the model
The simple model treats particles as **solid, inelastic spheres** with no forces between them. Real particles are not solid spheres, there are forces between them, and they are not all the same.

## State symbols
:: (s) :: solid
:: (l) :: liquid
:: (g) :: gas
:: (aq) :: aqueous: dissolved in water
$$ \text{NaCl(s)} \rightarrow \text{NaCl(aq)} $$

!tip If asked the state at 50 °C of a substance with mp −10 °C and bp 80 °C, the answer is liquid: 50 °C is between the two.
!! Writing (l) for a substance dissolved in water. Use (aq).
`,

'c-nanoparticles': r`
**Nanoparticles** are 1–100 nm across: a few hundred atoms. At this size, materials behave differently from the same material in bulk.

@fig nano | Nanoparticles sit between atoms and fine dust in size. Smaller particles have much bigger surface areas for their volume.

## Sizes
:: Nanoparticles :: 1–100 nm (1 nm = 1 × 10⁻⁹ m).
:: Fine particles (PM₂.₅) :: 100–2500 nm.
:: Coarse particles (PM₁₀) :: 2500–10 000 nm; often called dust.

## Surface area to volume ratio
As the side of a cube decreases by a factor of 10, the **surface area to volume ratio increases by a factor of 10**. A huge surface area means nanoparticles can be **better catalysts** and react differently, so smaller quantities are needed.

!ex Find the surface area to volume ratio of a cube of side 2 nm.
Surface area = $6 \times 2^2 = 24$ nm². Volume = $2^3 = 8$ nm³.
A: Ratio = 24 ÷ 8 = 3 (or 3 : 1). A 20 nm cube would have a ratio of 0.3.
!end

## Uses and risks
- **Uses:** medicine (drug delivery), electronics, sun creams (better UV protection, no white marks), deodorants, catalysts, and antibacterial coatings on fabrics (silver nanoparticles).
- **Risks:** their effects on health are not fully understood. They may be absorbed into the body or cells, and could damage the environment when washed away.

!tip Remember the factor-of-10 rule: shrink the side by 10, the SA:V ratio goes up by 10.
!! Confusing nanometres with micrometres.
`,

'c-conservation-mass': r`
In a chemical reaction, atoms are **rearranged**, never created or destroyed. So the total mass of reactants equals the total mass of products, and equations must balance.

@fig balance | Count every atom on both sides: 4 hydrogen and 2 oxygen before, 4 hydrogen and 2 oxygen after.

## Conservation of mass
:: Law of conservation of mass :: No atoms are lost or made during a chemical reaction, so the mass of the products equals the mass of the reactants.

## Balancing equations
Only change the **big numbers in front** of formulae, never the small subscript numbers.
1. Write the word equation, then the formulae.
2. Count the atoms of each element on each side.
3. Add big numbers to balance one element at a time; leave elements that appear on their own (e.g. O₂) until last.
$$ \text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O} $$

## Apparent changes in mass
- **Mass seems to increase** if a reactant is a **gas** from the air, e.g. when magnesium burns, the oxygen joins the product (magnesium oxide).
- **Mass seems to decrease** if a product is a **gas** that escapes, e.g. heating calcium carbonate releases carbon dioxide.
In a sealed container, the mass stays the same.

## Relative formula mass
:: Relative formula mass (Mr) :: The sum of the relative atomic masses of all the atoms in the formula.
Mr of CO₂ = 12 + (2 × 16) = 44. The total Mr of the reactants (allowing for the balancing numbers) equals the total Mr of the products.

!ex Calculate the Mr of calcium hydroxide, Ca(OH)₂. (Ca = 40, O = 16, H = 1)
A: $40 + 2 \times (16 + 1) = 40 + 34 = 74$
!end

!tip Always tick off each element after you count it on both sides of a balanced equation.
!! Changing a subscript (e.g. writing H₂O₂ to balance oxygen), which changes the substance.
`,

'c-moles': r`
The **mole** lets chemists count particles by weighing them. It turns balanced equations into exact reacting masses.

@fig moles | mass = moles × Mr. To find a reacting mass, convert to moles, use the ratio from the equation, then convert back.

## The mole
:: Mole :: The amount of substance containing 6.02 × 10²³ particles (the Avogadro constant).
The mass of one mole of a substance in grams equals its relative formula mass (Mr). One mole of carbon has a mass of 12 g; one mole of CO₂ has a mass of 44 g.
$$ \text{moles} = \frac{\text{mass (g)}}{M_r} $$

## Reacting masses
1. Write the balanced equation.
2. Convert the mass you know into moles.
3. Use the **ratio** from the balanced equation to find moles of the substance you want.
4. Convert moles back into mass.

!ex What mass of magnesium oxide is made when 6.0 g of magnesium burns? (Mg = 24, O = 16)
$2\text{Mg} + \text{O}_2 \rightarrow 2\text{MgO}$
Moles of Mg = 6.0 ÷ 24 = 0.25 mol. Ratio Mg : MgO = 2 : 2, so 0.25 mol MgO.
A: Mass of MgO = 0.25 × 40 = 10 g.
!end

## Using moles to balance equations
Convert the masses of reactants and products to moles, then divide by the smallest number to get the simplest whole-number ratio. These numbers are the balancing numbers.

## Limiting reactants
:: Limiting reactant :: The reactant that is completely used up; it limits the amount of product. The other is in **excess**.
The amount of product is proportional to the amount of limiting reactant.

!tip Set out mole calculations in a table: substance, mass, Mr, moles. It keeps your working clear and earns method marks.
!! Using the ratio on masses instead of moles.
`,

'c-concentration': r`
**Concentration** tells you how much solute is dissolved in a volume of solution. **Titrations** measure exactly how much of one solution reacts with another.

@fig titration | Acid is added from the burette until the indicator just changes colour.

## Concentration
$$ \text{concentration (g/dm}^3) = \frac{\text{mass (g)}}{\text{volume (dm}^3)} $$
[H] $$ \text{concentration (mol/dm}^3) = \frac{\text{moles}}{\text{volume (dm}^3)} $$
1 dm³ = 1000 cm³. To convert cm³ to dm³, divide by 1000.

!ex 4.0 g of sodium hydroxide is dissolved to make 250 cm³ of solution. Find the concentration in g/dm³.
Volume = 250 ÷ 1000 = 0.25 dm³.
A: Concentration = 4.0 ÷ 0.25 = 16 g/dm³.
!end

## Titration method
1. Use a **pipette** and filler to put exactly 25.0 cm³ of alkali into a conical flask. Add a few drops of indicator (e.g. phenolphthalein or methyl orange).
2. Fill a **burette** with acid and record the starting volume.
3. Add the acid, swirling, then **drop by drop** near the end point, until the indicator **just changes colour**.
4. Record the final volume. The difference is the **titre**.
5. Repeat until you have **concordant** results (within 0.10 cm³ of each other) and calculate a mean.

## Titration calculations
[H] 1. Moles of the known solution = concentration × volume (dm³).
[H] 2. Use the ratio from the equation.
[H] 3. Concentration of the unknown = moles ÷ volume (dm³).

!ex [H] 25.0 cm³ of NaOH is neutralised by 20.0 cm³ of 0.100 mol/dm³ HCl. Find the concentration of the NaOH.
Moles HCl = 0.100 × 0.0200 = 0.00200 mol. NaOH + HCl → NaCl + H₂O: ratio 1 : 1.
A: Concentration NaOH = 0.00200 ÷ 0.0250 = 0.0800 mol/dm³.
!end

!tip Read the burette at the bottom of the meniscus, at eye level, to 2 decimal places (ending in 0 or 5).
!! Forgetting to convert cm³ to dm³.
`,

'c-yield': r`
In real reactions you never get all the product you calculated. **Percentage yield** measures how much you got; **atom economy** measures how much of the reactants could end up as useful product at all.

@fig yield | Yield compares actual and theoretical mass; atom economy compares useful product with all products.

## Percentage yield
$$ \text{percentage yield} = \frac{\text{mass of product actually made}}{\text{maximum theoretical mass}} \times 100 $$
Yields are less than 100% because:
- the reaction may be **reversible** and not go to completion;
- some product is **lost** when it is separated (filtering, transferring);
- some reactants may react in **unexpected side reactions**.

## Atom economy
$$ \text{atom economy} = \frac{M_r \text{ of desired product}}{\text{sum of } M_r \text{ of all reactants}} \times 100 $$
A high atom economy means less waste, so it is better for **sustainability** and usually cheaper. Reactions with only one product have 100% atom economy.

!ex Calculate the atom economy for making hydrogen by: CH₄ + H₂O → CO + 3H₂. (C = 12, H = 1, O = 16)
Total Mr of reactants = 16 + 18 = 34. Mr of useful product = 3 × 2 = 6.
A: Atom economy = 6 ÷ 34 × 100 = 17.6%.
!end

!ex A student expected 12.0 g of product but made 9.0 g. Find the percentage yield.
A: 9.0 ÷ 12.0 × 100 = 75%.
!end

!tip Use the balancing numbers when you add up the Mr of the products for atom economy.
!! Mixing up atom economy (from the equation) and yield (from experiment).
`,

'c-gas-volumes': r`
At the same temperature and pressure, **one mole of any gas** takes up the same volume. This makes gas calculations simple.

@fig gas-vol | 1 mole of hydrogen, oxygen or carbon dioxide each fills 24 dm³ at room temperature and pressure.

## Molar volume
[H] At **room temperature and pressure** (RTP: 20 °C and 1 atmosphere), one mole of any gas occupies **24 dm³** (24 000 cm³).
[H] $$ \text{volume of gas (dm}^3) = \text{moles} \times 24 $$

!ex [H] What volume of carbon dioxide is produced at RTP when 10 g of calcium carbonate decomposes? (CaCO₃ = 100)
CaCO₃ → CaO + CO₂. Moles of CaCO₃ = 10 ÷ 100 = 0.10 mol, so 0.10 mol of CO₂.
A: Volume = 0.10 × 24 = 2.4 dm³.
!end

## Volumes and equations
[H] Because equal volumes of gases contain equal numbers of moles, the ratio of gas **volumes** in a reaction is the same as the **mole ratio**. 2H₂ + O₂ → 2H₂O: 100 cm³ of hydrogen reacts with 50 cm³ of oxygen.

!tip Check whether the question wants dm³ or cm³: 24 dm³ = 24 000 cm³.
!! Using the molar volume for solids or liquids. It only applies to gases.
`,
};
