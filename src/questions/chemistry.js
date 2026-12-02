// Practice questions for chemistry (original, written for Folio). Format: see src/core/qparse.js
import { parse } from '../core/qparse.js';
export default parse(String.raw`
@ c-atoms
? What is the relative charge of a neutron?
+ 0
- +1
- −1
- +2
= Neutrons are neutral; protons are +1 and electrons −1.
? An atom of sodium has atomic number 11 and mass number 23. How many neutrons does it have?
+ 12
- 11
- 23
- 34
= Neutrons = mass number − atomic number = 23 − 11.
? What is the electron arrangement of chlorine (atomic number 17)?
+ 2,8,7
- 2,8,8
- 2,7,8
- 8,8,1
= Shells fill 2, then 8, then the remaining 7.
? Why do atoms have no overall charge?
+ They have equal numbers of protons and electrons
- They have equal numbers of protons and neutrons
- Neutrons cancel the charge
- Electrons have no charge
= +1 and −1 charges balance.
? Chlorine has isotopes Cl-35 (75%) and Cl-37 (25%). What is its relative atomic mass?
+ 35.5
- 36.0
- 35.0
- 37.0
= (35 × 75 + 37 × 25) ÷ 100 = 35.5.
# 3
Copy and complete the table for an atom of $^{27}_{13}\text{Al}$.
| Particle | Number |
| protons | ? |
| neutrons | ? |
| electrons | ? |
* protons 13 (1)
* neutrons 14 (1)
* electrons 13 (1)
# 2
Copper has two isotopes: Cu-63 (69%) and Cu-65 (31%). Calculate the relative atomic mass of copper to 1 decimal place.
* $(63 \times 69 + 65 \times 31) \div 100$ (1)
* $63.6$ (1)
# 2
Explain why Mg-24 and Mg-26 have the same chemical properties.
* they have the same number of electrons / same electron arrangement (1)
* chemical properties depend on electrons in the outer shell (1)
@ c-atom-history
? Who discovered the electron?
+ J.J. Thomson
- Rutherford
- Chadwick
- Bohr
= This led to the plum pudding model.
? What did Bohr add to the nuclear model?
+ Electrons orbit the nucleus at specific distances (shells)
- Neutrons in the nucleus
- A positive cloud with electrons in it
- Atoms as solid spheres
= His calculations agreed with experimental observations.
? Which experiment disproved the plum pudding model?
+ Alpha particle scattering
- Flame tests
- Electrolysis of water
- Chromatography
= Some alpha particles were deflected by a small dense nucleus.
? Which particle was discovered last?
+ Neutron
- Electron
- Proton
- Nucleus
= Chadwick, 1932.
? Before electrons were discovered, atoms were thought to be…
+ tiny spheres that could not be divided
- mostly empty space
- made of protons only
- clouds of charge
= Dalton's model.
# 3
Describe how the model of the atom changed from the plum pudding model to the nuclear model.
* plum pudding: ball of positive charge with negative electrons embedded (1)
* alpha scattering showed that mass is concentrated at the centre and that the nucleus is charged (1)
* nuclear model: tiny positive nucleus with electrons around it, mostly empty space (1)
# 2
Explain why scientific models of the atom have changed over time.
* new experimental evidence was found (1)
* that could not be explained by the old model (1)
# 2
State two features of the modern model of the atom that were not in Rutherford's model.
* electrons in shells / energy levels (Bohr) (1)
* neutrons in the nucleus (Chadwick) (1)
@ c-periodic-table
? Elements in the same group have the same number of…
+ electrons in their outer shell
- neutrons
- shells
- protons
= Which is why they have similar chemical properties.
? How did Mendeleev arrange his periodic table?
+ By atomic weight, leaving gaps for undiscovered elements
- By atomic number only
- Alphabetically
- By date of discovery
= He swapped some elements to fit their properties.
? Where are the metals found in the periodic table?
+ On the left and in the centre
- On the right
- Only in Group 0
- Only at the top
= Non-metals are on the right.
? Which element is in Period 3, Group 2?
+ Magnesium
- Calcium
- Beryllium
- Aluminium
= Mg has arrangement 2,8,2.
? Why did the discovery of isotopes explain Mendeleev's swaps?
+ Order by atomic weight is not always the same as order by atomic number
- Isotopes have different numbers of protons
- Isotopes make elements unstable
- It did not explain them
= Elements are ordered by proton number.
# 3
Explain why Mendeleev left gaps in his periodic table and how this supported his ideas.
* he left gaps for elements that had not yet been discovered (1)
* he predicted their properties (1)
* when they were discovered (e.g. germanium) their properties matched his predictions (1)
# 2
An element has electron arrangement 2,8,6. State its group and period.
* Group 6 (1)
* Period 3 (1)
# 2
Give two differences between metals and non-metals.
* metals form positive ions; non-metals form negative ions or share electrons (1)
* metals conduct electricity / are shiny / high melting points (most) (1)
@ c-groups
? How do Group 1 metals react with water?
+ They form a metal hydroxide and hydrogen
- They form a metal oxide and oxygen
- They do not react
- They form a salt and water
= e.g. 2Na + 2H₂O → 2NaOH + H₂.
? Why does reactivity increase down Group 1?
+ The outer electron is further from the nucleus, so it is lost more easily
- Atoms get smaller
- There are more outer electrons
- The nucleus has fewer protons
= Weaker attraction to the nucleus.
? Which halogen is the most reactive?
+ Fluorine
- Chlorine
- Bromine
- Iodine
= Reactivity decreases down Group 7.
? What is seen when chlorine water is added to potassium bromide solution?
+ The solution turns orange-brown as bromine forms
- No change
- A white precipitate
- Bubbles of gas
= Chlorine is more reactive and displaces bromine.
? Why are noble gases unreactive?
+ They have full outer shells
- They have no electrons
- They are metals
- They have one outer electron
= They do not need to gain, lose or share electrons.
# 2
Balance the equation for potassium reacting with water: __K + __H₂O → __KOH + H₂
* correct formulae: K + H₂O → KOH + H₂ (1)
* balanced: 2K + 2H₂O → 2KOH + H₂ (1)
# 3
Explain why chlorine is more reactive than iodine.
* chlorine has fewer shells, so the outer shell is closer to the nucleus (1)
* stronger attraction to the incoming electron (1)
* so chlorine gains an electron more easily (1)
# 3
Describe what you would see when a small piece of sodium is added to water containing universal indicator.
* sodium floats / moves around on the surface (1)
* it fizzes and melts into a ball (1)
* the indicator turns purple / blue because an alkali forms (1)
@ c-transition-metals
? Which is a typical property of transition metals compared with Group 1 metals?
+ Higher melting points
- Lower density
- More reactive with water
- Softer
= They are also harder and denser.
? Transition metal compounds are often…
+ coloured
- white
- explosive
- gases
= e.g. copper(II) sulfate is blue.
? Which transition metal is used as a catalyst in the Haber process?
+ Iron
- Copper
- Nickel
- Manganese
= Nickel is used for hydrogenating oils.
? Transition metals can form ions with…
+ different charges, e.g. Fe²⁺ and Fe³⁺
- only a +1 charge
- only negative charges
- no charge
= This is why names include Roman numerals.
? Which pair are transition metals?
+ Iron and copper
- Sodium and potassium
- Calcium and magnesium
- Aluminium and lead
= They are in the central block.
# 3
Compare the properties of iron with those of sodium.
* iron has a much higher melting point (1)
* iron is harder / stronger / denser (1)
* iron is much less reactive with water and oxygen (1)
# 2
Give two uses of transition metals as catalysts.
* iron in the Haber process (1)
* nickel in hydrogenation / manganese(IV) oxide decomposing hydrogen peroxide (1)
# 2
Explain why iron(II) oxide and iron(III) oxide have different formulae.
* iron forms Fe²⁺ and Fe³⁺ ions (1)
* so FeO and Fe₂O₃ are needed to balance the O²⁻ charges (1)
@ c-ionic-bonding
? Ionic bonding happens between…
+ a metal and a non-metal
- two non-metals
- two metals
- noble gases
= Electrons transfer from the metal to the non-metal.
? What is the formula of magnesium chloride?
+ MgCl₂
- MgCl
- Mg₂Cl
- Mg₂Cl₃
= Mg²⁺ needs two Cl⁻ ions.
? Why does sodium chloride have a high melting point?
+ Strong electrostatic forces between oppositely charged ions need lots of energy to break
- Weak intermolecular forces
- Covalent bonds between molecules
- Delocalised electrons
= Giant ionic lattice.
? When does an ionic compound conduct electricity?
+ When molten or dissolved in water
- When solid
- Never
- Only when cold
= The ions are free to move.
? What is the charge on an oxide ion?
+ 2−
- 2+
- 1−
- 1+
= Oxygen gains two electrons (Group 6).
# 3
Describe how magnesium and oxygen form magnesium oxide, in terms of electrons.
* magnesium loses two electrons (1)
* oxygen gains two electrons (1)
* forming Mg²⁺ and O²⁻ ions, which attract (electrostatic attraction) (1)
# 2
Write the formula of aluminium oxide. Show how you worked it out.
* Al³⁺ and O²⁻ (1)
* Al₂O₃ (1)
# 3
Explain why solid sodium chloride does not conduct electricity, but sodium chloride solution does.
* in the solid, ions are held in fixed positions in the lattice (1)
* in solution, the ions are free to move (1)
* so they can carry charge (1)
@ c-covalent
? A covalent bond is…
+ a shared pair of electrons between two atoms
- a transfer of electrons
- the attraction between ions
- the attraction of delocalised electrons
= Usually between non-metal atoms.
? Why do simple molecular substances have low boiling points?
+ The intermolecular forces are weak
- Covalent bonds are weak
- They contain ions
- They have delocalised electrons
= Covalent bonds are not broken on boiling.
? How many covalent bonds does a carbon atom usually make?
+ 4
- 2
- 1
- 3
= It has 4 outer electrons.
? Why do simple molecules not conduct electricity?
+ They have no overall charge and no free electrons
- They are too large
- Their bonds are too strong
- They contain ions
= There are no charged particles to move.
? How many shared pairs are there in an oxygen molecule, O₂?
+ 2
- 1
- 3
- 4
= O=O is a double bond.
# 2
Draw a dot-and-cross diagram for a molecule of ammonia, NH₃. (Describe it in words.)
* three N–H shared pairs, each with one dot and one cross (1)
* one lone pair on the nitrogen (1)
# 3
Explain why methane is a gas at room temperature.
* methane is made of small molecules (1)
* intermolecular forces between molecules are weak (1)
* so little energy is needed to overcome them, giving a low boiling point (1)
# 2
Explain why larger simple molecules have higher boiling points.
* intermolecular forces increase with the size of the molecule (1)
* so more energy is needed to separate the molecules (1)
@ c-giant-covalent
? Why is diamond very hard?
+ Each carbon is covalently bonded to four others in a giant structure
- It has delocalised electrons
- It has weak intermolecular forces
- It is ionic
= Many strong bonds must be broken.
? Why does graphite conduct electricity?
+ Each carbon has one delocalised electron
- It contains ions
- Its layers are strongly bonded
- It is a metal
= Each carbon forms only three bonds.
? Why is graphite soft and slippery?
+ There are weak forces between the layers, so they slide
- Its covalent bonds are weak
- It has no bonds
- It contains water
= Layers of hexagons can slide over each other.
? What is a fullerene?
+ A molecule of carbon atoms with a hollow shape
- A form of silicon
- A type of ionic compound
- A metal alloy
= e.g. C₆₀ (buckminsterfullerene).
? Silicon dioxide has a very high melting point because…
+ it is a giant covalent structure with many strong bonds
- it has weak intermolecular forces
- it is a metal
- it is made of small molecules
= Lots of energy is needed to break covalent bonds.
# 3
Compare the structures of diamond and graphite and explain why only graphite conducts electricity.
* diamond: each carbon forms 4 bonds; graphite: each carbon forms 3 bonds in layers of hexagons (1)
* graphite has one delocalised electron per carbon (1)
* which can move and carry charge; diamond has no free electrons (1)
# 2
Give two properties of carbon nanotubes and a use for them.
* very high tensile strength / conduct electricity (1)
* use in electronics / reinforcing materials, e.g. tennis rackets (1)
# 2
Describe the structure of graphene.
* a single layer of graphite (1)
* one atom thick, hexagonally arranged carbon atoms (1)
@ c-metallic
? Metallic bonding is the attraction between…
+ positive metal ions and delocalised electrons
- positive and negative ions
- shared pairs of electrons
- neutral atoms
= This is why metals conduct electricity.
? Why are pure metals malleable?
+ Layers of atoms can slide over each other
- They have weak bonds
- They contain ions that repel
- They are covalent
= The layers are regular.
? Why are alloys harder than pure metals?
+ Different-sized atoms distort the layers so they cannot slide easily
- They have stronger covalent bonds
- They contain no electrons
- They are made of one element
= Irregular layers resist sliding.
? Why do metals conduct heat well?
+ Delocalised electrons transfer energy
- Ions move freely
- They have weak bonds
- They are dense
= Electrons move through the structure.
? Which is an alloy?
+ Steel
- Iron
- Copper
- Aluminium
= Steel is iron with carbon and other elements.
# 3
Explain why metals have high melting points.
* giant structure of metal atoms / positive ions (1)
* strong electrostatic attraction between ions and delocalised electrons (1)
* lots of energy is needed to overcome these forces (1)
# 3
Explain why an alloy of gold is used for jewellery rather than pure gold.
* pure gold is soft (1)
* other atoms in the alloy are a different size and distort the layers (1)
* so the layers cannot slide easily and the alloy is harder (1)
# 2
Explain why copper is used for electrical wiring.
* it is a good conductor because it has delocalised electrons (1)
* it is ductile / can be drawn into wires (1)
@ c-states
? What is the state symbol for an aqueous solution?
+ (aq)
- (l)
- (s)
- (g)
= Aqueous means dissolved in water.
? During melting, energy is used to…
+ overcome forces between particles
- break covalent bonds within molecules
- speed up the particles in a gas
- make new bonds
= The temperature stays constant during melting.
? A substance melts at −7 °C and boils at 59 °C. What is its state at 25 °C?
+ Liquid
- Solid
- Gas
- Both solid and gas
= 25 °C is between the melting and boiling points.
? Which limitation applies to the simple particle model?
+ Particles are drawn as solid spheres with no forces between them
- It shows too many particles
- It uses colour
- It shows bonds within atoms
= Real particles are not solid spheres.
? Which change of state is condensation?
+ Gas to liquid
- Liquid to gas
- Solid to liquid
- Solid to gas
= Energy is released as forces form.
# 2
Write a balanced equation with state symbols for magnesium reacting with hydrochloric acid to form magnesium chloride and hydrogen.
* Mg + 2HCl → MgCl₂ + H₂ (1)
* (s), (aq), (aq), (g) (1)
# 3
Explain why the temperature stays constant while water is boiling, even though it is still being heated.
* energy is used to overcome the forces between molecules (1)
* rather than increase the kinetic energy of the particles (1)
* so temperature does not rise until all the water has boiled (1)
# 2
Describe the arrangement and movement of particles in a gas.
* far apart and randomly arranged (1)
* move quickly in all directions (1)
@ c-nanoparticles
? What is the size range of nanoparticles?
+ 1–100 nm
- 100–2500 nm
- 1–10 μm
- 1–10 mm
= 1 nm = 1 × 10⁻⁹ m.
? Why are nanoparticles good catalysts?
+ They have a very high surface area to volume ratio
- They are very heavy
- They are always made of gold
- They have low surface area
= More surface for reactions.
? A cube's side is reduced by a factor of 10. What happens to its surface area to volume ratio?
+ It increases by a factor of 10
- It decreases by a factor of 10
- It increases by a factor of 100
- It stays the same
= SA:V is proportional to 1 ÷ side length.
? Which is a use of silver nanoparticles?
+ Antibacterial coatings and wound dressings
- Fuel in cars
- Fertilisers
- Building bricks
= Silver nanoparticles kill bacteria.
? What is a risk of nanoparticles?
+ Their effects on health and the environment are not fully known
- They are too big to enter the body
- They are always radioactive
- They are visible to the naked eye
= They may be breathed in or pass into cells.
# 3
A cube has sides of 10 nm. Calculate its surface area to volume ratio.
* surface area $= 6 \times 10^2 = 600$ nm² (1)
* volume $= 10^3 = 1000$ nm³ (1)
* ratio $= 0.6$ nm⁻¹ (or $3:5$) (1)
# 2
Explain why nanoparticles may behave differently from the same material in bulk.
* they have a much larger surface area to volume ratio (1)
* so a larger proportion of atoms are at the surface and can react (1)
# 2
Give one benefit and one risk of using nanoparticles in sun creams.
* benefit: better UV protection / no white marks on skin (1)
* risk: may be absorbed into cells / harm the environment when washed off (1)
@ c-conservation-mass
? Why does mass appear to decrease when calcium carbonate is heated in an open tube?
+ Carbon dioxide gas escapes
- Mass is destroyed
- Oxygen is added
- The tube gets lighter
= CaCO₃ → CaO + CO₂.
? Why does mass increase when magnesium is burned in air?
+ Oxygen from the air combines with the magnesium
- Heat adds mass
- Magnesium expands
- Carbon dioxide is produced
= 2Mg + O₂ → 2MgO.
? What is the balanced equation for hydrogen burning in oxygen?
+ 2H₂ + O₂ → 2H₂O
- H₂ + O₂ → H₂O
- H₂ + O₂ → 2H₂O
- 2H + O → H₂O
= Four H and two O on each side.
? What is the relative formula mass of CO₂? (C = 12, O = 16)
+ 44
- 28
- 40
- 56
= 12 + 2 × 16.
? 12 g of magnesium reacts with 8 g of oxygen. What mass of magnesium oxide forms?
+ 20 g
- 4 g
- 12 g
- 96 g
= Mass is conserved: 12 + 8.
# 2
Balance the equation: __Fe + __O₂ → __Fe₂O₃
* 4Fe + 3O₂ → 2Fe₂O₃ (2)
* award 1 mark if only one coefficient is wrong
# 2
Calculate the relative formula mass of calcium hydroxide, Ca(OH)₂. (Ca = 40, O = 16, H = 1)
* $40 + 2 \times (16 + 1)$ (1)
* $74$ (1)
# 3
A student heats 2.40 g of copper carbonate. The mass of solid left is 1.55 g. Explain this change and calculate the mass of gas produced.
* carbon dioxide is given off and escapes (1)
* mass of gas $= 2.40 - 1.55$ (1)
* $0.85$ g (1)
@ c-moles
? How many moles are in 36 g of water? (H₂O, $M_r = 18$)
+ 2
- 0.5
- 18
- 648
= moles = mass ÷ Mr = 36 ÷ 18.
? What is the Avogadro constant?
+ $6.02 \times 10^{23}$ per mole
- $6.02 \times 10^{-23}$ per mole
- $3.00 \times 10^{8}$ per mole
- $1.60 \times 10^{-19}$ per mole
= The number of particles in one mole.
? What is the mass of 0.25 mol of CaCO₃? ($M_r = 100$)
+ 25 g
- 400 g
- 0.0025 g
- 100.25 g
= mass = moles × Mr.
? In 2Mg + O₂ → 2MgO, how many moles of MgO form from 3 mol of Mg?
+ 3
- 1.5
- 6
- 2
= The ratio Mg : MgO is 2 : 2.
? What is the limiting reactant?
+ The reactant that is completely used up and limits the amount of product
- The reactant in excess
- The catalyst
- The product with the smallest mass
= The other reactant is left over.
# 3
Calculate the mass of magnesium oxide formed when 4.8 g of magnesium burns completely. $2\text{Mg} + \text{O}_2 \rightarrow 2\text{MgO}$ (Mg = 24, O = 16)
* moles Mg $= 4.8 \div 24 = 0.20$ (1)
* moles MgO $= 0.20$ (1)
* mass $= 0.20 \times 40 = 8.0$ g (1)
# 4
Calculate the mass of iron produced from 320 g of iron(III) oxide. $\text{Fe}_2\text{O}_3 + 3\text{CO} \rightarrow 2\text{Fe} + 3\text{CO}_2$ (Fe = 56, O = 16)
* $M_r$ of Fe₂O₃ $= 160$ (1)
* moles Fe₂O₃ $= 320 \div 160 = 2.0$ (1)
* moles Fe $= 4.0$ (1)
* mass Fe $= 4.0 \times 56 = 224$ g (1)
# 3
6.4 g of sulfur reacts with oxygen to form 12.8 g of an oxide of sulfur. Find the empirical formula of the oxide. (S = 32, O = 16)
* mass of O $= 6.4$ g (1)
* moles S $= 0.2$, moles O $= 0.4$ (1)
* SO₂ (1)
@ c-concentration
? What is the concentration of 10 g of NaOH dissolved in 250 cm³ of solution?
+ 40 g/dm³
- 2.5 g/dm³
- 0.04 g/dm³
- 2500 g/dm³
= 250 cm³ = 0.25 dm³; 10 ÷ 0.25.
? How many moles of HCl are in 25.0 cm³ of 0.100 mol/dm³ solution?
+ 0.00250
- 2.50
- 0.250
- 0.0400
= 0.0250 dm³ × 0.100.
? Which piece of equipment accurately measures 25.0 cm³ of alkali for a titration?
+ A pipette
- A beaker
- A measuring cylinder
- A conical flask
= A pipette is used with a pipette filler.
? What are concordant titres?
+ Results within 0.10 cm³ of each other
- The first rough titre
- Any results with the same indicator
- Results that differ by 5 cm³
= Only concordant titres are used for the mean.
? How do you convert cm³ to dm³?
+ Divide by 1000
- Multiply by 1000
- Divide by 100
- Multiply by 100
= 1 dm³ = 1000 cm³.
# 4
25.0 cm³ of sodium hydroxide solution is neutralised by 20.0 cm³ of 0.150 mol/dm³ hydrochloric acid. $\text{NaOH} + \text{HCl} \rightarrow \text{NaCl} + \text{H}_2\text{O}$ Calculate the concentration of the sodium hydroxide in mol/dm³.
* moles HCl $= 0.150 \times 0.0200 = 0.00300$ (1)
* moles NaOH $= 0.00300$ (1:1 ratio) (1)
* concentration $= 0.00300 \div 0.0250$ (1)
* $0.120$ mol/dm³ (1)
# 4
Describe how to carry out a titration to find the volume of acid needed to neutralise 25.0 cm³ of alkali.
* use a pipette to transfer 25.0 cm³ of alkali to a conical flask and add a few drops of indicator (1)
* fill a burette with acid and record the starting volume (1)
* add acid, swirling, then dropwise near the end point until the indicator just changes colour (1)
* record the final volume; repeat until concordant results are obtained (1)
# 2
Convert a concentration of 0.200 mol/dm³ of H₂SO₄ into g/dm³. ($M_r = 98$)
* $0.200 \times 98$ (1)
* $19.6$ g/dm³ (1)
@ c-yield
? A reaction should make 20 g of product but makes 15 g. What is the percentage yield?
+ 75%
- 133%
- 25%
- 5%
= 15 ÷ 20 × 100.
? Why is the actual yield usually less than the theoretical yield?
+ Some product is lost when separated, or the reaction may not go to completion
- Mass is destroyed
- Catalysts use up product
- Atoms are lost
= Side reactions also reduce the yield.
? What does a high atom economy mean?
+ Most of the reactant atoms end up in the useful product
- The reaction is fast
- The yield is 100%
- Less energy is needed
= There is less waste product.
? What is the atom economy of a reaction with only one product?
+ 100%
- 50%
- 0%
- It depends on the yield
= All atoms end up in the desired product.
? How is atom economy calculated?
+ Mr of useful product ÷ total Mr of all reactants × 100
- Actual yield ÷ theoretical yield × 100
- Mass of waste ÷ mass of product × 100
- Mass of product ÷ time taken
= Use the coefficients from the balanced equation.
# 3
Calculate the atom economy for making ethanol by fermentation: $\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\text{C}_2\text{H}_5\text{OH} + 2\text{CO}_2$ ($M_r$: glucose 180, ethanol 46)
* useful product mass $= 2 \times 46 = 92$ (1)
* $92 \div 180 \times 100$ (1)
* $51.1\%$ (1)
# 2
Give two reasons why a reaction with a high atom economy is better for industry.
* less waste is produced / better for the environment (1)
* more efficient use of raw materials, so lower costs (1)
# 3
The theoretical yield of a reaction is 8.0 g. The actual yield is 6.2 g. Calculate the percentage yield and give one reason why it is less than 100%.
* $6.2 \div 8.0 \times 100$ (1)
* $77.5\%$ (1)
* product lost in filtering / transferring, or the reaction is reversible / incomplete (1)
@ c-gas-volumes
? What volume does 1 mole of any gas occupy at room temperature and pressure?
+ 24 dm³
- 22.4 cm³
- 1 dm³
- 240 dm³
= Molar gas volume at RTP is 24 dm³.
? What volume is occupied by 0.5 mol of oxygen at RTP?
+ 12 dm³
- 48 dm³
- 24 dm³
- 0.5 dm³
= volume = moles × 24 = 0.5 × 24 = 12 dm³.
? How many moles are in 480 cm³ of CO₂ at RTP?
+ 0.02
- 20
- 0.2
- 2
= 480 cm³ = 0.48 dm³; 0.48 ÷ 24.
? In N₂ + 3H₂ → 2NH₃, what volume of H₂ reacts with 10 dm³ of N₂?
+ 30 dm³
- 10 dm³
- 20 dm³
- 3.3 dm³
= Gas volumes react in the mole ratio.
? What is the mass of 72 dm³ of methane at RTP? (CH₄, $M_r = 16$)
+ 48 g
- 1152 g
- 4.5 g
- 3 g
= 72 ÷ 24 = 3 mol; 3 × 16.
# 3
Calculate the volume of hydrogen at RTP produced when 2.4 g of magnesium reacts with excess acid. $\text{Mg} + 2\text{HCl} \rightarrow \text{MgCl}_2 + \text{H}_2$ (Mg = 24)
* moles Mg $= 2.4 \div 24 = 0.10$ (1)
* moles H₂ $= 0.10$ (1)
* volume $= 0.10 \times 24 = 2.4$ dm³ (1)
# 2
What volume of oxygen is needed to burn 50 cm³ of methane completely? $\text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O}$
* ratio CH₄ : O₂ is 1 : 2 (1)
* $100$ cm³ (1)
# 3
Calculate the volume of carbon dioxide at RTP formed when 25 g of calcium carbonate is heated. $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$ ($M_r$ CaCO₃ $= 100$)
* moles CaCO₃ $= 0.25$ (1)
* moles CO₂ $= 0.25$ (1)
* volume $= 6.0$ dm³ (1)
@ c-reactivity
? Which metal is most reactive?
+ Potassium
- Magnesium
- Iron
- Copper
= K > Na > Ca > Mg > Al > C > Zn > Fe > H > Cu.
? How is iron extracted from its ore?
+ By reduction with carbon in a blast furnace
- By electrolysis
- By heating with copper
- It is found native
= Iron is less reactive than carbon.
? Why is aluminium extracted by electrolysis?
+ It is more reactive than carbon
- It is less reactive than carbon
- It is found as a pure metal
- It has a low melting point
= Carbon cannot reduce aluminium oxide.
? Which displacement reaction will happen?
+ Zinc + copper sulfate
- Copper + zinc sulfate
- Copper + magnesium sulfate
- Iron + magnesium sulfate
= A more reactive metal displaces a less reactive one.
? Gold is found in the Earth as…
+ the uncombined metal
- an oxide
- a sulfide only
- a carbonate
= It is very unreactive.
# 3
Describe how you could use reactions with dilute acid to place three metals in order of reactivity.
* add the same mass / size of each metal to the same volume and concentration of acid (1)
* observe the rate of bubbling / measure temperature rise (1)
* the faster the bubbling (greater temperature rise), the more reactive the metal (1)
# 2
Write a word equation and explain what happens when magnesium is added to copper(II) sulfate solution.
* magnesium + copper sulfate → magnesium sulfate + copper (1)
* magnesium is more reactive, so it displaces copper (1)
# 2
Explain why copper cannot displace zinc from zinc sulfate solution.
* copper is less reactive than zinc (1)
* so it cannot take zinc's place in the compound (1)
@ c-redox
? Oxidation is…
+ loss of electrons
- gain of electrons
- loss of oxygen
- gain of hydrogen
= OIL RIG: Oxidation Is Loss, Reduction Is Gain.
? In Zn + Cu²⁺ → Zn²⁺ + Cu, which species is reduced?
+ Cu²⁺
- Zn
- Zn²⁺
- Cu
= Cu²⁺ gains two electrons.
? Which is a half equation for the oxidation of magnesium?
+ Mg → Mg²⁺ + 2e⁻
- Mg + 2e⁻ → Mg²⁺
- Mg²⁺ + 2e⁻ → Mg
- Mg → Mg⁻ + e⁻
= Electrons are lost, so they appear on the right.
? What is a spectator ion?
+ An ion that does not change during the reaction
- An ion that is oxidised
- An ion that is reduced
- A catalyst
= It is left out of the ionic equation.
? When iron oxide is reduced by carbon, iron oxide…
+ loses oxygen
- gains oxygen
- loses iron
- gains electrons from oxygen
= Reduction can also be loss of oxygen.
# 3
Iron reacts with copper(II) sulfate solution. Write the ionic equation and explain which species is oxidised.
* $\text{Fe} + \text{Cu}^{2+} \rightarrow \text{Fe}^{2+} + \text{Cu}$ (1)
* iron is oxidised (1)
* because it loses electrons (1)
# 2
Write the half equation for chloride ions forming chlorine at an anode.
* $\text{Cl}^-$ on the left and $\text{Cl}_2$ on the right (1)
* balanced: $2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-$ (1)
# 2
Explain why the reaction of magnesium with hydrochloric acid is a redox reaction.
* magnesium loses electrons / is oxidised to Mg²⁺ (1)
* hydrogen ions gain electrons / are reduced to H₂ (1)
@ c-acids-salts
? Which salt forms when copper oxide reacts with sulfuric acid?
+ Copper sulfate
- Copper chloride
- Copper nitrate
- Copper sulfide
= Sulfuric acid makes sulfates.
? Acid + metal carbonate →
+ salt + water + carbon dioxide
- salt + hydrogen
- salt + water
- salt + oxygen
= The CO₂ causes fizzing.
? Which ion makes a solution acidic?
+ H⁺
- OH⁻
- Na⁺
- Cl⁻
= Alkalis contain OH⁻ ions.
? Why is excess metal oxide added when making a salt?
+ To make sure all the acid has reacted
- To speed up crystallisation
- To make the salt pure without filtering
- To lower the yield
= The excess is filtered off afterwards.
? What is the ionic equation for neutralisation?
+ H⁺ + OH⁻ → H₂O
- Na⁺ + Cl⁻ → NaCl
- H₂ + O₂ → H₂O
- H⁺ + Cl⁻ → HCl
= It is the same for all acids and alkalis.
# 4
Describe how to prepare a pure, dry sample of copper sulfate crystals from copper oxide and dilute sulfuric acid.
* warm the acid and add copper oxide until it is in excess (no more dissolves) (1)
* filter to remove the excess copper oxide (1)
* heat the filtrate to evaporate some water, then leave to crystallise (1)
* pat the crystals dry with filter paper (1)
# 2
Write a balanced equation for the reaction between zinc and hydrochloric acid.
* products zinc chloride ZnCl₂ and hydrogen H₂ (1)
* balanced: Zn + 2HCl → ZnCl₂ + H₂ (1)
# 2
Name the salt formed when potassium hydroxide reacts with nitric acid, and give its formula.
* potassium nitrate (1)
* KNO₃ (1)
@ c-ph
? What is the pH of a neutral solution?
+ 7
- 0
- 1
- 14
= Below 7 is acidic; above 7 is alkaline.
? A strong acid is one that…
+ fully ionises in water
- is concentrated
- partially ionises in water
- has a pH above 7
= e.g. hydrochloric acid.
? Which is a weak acid?
+ Ethanoic acid
- Hydrochloric acid
- Nitric acid
- Sulfuric acid
= It only partially ionises.
? If the H⁺ concentration increases by a factor of 10, the pH…
+ decreases by 1
- increases by 1
- decreases by 10
- stays the same
= pH is a log scale.
? Dilute and weak mean…
+ different things: dilute is about amount per volume; weak is about ionisation
- the same thing
- both mean pH 7
- both mean fully ionised
= A concentrated weak acid is possible.
# 2
The pH of an acid changes from 2 to 4. State the factor by which the hydrogen ion concentration has changed.
* decreased (1)
* by a factor of 100 (1)
# 3
Explain the difference between a strong acid and a weak acid, and why a weak acid of the same concentration has a higher pH.
* strong acid fully ionises; weak acid partially ionises (1)
* so a weak acid has a lower concentration of H⁺ ions (1)
* lower H⁺ concentration gives a higher pH (1)
# 2
Describe how to measure the pH of a solution accurately.
* use a pH probe / meter (1)
* calibrate, rinse between samples, read when steady (1)
@ c-electrolysis
? In electrolysis, positive ions move to the…
+ cathode (negative electrode)
- anode (positive electrode)
- both electrodes
- neither electrode
= Opposite charges attract.
? What is produced at the cathode when brine (NaCl solution) is electrolysed?
+ Hydrogen
- Sodium
- Chlorine
- Oxygen
= Sodium is more reactive than hydrogen.
? Why is cryolite used in aluminium extraction?
+ It lowers the melting point of aluminium oxide
- It is a catalyst
- It reacts with aluminium
- It makes the electrodes last longer
= This saves energy.
? Why must the carbon anodes be replaced in aluminium extraction?
+ Oxygen reacts with the carbon to form carbon dioxide
- They melt
- Aluminium dissolves them
- They become too heavy
= The anodes burn away.
? What forms at the anode when copper sulfate solution is electrolysed with inert electrodes?
+ Oxygen
- Copper
- Sulfur
- Hydrogen
= No halide is present, so OH⁻ is discharged.
# 3
Molten lead bromide is electrolysed. State the products at each electrode and write the half equation at the cathode.
* cathode: lead; anode: bromine (1)
* $\text{Pb}^{2+}$ gains electrons to form Pb (1)
* $\text{Pb}^{2+} + 2e^- \rightarrow \text{Pb}$ (1)
# 3
Explain why solid sodium chloride cannot be electrolysed, but molten sodium chloride can.
* in the solid, ions are fixed in a lattice (1)
* when molten, ions are free to move (1)
* so they can move to the electrodes and carry charge (1)
# 2
Predict the products at each electrode when potassium iodide solution is electrolysed.
* cathode: hydrogen (1)
* anode: iodine (1)
@ c-exo-endo
? In an exothermic reaction…
+ energy is transferred to the surroundings and the temperature rises
- energy is taken in and the temperature falls
- no energy is transferred
- the products have more energy than reactants
= e.g. combustion and neutralisation.
? Which is an endothermic process?
+ Thermal decomposition
- Combustion
- Neutralisation
- Respiration
= It takes in energy to break down a compound.
? What is activation energy?
+ The minimum energy particles need to react
- The energy released
- The energy of the products
- The temperature of the reaction
= Shown as the hump on a reaction profile.
? On a reaction profile for an exothermic reaction, the products are…
+ lower than the reactants
- higher than the reactants
- at the same level
- above the activation energy peak
= Energy has been released.
? Which is a use of an exothermic reaction?
+ Hand warmers
- Sports injury cold packs
- Photosynthesis
- Cooking an egg
= Cold packs use endothermic reactions.
# 4
Describe an experiment to measure the temperature change when different masses of a metal powder react with copper sulfate solution.
* measure a fixed volume of copper sulfate into a polystyrene cup (1)
* record the starting temperature with a thermometer (1)
* add the metal, stir, and record the highest temperature reached (1)
* repeat with different masses; keep concentration and volume the same (1)
# 2
Sketch (describe) the reaction profile for an endothermic reaction.
* products higher in energy than reactants (1)
* curve rising to a peak showing activation energy above the reactants (1)
# 2
Explain why a polystyrene cup with a lid is used to measure temperature changes.
* polystyrene is an insulator (1)
* reduces energy transfer to / from the surroundings (1)
@ c-bond-energies
? Breaking bonds is…
+ endothermic
- exothermic
- neither
- always fast
= Energy is needed to break bonds.
? If the energy to break bonds is greater than the energy released making bonds, the reaction is…
+ endothermic
- exothermic
- neutral
- explosive
= Overall energy is taken in.
? Energy change =
+ energy to break bonds − energy released forming bonds
- energy released forming bonds − energy to break bonds
- bonds broken + bonds formed
- bonds formed × 2
= A negative value means exothermic.
? H–H = 436, Cl–Cl = 243, H–Cl = 432 kJ/mol. What is the energy change for H₂ + Cl₂ → 2HCl?
+ −185 kJ/mol
- +185 kJ/mol
- +247 kJ/mol
- −247 kJ/mol
= 679 − 864 = −185.
? Making bonds…
+ releases energy
- takes in energy
- needs a catalyst
- breaks molecules apart
= Bond formation is exothermic.
# 3
Calculate the energy change for $2\text{H}_2 + \text{O}_2 \rightarrow 2\text{H}_2\text{O}$. Bond energies (kJ/mol): H–H 436, O=O 498, O–H 464.
* bonds broken $= 2 \times 436 + 498 = 1370$ (1)
* bonds formed $= 4 \times 464 = 1856$ (1)
* energy change $= 1370 - 1856 = -486$ kJ/mol (1)
# 2
Use your answer to explain whether the reaction of hydrogen with oxygen is exothermic or endothermic.
* more energy released forming bonds than taken in breaking bonds (1)
* so it is exothermic (negative energy change) (1)
# 3
Calculate the energy change when methane burns: $\text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O}$. Bond energies (kJ/mol): C–H 413, O=O 498, C=O 805, O–H 464.
* broken $= 4 \times 413 + 2 \times 498 = 2648$ (1)
* formed $= 2 \times 805 + 4 \times 464 = 3466$ (1)
* $-818$ kJ/mol (1)
@ c-cells
? What determines the voltage of a simple chemical cell?
+ The difference in reactivity of the two metals
- The size of the electrodes
- The colour of the electrolyte
- The length of the wire
= A bigger difference gives a larger voltage.
? Why do non-rechargeable batteries stop working?
+ One of the reactants is used up
- The electrolyte freezes
- The wires break
- The voltage increases
= Rechargeable cells can be reversed by an external current.
? What is the only product of a hydrogen fuel cell?
+ Water
- Carbon dioxide
- Hydrogen
- Oxygen
= 2H₂ + O₂ → 2H₂O.
? Which is a disadvantage of hydrogen fuel cells?
+ Hydrogen is difficult to store and is often made from fossil fuels
- They produce carbon dioxide
- They are less efficient than batteries
- They need recharging for hours
= Hydrogen is a flammable gas.
? Which metal pair would give the highest voltage?
+ Magnesium and copper
- Zinc and iron
- Iron and copper
- Copper and copper
= They are furthest apart in the reactivity series.
# 2
Write the half equations at the anode and cathode in an acidic hydrogen fuel cell.
* anode: $\text{H}_2 \rightarrow 2\text{H}^+ + 2e^-$ (1)
* cathode: $\text{O}_2 + 4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2\text{O}$ (1)
# 3
Evaluate the use of hydrogen fuel cells in cars compared with rechargeable batteries.
* fuel cells: only water produced; refuel quickly; do not need long recharging (1)
* hydrogen is flammable, hard to store, and often made using fossil fuels (1)
* batteries: toxic chemicals in disposal; limited charges; but infrastructure exists (1)
# 2
Explain why a cell with two copper electrodes produces no voltage.
* both electrodes are the same metal (1)
* no difference in reactivity (1)
@ c-rates
? Increasing temperature increases the rate because…
+ particles move faster, colliding more often and with more energy
- activation energy increases
- there are more particles
- the catalyst works harder
= More collisions have at least the activation energy.
? How does a catalyst increase the rate?
+ It provides a pathway with a lower activation energy
- It increases the temperature
- It is used up in the reaction
- It increases concentration
= It is not used up.
? Why does powder react faster than a lump?
+ It has a larger surface area
- It has more mass
- It is hotter
- It has a smaller surface area
= More particles are exposed to collisions.
? A reaction gives off 60 cm³ of gas in 30 s. What is the mean rate?
+ 2 cm³/s
- 0.5 cm³/s
- 90 cm³/s
- 1800 cm³/s
= mean rate = 60 cm³ ÷ 30 s = 2 cm³/s.
? What happens to the rate as a reaction proceeds?
+ It decreases because reactants are used up
- It increases
- It stays constant
- It becomes negative
= Concentration of reactants falls.
# 4
Describe how to investigate the effect of concentration on the rate of reaction between sodium thiosulfate and hydrochloric acid.
* mix sodium thiosulfate and acid in a flask on a paper with a black cross (1)
* time how long until the cross disappears (1)
* repeat with different concentrations of sodium thiosulfate (1)
* keep volumes and temperature the same; rate ∝ 1/time (1)
# 3
Explain, using collision theory, why increasing the concentration of an acid increases the rate of reaction with magnesium.
* more acid particles in the same volume (1)
* so more frequent collisions (1)
* more successful collisions per second (1)
# 2
On a graph of volume of gas against time, how would you find the rate at 20 s?
* draw a tangent to the curve at 20 s (1)
* calculate its gradient (1)
@ c-equilibrium
? What does the symbol ⇌ show?
+ A reversible reaction
- An exothermic reaction
- A fast reaction
- A complete reaction
= Products can react to re-form the reactants.
? At dynamic equilibrium…
+ the forward and reverse reactions happen at the same rate
- both reactions stop
- only the forward reaction happens
- there are no products
= Concentrations stay constant.
? If the forward reaction is exothermic, increasing the temperature…
+ shifts the equilibrium to the left (reactants)
- shifts the equilibrium to the right
- has no effect
- stops the reaction
= The equilibrium shifts in the endothermic direction.
? For N₂ + 3H₂ ⇌ 2NH₃, increasing the pressure shifts the equilibrium…
+ to the right, the side with fewer gas molecules
- to the left
- nowhere
- to the side with more gas molecules
= 4 molecules of gas on the left, 2 on the right.
? Heating blue hydrated copper sulfate gives white anhydrous copper sulfate. Adding water…
+ turns it blue again and releases energy
- has no effect
- turns it white
- takes in energy
= The reverse reaction is exothermic.
# 3
Explain what happens to the yield of SO₃ in $2\text{SO}_2 + \text{O}_2 \rightleftharpoons 2\text{SO}_3$ (forward exothermic) if the temperature is increased.
* equilibrium shifts in the endothermic direction (1)
* which is the reverse reaction / to the left (1)
* so the yield of SO₃ decreases (1)
# 2
State two conditions needed for a reversible reaction to reach equilibrium.
* a closed system (1)
* where nothing can enter or leave / constant conditions (1)
# 2
Explain why a catalyst does not change the position of equilibrium.
* it speeds up the forward and reverse reactions equally (1)
* so equilibrium is reached faster but the yield is the same (1)
@ c-crude-oil
? Crude oil is a mixture of mainly…
+ hydrocarbons
- carbohydrates
- alcohols
- salts
= Compounds of hydrogen and carbon only.
? What is the general formula of the alkanes?
+ CₙH₂ₙ₊₂
- CₙH₂ₙ
- CₙH₂ₙ₋₂
- CₙHₙ
= e.g. propane C₃H₈.
? In fractional distillation, which fractions are collected at the top of the column?
+ Those with the lowest boiling points
- Those with the highest boiling points
- Bitumen
- Solids
= The column is coolest at the top.
? As alkane chain length increases, viscosity…
+ increases
- decreases
- stays the same
- becomes zero
= Longer chains have stronger intermolecular forces.
? What are the products of complete combustion of a hydrocarbon?
+ Carbon dioxide and water
- Carbon monoxide and water
- Carbon and hydrogen
- Water only
= Incomplete combustion can form CO and soot.
# 3
Describe how crude oil is separated by fractional distillation.
* crude oil is heated until it evaporates (1)
* vapour rises up a column that is hot at the bottom and cooler at the top (1)
* fractions condense at different heights according to their boiling points (1)
# 2
Write a balanced equation for the complete combustion of propane, C₃H₈.
* products CO₂ and H₂O (1)
* balanced: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (1)
# 2
Explain why short-chain hydrocarbons make better fuels than long-chain hydrocarbons.
* they are more flammable / ignite more easily (1)
* they have lower viscosity and lower boiling points (1)
@ c-cracking
? What is cracking?
+ Breaking long-chain hydrocarbons into shorter, more useful molecules
- Joining small molecules into polymers
- Burning hydrocarbons
- Separating crude oil
= It matches supply with demand.
? What is the test for an alkene?
+ It turns bromine water from orange to colourless
- It turns limewater milky
- It relights a glowing splint
- It gives a squeaky pop
= Bromine adds across the C=C bond.
? What is the general formula of the alkenes?
+ CₙH₂ₙ
- CₙH₂ₙ₊₂
- CₙH₂ₙ₊₁OH
- CₙH₂ₙ₋₂
= e.g. ethene C₂H₄.
? Which conditions are used for catalytic cracking?
+ A hot catalyst (around 550 °C)
- Room temperature
- Steam only at 50 °C
- Electrolysis
= Steam cracking uses very high temperatures with steam.
? Complete: C₁₀H₂₂ → C₈H₁₈ + ?
+ C₂H₄
- C₂H₆
- CH₄
- C₂H₂
= Carbon and hydrogen atoms must balance.
# 2
Complete the equation for cracking: C₁₂H₂₆ → C₈H₁₈ + 2____
* C₂H₄ (1)
* carbons $12 = 8 + 4$, hydrogens $26 = 18 + 8$ (1)
# 3
Explain why oil companies crack long-chain hydrocarbons.
* there is more demand for short-chain hydrocarbons, e.g. petrol (1)
* than supply from crude oil (1)
* cracking also makes alkenes for polymers (1)
# 2
Explain why alkenes are more reactive than alkanes.
* alkenes have a C=C double bond (1)
* atoms can add across the double bond (addition reactions) (1)
@ c-alcohols-acids
? What is the functional group of the alcohols?
+ –OH
- –COOH
- C=C
- –COO–
= e.g. ethanol C₂H₅OH.
? What forms when ethanol is oxidised?
+ Ethanoic acid
- Ethene
- Ethane
- Ethyl ethanoate
= Carboxylic acids contain –COOH.
? What forms when an alcohol reacts with a carboxylic acid?
+ An ester and water
- An alkene and water
- A salt and hydrogen
- A polymer only
= An acid catalyst is used.
? Which conditions are used to make ethanol by fermentation?
+ Yeast, 30–35 °C, no oxygen
- A catalyst at 300 °C
- Bright light
- High pressure and steam
= Anaerobic conditions prevent ethanoic acid forming.
? How do carboxylic acids react with carbonates?
+ They fizz, producing carbon dioxide
- They produce hydrogen
- They do not react
- They form esters
= Like other acids, but more slowly.
# 2
Name the ester formed from ethanol and ethanoic acid and give one use of esters.
* ethyl ethanoate (1)
* perfumes / flavourings / solvents (1)
# 3
Describe the products and observations when ethanol is added to sodium.
* fizzing / bubbles (1)
* hydrogen is produced (1)
* sodium ethoxide forms (1)
# 2
Explain why carboxylic acids are weak acids.
* they only partially ionise in water (1)
* so the H⁺ concentration is lower than a strong acid of the same concentration (1)
@ c-polymers
? Addition polymers are made from…
+ monomers with a C=C double bond
- alcohols and acids
- amino acids only
- alkanes
= e.g. ethene forms poly(ethene).
? What is the monomer of poly(propene)?
+ Propene
- Propane
- Ethene
- Propanol
= Monomers join as the double bond opens.
? What is released in condensation polymerisation?
+ A small molecule such as water
- Hydrogen gas
- Nothing
- Carbon dioxide only
= Two functional groups join.
? DNA is a polymer made from…
+ nucleotides
- amino acids
- glucose
- ethene
= Four different nucleotide monomers.
? Proteins are polymers of…
+ amino acids
- sugars
- nucleotides
- alkenes
= Joined by condensation.
# 2
Draw (describe) the repeating unit of poly(chloroethene) from chloroethene, CH₂=CHCl.
* single C–C bond in the repeat unit with H, H on one carbon and H, Cl on the other (1)
* brackets with extension bonds and n (1)
# 3
Give three differences between addition and condensation polymerisation.
* addition: monomers contain C=C; condensation: monomers have two functional groups (1)
* addition: only one product; condensation: a small molecule (e.g. water) is also made (1)
* addition: often one type of monomer; condensation: often two different monomers (1)
# 2
Explain why plastic waste is an environmental problem.
* most plastics are not biodegradable (1)
* they last in landfill / harm wildlife in oceans (1)
@ c-purity
? In chemistry, a pure substance is…
+ a single element or compound
- any natural substance
- something with nothing added
- a mixture
= In everyday use, pure can mean nothing added.
? How can you tell a substance is pure?
+ It melts or boils at a sharp, fixed temperature
- It melts over a range of temperatures
- It is colourless
- It dissolves in water
= Impurities lower and widen the melting range.
? What is a formulation?
+ A mixture designed for a particular purpose
- A pure compound
- An element
- A chemical equation
= e.g. paints, medicines, fertilisers.
? In chromatography, Rf =
+ distance moved by spot ÷ distance moved by solvent
- distance moved by solvent ÷ distance moved by spot
- distance moved by spot × solvent
- time ÷ distance
= Rf is always less than 1.
? A spot travels 3.0 cm and the solvent 7.5 cm. What is the Rf?
+ 0.40
- 2.5
- 0.25
- 4.5
= 3.0 ÷ 7.5.
# 4
Describe how to carry out paper chromatography to identify the dyes in an ink.
* draw a pencil line near the bottom of the paper and put a spot of ink on it (1)
* place in solvent with the solvent below the line (1)
* remove when the solvent is near the top and mark the solvent front (1)
* compare spots / Rf values with known dyes (1)
# 2
Explain why the start line in chromatography is drawn in pencil, not ink.
* pencil does not dissolve in the solvent (1)
* ink would run and interfere with the results (1)
# 2
A sample of a dye produces three spots. Explain what this tells you.
* the dye is a mixture / impure (1)
* of at least three substances (1)
@ c-gas-tests
? What is the test for hydrogen?
+ A lighted splint gives a squeaky pop
- A glowing splint relights
- Limewater turns milky
- Damp litmus is bleached
= Hydrogen burns rapidly.
? What is the test for oxygen?
+ A glowing splint relights
- A lighted splint gives a squeaky pop
- Limewater turns milky
- Damp litmus turns red
= Oxygen supports combustion.
? What is the test for carbon dioxide?
+ Bubble through limewater, which turns milky (cloudy)
- It bleaches damp litmus
- A squeaky pop
- A glowing splint relights
= Calcium carbonate precipitate forms.
? What is the test for chlorine?
+ Damp litmus paper is bleached white
- Limewater turns milky
- A squeaky pop
- A glowing splint relights
= Blue litmus may turn red first.
? A gas relights a glowing splint. Which gas is it?
+ Oxygen
- Hydrogen
- Chlorine
- Carbon dioxide
= Oxygen helps the splint burn.
# 3
Describe tests to distinguish between samples of hydrogen, oxygen and carbon dioxide.
* hydrogen: lighted splint gives a squeaky pop (1)
* oxygen: glowing splint relights (1)
* carbon dioxide: turns limewater milky (1)
# 2
Explain why the test for chlorine should be done in a fume cupboard.
* chlorine is toxic (1)
* the fume cupboard removes the gas safely (1)
# 2
A student heats a carbonate and bubbles the gas through limewater. State the observation and name the gas.
* limewater turns milky / cloudy (1)
* carbon dioxide (1)
@ c-ion-tests
? Which metal ion gives a lilac flame?
+ Potassium
- Sodium
- Lithium
- Calcium
= Sodium is yellow; lithium is crimson.
? Adding sodium hydroxide to a solution gives a blue precipitate. Which ion is present?
+ Cu²⁺
- Fe²⁺
- Fe³⁺
- Ca²⁺
= Copper(II) hydroxide is blue.
? What is the test for sulfate ions?
+ Add dilute HCl then barium chloride; a white precipitate forms
- Add silver nitrate; a white precipitate forms
- Add acid; bubbles form
- Flame test
= Barium sulfate is insoluble.
? Silver nitrate with nitric acid gives a cream precipitate. Which ion is present?
+ Bromide
- Chloride
- Iodide
- Sulfate
= Chloride is white; iodide is yellow.
? What is one advantage of instrumental methods such as flame emission spectroscopy?
+ They are accurate, sensitive and rapid
- They are cheap and need no training
- They work without a sample
- They only identify gases
= They can detect very small amounts.
# 3
Describe how to test a solution for iron(II) ions and iron(III) ions.
* add sodium hydroxide solution (1)
* iron(II) gives a green precipitate (1)
* iron(III) gives a brown precipitate (1)
# 3
A white solid gives a yellow flame. Its solution gives a white precipitate with acidified silver nitrate. Identify the solid and explain your reasoning.
* yellow flame shows sodium ions (1)
* white precipitate with silver nitrate shows chloride ions (1)
* sodium chloride (1)
# 2
Explain why dilute hydrochloric acid is added before barium chloride in the test for sulfate ions.
* to remove carbonate ions (1)
* which would also form a white precipitate (1)
@ c-atmosphere
? About what percentage of dry air is nitrogen?
+ 78%
- 21%
- 0.04%
- 50%
= Oxygen is about 21%.
? How did oxygen enter the atmosphere?
+ Algae and plants produced it by photosynthesis
- Volcanoes released it
- It came from the oceans boiling
- It came from space
= Over billions of years.
? Which is a greenhouse gas?
+ Methane
- Nitrogen
- Oxygen
- Argon
= CO₂, CH₄ and water vapour are greenhouse gases.
? How do greenhouse gases warm the Earth?
+ They absorb infrared radiation emitted by the Earth's surface
- They reflect sunlight
- They make the ozone layer thicker
- They produce heat by reacting
= They re-radiate energy in all directions.
? How did carbon dioxide levels in the early atmosphere decrease?
+ It dissolved in oceans and was locked up in sedimentary rocks and fossil fuels
- It was converted into nitrogen
- It escaped into space
- Volcanoes absorbed it
= Plants and algae also used it.
# 3
Describe two human activities that increase greenhouse gases and one effect of climate change.
* burning fossil fuels releases carbon dioxide (1)
* livestock farming / landfill releases methane (1)
* sea level rise / more extreme weather / changes to habitats (1)
# 3
Explain why it is difficult to model the Earth's climate.
* the climate is very complex (1)
* there are many variables (1)
* so models are based on assumptions and can be uncertain (1)
# 2
Give two ways to reduce the carbon footprint of a product.
* use renewable energy / more energy-efficient processes (1)
* carbon capture / carbon offsetting, e.g. planting trees (1)
@ c-pollutants
? Which pollutant is formed by incomplete combustion?
+ Carbon monoxide
- Carbon dioxide
- Water vapour
- Nitrogen
= It forms when oxygen is limited.
? Why is carbon monoxide dangerous?
+ It binds to haemoglobin and reduces oxygen transport
- It causes acid rain
- It forms smog only
- It is radioactive
= It is colourless and odourless.
? What causes acid rain?
+ Sulfur dioxide and oxides of nitrogen
- Carbon monoxide
- Soot
- Methane
= They dissolve in rainwater.
? How are oxides of nitrogen formed in car engines?
+ Nitrogen and oxygen from the air react at high temperatures
- From nitrogen in the fuel only
- From burning sulfur
- From incomplete combustion
= Engines are very hot.
? Soot particulates can cause…
+ global dimming and lung problems
- acid rain only
- ozone formation
- extra photosynthesis
= Particles reflect sunlight.
# 2
Explain how sulfur dioxide is produced when fossil fuels burn.
* some fossil fuels contain sulfur impurities (1)
* the sulfur reacts with oxygen when the fuel burns (1)
# 3
Describe the effects of acid rain.
* damages / kills trees and plants (1)
* acidifies lakes, harming fish (1)
* corrodes limestone buildings and metal structures (1)
# 2
Write an equation for the incomplete combustion of methane to carbon monoxide.
* products CO and H₂O (1)
* balanced: 2CH₄ + 3O₂ → 2CO + 4H₂O (1)
@ c-water
? Potable water is…
+ safe to drink
- pure water
- seawater
- distilled water only
= It still contains dissolved substances.
? What is used to sterilise drinking water in the UK?
+ Chlorine, ozone or ultraviolet light
- Salt
- Sugar
- Iron
= It kills microbes.
? How can seawater be made potable?
+ Distillation or reverse osmosis
- Filtration only
- Adding chlorine
- Freezing
= Desalination needs lots of energy.
? In sewage treatment, what happens in aerobic biological treatment?
+ Bacteria break down organic matter in the presence of oxygen
- Sludge is burned
- Water is distilled
- Chlorine is removed
= Air is bubbled through.
? Why is filtering used in water treatment?
+ To remove solids
- To kill bacteria
- To remove dissolved salts
- To remove chlorine
= Sterilising removes microbes.
# 3
Describe how rainwater is treated to make it potable.
* choose a source of fresh water (1)
* pass through filter beds to remove solids (1)
* sterilise with chlorine / ozone / UV to kill microbes (1)
# 4
Describe how to analyse and purify a sample of salty water by distillation.
* test the pH and evaporate a sample to find the mass of dissolved solids (1)
* heat the water so it boils (1)
* steam passes into a condenser and cools (1)
* collect the distilled water; check that its boiling point is 100 °C (1)
# 2
Explain why desalination is not widely used in the UK.
* it needs a lot of energy (1)
* the UK has enough fresh water, so it is not needed (1)
@ c-sustainability
? What does a life cycle assessment (LCA) assess?
+ The environmental impact of a product throughout its life
- The price of a product
- How long a product lasts
- The colour of a product
= Raw materials, manufacture, use and disposal.
? Which is a benefit of recycling metals?
+ Uses less energy than extracting new metal
- Uses more ore
- Increases landfill
- Increases mining
= It also conserves ore.
? What is rusting?
+ Iron reacting with oxygen and water
- Iron reacting with nitrogen
- Copper reacting with water
- Iron melting
= Both air and water are needed.
? How does galvanising protect iron?
+ A layer of zinc acts as a barrier and corrodes in preference to iron
- It removes oxygen from the iron
- It makes the iron hotter
- It adds water to the iron
= Zinc is more reactive than iron (sacrificial protection).
? What is phytomining?
+ Using plants to absorb metal compounds from soil
- Mining with explosives
- Recycling plastic
- Extracting oil
= Plants are burned and the ash processed.
# 3
Explain why some parts of a life cycle assessment are hard to measure objectively.
* some effects, e.g. pollution, are hard to give a value to (1)
* value judgements are made (1)
* so LCAs can be biased / used selectively, e.g. in advertising (1)
# 3
Describe an experiment to show that both air and water are needed for iron to rust.
* tube 1: nail in water and air; tube 2: boiled water with oil layer (no air) (1)
* tube 3: calcium chloride to dry the air (no water) (1)
* only the nail in tube 1 rusts (1)
# 2
Explain how bioleaching extracts copper.
* bacteria are used to produce leachate solutions containing copper compounds (1)
* copper is then obtained by displacement with scrap iron or by electrolysis (1)
@ c-haber
? What is the Haber process used to make?
+ Ammonia
- Sulfuric acid
- Nitric acid
- Ethanol
= N₂ + 3H₂ ⇌ 2NH₃.
? What are the usual conditions in the Haber process?
+ 450 °C, 200 atm, iron catalyst
- 25 °C, 1 atm, no catalyst
- 1000 °C, 1 atm, nickel catalyst
- 450 °C, 1 atm, platinum catalyst
= A compromise between rate, yield and cost.
? Why isn't a lower temperature used in the Haber process?
+ The rate would be too slow
- The yield would be lower
- The catalyst would melt
- Ammonia would decompose
= Lower temperature gives a higher yield but too slowly.
? Where does the nitrogen come from in the Haber process?
+ The air
- Natural gas
- Water
- Crude oil
= Hydrogen comes from natural gas.
? NPK fertilisers provide…
+ nitrogen, phosphorus and potassium
- neon, phosphorus and krypton
- nickel, platinum and potassium
- nitrogen, potassium only
= Three elements needed for plant growth.
# 4
Explain why 450 °C is a compromise temperature for the Haber process.
* the forward reaction is exothermic (1)
* so a lower temperature gives a higher yield (1)
* but lower temperatures give a slow rate (1)
* 450 °C gives a reasonable yield at an acceptable rate (1)
# 3
Explain why a pressure of 200 atm is used rather than a higher pressure.
* higher pressure shifts equilibrium to the side with fewer gas molecules, increasing yield (1)
* very high pressures are expensive to produce (1)
* and dangerous / need stronger equipment (1)
# 2
Explain what happens to the unreacted nitrogen and hydrogen in the Haber process.
* ammonia is cooled and condensed as a liquid (1)
* unreacted gases are recycled (1)
`);
