const r = String.raw;
export default {
'c-reactivity': r`
The **reactivity series** ranks metals by how readily they react. It predicts displacement reactions and decides how each metal is extracted from its ore.

@fig reactivity | Metals above carbon are extracted by electrolysis; metals below carbon by reduction with carbon.

## The reactivity series
Potassium, sodium, lithium, calcium, magnesium, aluminium, (carbon), zinc, iron, tin, lead, (hydrogen), copper, silver, gold. More reactive metals **lose electrons more easily** to form positive ions.
- Metals above hydrogen react with dilute acids to make a **salt + hydrogen**.
- Very reactive metals (K, Na, Li, Ca) react with **water** to make a metal hydroxide + hydrogen.

## Displacement reactions
A **more reactive** metal displaces a **less reactive** metal from a solution of its compound.
$$ \text{Mg} + \text{CuSO}_4 \rightarrow \text{MgSO}_4 + \text{Cu} $$
The blue solution fades and brown copper appears. No reaction happens if the metal is less reactive than the metal in the compound.

## Extracting metals
:: Ore :: A rock containing enough of a metal compound to make extracting it economical.
- **Gold** and other unreactive metals are found as the **uncombined element**.
- Metals **less reactive than carbon** (e.g. iron, zinc, lead) are extracted by **reduction with carbon**, which removes the oxygen: 2Fe₂O₃ + 3C → 4Fe + 3CO₂.
- Metals **more reactive than carbon** (e.g. aluminium) are extracted by **electrolysis** of the molten compound, which needs lots of energy and is expensive.
[H] **Phytomining** (plants absorb metal compounds, then are burned to give ash) and **bioleaching** (bacteria produce solutions of metal compounds) extract copper from low-grade ores.

!tip In displacement questions, check the series first: the metal on its own must be more reactive than the metal in the compound for anything to happen.
!! Saying carbon is a metal. It is a non-metal included for comparison.
`,

'c-redox': r`
**Oxidation** and **reduction** always happen together, which is why these reactions are called **redox**. They can be described in terms of oxygen or, more generally, electrons.

@fig redox | Magnesium loses electrons (oxidised); copper ions gain them (reduced).

## In terms of oxygen
- **Oxidation** is the **gain of oxygen**: 2Mg + O₂ → 2MgO.
- **Reduction** is the **loss of oxygen**: in a blast furnace, iron oxide is reduced to iron.

## In terms of electrons
[H] **OIL RIG**: **O**xidation **I**s **L**oss of electrons; **R**eduction **I**s **G**ain of electrons.
[H] In the displacement reaction Mg + CuSO₄ → MgSO₄ + Cu, the sulfate ion is a **spectator ion**: it doesn't change. The **ionic equation** shows only what changes:
[H] $$ \text{Mg(s)} + \text{Cu}^{2+}\text{(aq)} \rightarrow \text{Mg}^{2+}\text{(aq)} + \text{Cu(s)} $$
[H] **Half equations** show each change separately, with electrons:
[H] $$ \text{Mg} \rightarrow \text{Mg}^{2+} + 2e^- \quad \text{(oxidation)} $$
[H] $$ \text{Cu}^{2+} + 2e^- \rightarrow \text{Cu} \quad \text{(reduction)} $$

!ex [H] Write the ionic equation for zinc reacting with iron(II) sulfate solution.
Zinc is more reactive, so it displaces iron. Sulfate is a spectator ion.
A: $\text{Zn} + \text{Fe}^{2+} \rightarrow \text{Zn}^{2+} + \text{Fe}$. Zinc is oxidised; iron(II) ions are reduced.
!end

!tip Check half equations balance for charge as well as atoms: add electrons to the more positive side.
!! Putting electrons on the wrong side: in oxidation they are products.
`,

'c-acids-salts': r`
Acids react with metals, bases and carbonates to make **salts**. You need the general equations, how to name the salt and how to make a pure sample.

@fig salt-prep | Required practical: making a pure, dry soluble salt from an insoluble base and an acid.

## Acids and bases
- **Acids** produce **H⁺ ions** in water. Common acids: hydrochloric (HCl), sulfuric (H₂SO₄), nitric (HNO₃).
- **Bases** neutralise acids. Metal oxides and hydroxides are bases. **Alkalis** are soluble bases that produce **OH⁻ ions** in water.
$$ \text{H}^+\text{(aq)} + \text{OH}^-\text{(aq)} \rightarrow \text{H}_2\text{O(l)} $$

## General equations
- acid + metal → salt + hydrogen
- acid + metal oxide or hydroxide → salt + water
- acid + metal carbonate → salt + water + carbon dioxide

## Naming salts
The first part comes from the **metal**; the second from the **acid**: hydrochloric acid → **chloride**, sulfuric acid → **sulfate**, nitric acid → **nitrate**. Example: zinc + sulfuric acid → zinc sulfate + hydrogen.

## Making a soluble salt
1. Warm the acid, then add the insoluble metal oxide, hydroxide or carbonate a little at a time, stirring, until **no more dissolves** (it is in excess). This makes sure all the acid has reacted.
2. **Filter** to remove the excess solid.
3. **Heat** the solution gently in an evaporating basin to evaporate some of the water, until crystals start to form.
4. Leave to cool and **crystallise**. Pat the crystals dry with filter paper.

!ex Write a balanced equation for copper oxide reacting with sulfuric acid.
A: $\text{CuO} + \text{H}_2\text{SO}_4 \rightarrow \text{CuSO}_4 + \text{H}_2\text{O}$ (blue copper sulfate solution forms).
!end

!tip Know the reason for each step: excess base → all acid used up; filter → remove excess base; evaporate → concentrate the solution; crystallise → form crystals.
!! Heating the solution to dryness: it gives a powder and can decompose the salt.
`,

'c-ph': r`
The **pH scale** measures how acidic or alkaline a solution is. Strong and weak acids differ in how fully they ionise, not in how concentrated they are.

@fig ph | pH 0–6 acidic, 7 neutral, 8–14 alkaline. Strong acids ionise fully; weak acids only partly.

## The pH scale
- pH < 7: **acidic**; pH = 7: **neutral**; pH > 7: **alkaline**.
- Measure pH with **universal indicator** (colour chart) or a **pH probe** (more accurate, gives a number).
- **Neutralisation** of an acid by an alkali makes a salt and water; the pH moves towards 7.

## Strong and weak acids
[H] :: Strong acid :: Completely ionised in water, e.g. hydrochloric, nitric and sulfuric acids: HCl → H⁺ + Cl⁻.
[H] :: Weak acid :: Only partially ionised in water, e.g. ethanoic, citric and carbonic acids: CH₃COOH ⇌ H⁺ + CH₃COO⁻.
[H] For acids of the same concentration, a **strong acid has a lower pH** than a weak acid, because it releases more H⁺ ions.

## Concentrated versus strong
[H] **Concentration** is the amount of acid in a given volume. **Strength** is how fully it ionises. A dilute strong acid and a concentrated weak acid are both possible.

## pH and H⁺ concentration
[H] As the pH **decreases by one unit**, the H⁺ ion concentration **increases by a factor of 10**. pH 2 has 10 times more H⁺ than pH 3, and 100 times more than pH 4.

!tip "Strong" and "concentrated" are not the same word. Use each one precisely.
!! Saying a weak acid is a dilute acid.
`,

'c-electrolysis': r`
**Electrolysis** uses electricity to break down an ionic compound that is **molten or dissolved**. Predicting the products at each electrode is the core skill.

@fig electrolysis | Positive ions move to the negative cathode; negative ions move to the positive anode.

## How it works
:: Electrolyte :: A molten or dissolved ionic compound; its ions are free to move.
:: Cathode :: The negative electrode. Positive ions (cations) gain electrons here: **reduction**.
:: Anode :: The positive electrode. Negative ions (anions) lose electrons here: **oxidation**.
The electrodes are usually **inert** (graphite or platinum), so they don't react.

## Molten compounds
A molten binary compound splits into its elements: the **metal at the cathode** and the **non-metal at the anode**. Molten lead bromide gives lead and bromine.

## Aqueous solutions
Water also provides H⁺ and OH⁻ ions, so the products depend on reactivity:
- **At the cathode:** **hydrogen** forms if the metal is more reactive than hydrogen; otherwise the **metal** forms (e.g. copper).
- **At the anode:** **oxygen** forms unless the solution contains **halide** ions (Cl⁻, Br⁻, I⁻), in which case the **halogen** forms.
Example: sodium chloride solution gives hydrogen at the cathode, chlorine at the anode, and sodium hydroxide remains in solution.

## Extracting aluminium
Aluminium oxide is dissolved in molten **cryolite** to lower its melting point (saving energy). Aluminium forms at the cathode; oxygen forms at the carbon anodes, which react to make CO₂, so the anodes must be replaced regularly.

## Half equations
[H] Cathode: $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$ and $2\text{H}^+ + 2e^- \rightarrow \text{H}_2$
[H] Anode: $2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-$ and $4\text{OH}^- \rightarrow \text{O}_2 + 2\text{H}_2\text{O} + 4e^-$

!tip Remember **PANIC**: Positive is Anode, Negative Is Cathode.
!! Saying solid ionic compounds can be electrolysed. The ions must be free to move.
`,

'c-exo-endo': r`
Every reaction transfers energy to or from the surroundings. **Exothermic** reactions release it; **endothermic** reactions take it in. Reaction profiles show this on one diagram.

@fig profiles | Exothermic: products are lower in energy than reactants. Endothermic: products are higher. Ea is the activation energy.

## Exothermic reactions
Transfer energy **to** the surroundings, so the temperature of the surroundings **increases**.
Examples: combustion, respiration, most oxidation reactions and neutralisation. Uses: self-heating cans and hand warmers.

## Endothermic reactions
Take in energy **from** the surroundings, so the temperature **decreases**.
Examples: thermal decomposition, citric acid + sodium hydrogencarbonate, and photosynthesis. Uses: sports injury cold packs.

## Reaction profiles
- The y-axis shows energy; the reactants and products are shown as levels.
:: Activation energy (Ea) :: The minimum energy particles need to react when they collide. Shown from the reactants up to the peak of the curve.
- In an exothermic reaction, the overall energy change (ΔH) is **negative**; in an endothermic reaction, it is **positive**.

## Required practical: temperature changes
Mix reactants in a **polystyrene cup** (insulated) with a lid, and measure the temperature change with a thermometer. Vary one factor (e.g. the mass of a metal or the concentration of an acid) and keep everything else the same.

!tip Draw activation energy as an arrow from the reactant level to the top of the hump, not from zero.
!! Saying an endothermic reaction makes the beaker feel hot.
`,

'c-bond-energies': r`
[H] Breaking bonds **takes in** energy; making bonds **releases** energy. The balance between them decides whether a reaction is exothermic or endothermic.

@fig bonds | For H₂ + Cl₂ → 2HCl: 679 kJ in to break bonds, 864 kJ out from making bonds, so ΔH = −185 kJ/mol.

## Breaking and making bonds
- Breaking bonds is **endothermic**: energy must be supplied.
- Making bonds is **exothermic**: energy is released.
$$ \Delta H = \text{energy to break bonds} - \text{energy released making bonds} $$
- If more energy is released making bonds than is used breaking them, ΔH is **negative**: the reaction is **exothermic**.
- If more energy is needed to break bonds, ΔH is **positive**: the reaction is **endothermic**.

!ex Calculate the energy change for H₂ + Cl₂ → 2HCl. Bond energies (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432.
Bonds broken: 436 + 243 = 679 kJ.
Bonds made: 2 × 432 = 864 kJ.
A: ΔH = 679 − 864 = −185 kJ/mol. The value is negative, so the reaction is exothermic.
!end

!ex Hydrogen burns: 2H₂ + O₂ → 2H₂O. Bond energies: H–H 436, O=O 498, O–H 464.
Broken: (2 × 436) + 498 = 1370 kJ. Made: each H₂O has 2 O–H bonds, so 4 × 464 = 1856 kJ.
A: ΔH = 1370 − 1856 = −486 kJ/mol.
!end

!tip Draw out the displayed formulae and count every bond, including those multiplied by the balancing numbers.
!! Subtracting the wrong way round (made − broken), which flips the sign.
`,

'c-cells': r`
**Chemical cells** produce electricity from chemical reactions. **Fuel cells** do the same continuously, using a supply of fuel, often hydrogen.

@fig cell | Left: a simple cell with two different metals. Right: a hydrogen–oxygen fuel cell whose only waste product is water.

## Cells and batteries
- A cell has **two different metals** (electrodes) in an **electrolyte**. The bigger the difference in reactivity, the bigger the voltage.
- A **battery** is two or more cells connected in series, giving a bigger voltage.
- In **non-rechargeable** cells (e.g. alkaline batteries), the reactants are used up and the reaction stops. **Rechargeable** cells can be reversed by applying an external current.

## Hydrogen fuel cells
Hydrogen is oxidised to produce a potential difference. The overall reaction is:
$$ 2\text{H}_2 + \text{O}_2 \rightarrow 2\text{H}_2\text{O} $$
[H] At the negative electrode: $2\text{H}_2 \rightarrow 4\text{H}^+ + 4e^-$. At the positive electrode: $\text{O}_2 + 4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2\text{O}$.

## Fuel cells versus batteries
- **Advantages of fuel cells:** the only product is water; they don't need recharging, just refuelling; fewer parts to wear out.
- **Disadvantages:** hydrogen is a gas, hard to store and transport, and flammable; producing hydrogen often uses fossil fuels or electricity.

!tip For "evaluate" questions on fuel cells, give at least two advantages and two disadvantages, then a judgement.
!! Saying fuel cells produce no pollution at all. Making the hydrogen can.
`,

'c-rates': r`
The **rate of reaction** is how quickly reactants turn into products. **Collision theory** explains why temperature, concentration, surface area and catalysts change it.

@fig rates | A steeper curve means a faster reaction. More particles per volume means more frequent collisions.

## Measuring rate
$$ \text{mean rate} = \frac{\text{quantity of product formed}}{\text{time taken}} $$
Measure the **volume of gas** produced (gas syringe or upturned measuring cylinder), the **loss in mass** as gas escapes, or the **time for a solution to turn cloudy** (a cross under the flask disappears).
On a graph of product against time, the **gradient** is the rate. The curve is steepest at the start and levels off when a reactant is used up. [H] Draw a **tangent** to find the rate at a specific time.

## Collision theory
Particles react only when they **collide** with at least the **activation energy**. Rate increases with the **frequency of successful collisions**.
- **Temperature:** particles move faster, so they collide **more often** and **more collisions have enough energy**.
- **Concentration (or gas pressure):** more particles in the same volume, so **more frequent collisions**.
- **Surface area:** smaller pieces (powder) expose more particles, so **more frequent collisions**.
- **Catalyst:** provides a **different pathway with a lower activation energy**, so more collisions are successful. The catalyst is not used up.

## Required practical
Investigate how concentration affects rate, e.g. sodium thiosulfate + hydrochloric acid (time for the cross to disappear), or magnesium + acid (volume of hydrogen collected). Keep temperature and volumes the same.

!ex 60 cm³ of gas is collected in the first 20 s. Find the mean rate.
A: 60 ÷ 20 = 3 cm³/s.
!end

!tip For temperature, mention both effects: collisions are more frequent AND more of them exceed the activation energy.
!! Saying a catalyst gives particles more energy. It lowers the activation energy.
`,

'c-equilibrium': r`
Some reactions can go **both ways**. In a closed system, a reversible reaction reaches **dynamic equilibrium**, and changing the conditions shifts the balance.

@fig equilibrium | At equilibrium, concentrations stop changing because the forward and backward reactions run at the same rate.

## Reversible reactions
The symbol ⇌ shows a reaction can go forwards or backwards:
$$ \text{ammonium chloride} \rightleftharpoons \text{ammonia} + \text{hydrogen chloride} $$
If the forward reaction is **exothermic**, the reverse is **endothermic**, and the same amount of energy is transferred each way. Example: blue hydrated copper sulfate ⇌ white anhydrous copper sulfate + water.

## Dynamic equilibrium
In a **closed system** (nothing can get in or out), the forward and backward reactions eventually happen at **exactly the same rate**. The concentrations of reactants and products then stay **constant**, though both reactions continue.

## Le Chatelier's principle
[H] If a system at equilibrium is subjected to a change in conditions, the system **responds to counteract the change**.
- [H] **Concentration:** increasing a reactant's concentration shifts the equilibrium to the **right**, making more product.
- [H] **Temperature:** increasing temperature shifts it in the **endothermic** direction; decreasing temperature shifts it in the **exothermic** direction.
- [H] **Pressure (gases):** increasing pressure shifts it towards the side with **fewer molecules** of gas.
A catalyst does not change the position of equilibrium; it just makes it reached faster.

!ex [H] N₂ + 3H₂ ⇌ 2NH₃ (forward exothermic). What happens to the yield of ammonia if the pressure increases?
There are 4 molecules of gas on the left and 2 on the right.
A: Equilibrium shifts right (fewer gas molecules), so the yield of ammonia increases.
!end

!tip Count gas molecules using the balancing numbers before answering any pressure question.
!! Saying the reactions stop at equilibrium.
`,

'c-crude-oil': r`
**Crude oil** is a finite resource made from ancient plankton. It is a mixture of **hydrocarbons**, mostly **alkanes**, separated by **fractional distillation** into useful fuels.

@fig column | Crude oil vapour rises and cools; each fraction condenses at the level that matches its boiling point.

## Hydrocarbons and alkanes
:: Hydrocarbon :: A compound of hydrogen and carbon atoms only.
:: Alkanes :: Saturated hydrocarbons (only single C–C bonds) with the general formula CₙH₂ₙ₊₂: methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.

## Fractional distillation
1. Crude oil is heated until it **evaporates**.
2. The vapour enters the bottom of a **fractionating column**, which is **hot at the bottom and cooler at the top**.
3. Hydrocarbons **condense** when they reach a level below their boiling point and are collected as **fractions** (groups of molecules with similar chain lengths).
4. Long-chain hydrocarbons with high boiling points condense near the bottom; short-chain ones rise to the top as gases.
Fractions, from top to bottom: refinery gases, petrol, kerosene, diesel oil, heavy fuel oil, bitumen.

## How properties depend on chain length
As the chain gets **longer**, hydrocarbons:
- have **higher boiling points**;
- are **more viscous** (thicker, flow less easily);
- are **less flammable** (harder to ignite).

## Combustion
Complete combustion of a hydrocarbon fuel releases energy: hydrocarbon + oxygen → carbon dioxide + water. In limited oxygen, **incomplete combustion** produces carbon monoxide and soot.
$$ \text{C}_3\text{H}_8 + 5\text{O}_2 \rightarrow 3\text{CO}_2 + 4\text{H}_2\text{O} $$

!tip "Explain how fractional distillation works" needs: evaporate, temperature gradient, condense at different heights, different boiling points.
!! Saying the fractions are pure compounds. Each is still a mixture.
`,

'c-cracking': r`
Fractional distillation makes too much long-chain oil and not enough petrol. **Cracking** breaks long hydrocarbons into shorter, more useful ones, plus **alkenes** for making plastics.

@fig cracking | Long alkane vapour passes over a hot catalyst and breaks into a shorter alkane and an alkene.

## Cracking
- **Catalytic cracking:** heat long-chain hydrocarbons to vaporise them, then pass the vapour over a **hot catalyst** (about 550 °C, zeolite or aluminium oxide).
- **Steam cracking:** mix the vapour with **steam** at a very high temperature.
Cracking is a **thermal decomposition** reaction. It produces a shorter alkane and an alkene, and the equation must balance:
$$ \text{C}_{10}\text{H}_{22} \rightarrow \text{C}_8\text{H}_{18} + \text{C}_2\text{H}_4 $$

## Why crack?
There is a much **higher demand** for shorter, more useful fuels such as petrol than the supply from fractional distillation. Cracking also produces alkenes, which are used to make **polymers** and other chemicals.

## Alkenes
:: Alkenes :: Unsaturated hydrocarbons with a carbon–carbon **double bond** (C=C). General formula CₙH₂ₙ: ethene C₂H₄, propene C₃H₆.
Alkenes are more reactive than alkanes. **Test for alkenes:** add **bromine water**. It turns from **orange to colourless** with an alkene; it stays orange with an alkane.

!ex Complete the equation: C₁₂H₂₆ → C₈H₁₈ + ?
Carbon: 12 − 8 = 4. Hydrogen: 26 − 18 = 8.
A: C₄H₈ (butene).
!end

!tip Balance cracking equations by subtracting carbons and hydrogens from the starting alkane.
!! Saying bromine water goes "clear". It goes colourless (it was already clear, but orange).
`,

'c-alcohols-acids': r`
Alcohols, carboxylic acids and esters are **homologous series**, each with its own **functional group** that decides how it reacts.

@fig organic | Alcohols contain –OH; carboxylic acids contain –COOH.

## Alcohols
Functional group **–OH**. Methanol CH₃OH, ethanol C₂H₅OH, propanol C₃H₇OH, butanol C₄H₉OH.
- They **dissolve in water** to form neutral solutions.
- They react with **sodium** to give hydrogen.
- They **burn** in air (used as fuels) to give carbon dioxide and water.
- They are **oxidised** to carboxylic acids (e.g. by microbes, or by acidified potassium dichromate).
**Fermentation:** yeast converts sugar solution into ethanol and carbon dioxide at about 30 °C, without oxygen.
$$ \text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\text{C}_2\text{H}_5\text{OH} + 2\text{CO}_2 $$

## Carboxylic acids
Functional group **–COOH**. Methanoic, ethanoic (CH₃COOH, in vinegar), propanoic and butanoic acid.
- They are **weak acids**: they only partly ionise in water.
- They react with carbonates to give a salt, water and carbon dioxide.

## Esters
Functional group **–COO–**. An alcohol reacts with a carboxylic acid, using an **acid catalyst**, to make an ester and water:
$$ \text{ethanol} + \text{ethanoic acid} \rightleftharpoons \text{ethyl ethanoate} + \text{water} $$
Esters are **volatile** and have **fruity smells**, so they are used in perfumes and flavourings.

!tip Draw displayed formulae carefully: every carbon needs four bonds.
!! Writing the –OH in an alcohol as a hydroxide ion. It is covalently bonded, so alcohols are not alkaline.
`,

'c-polymers': r`
**Polymers** are very long molecules made by joining thousands of small **monomers**. Plastics such as poly(ethene) are made by **addition polymerisation**.

@fig polymer | Many ethene molecules join: the C=C double bond opens to link the monomers into one long chain.

## Addition polymerisation
Monomers containing a **C=C double bond** (alkenes) join together. The double bond opens up, and the monomers link into a chain. Nothing else is produced, so the polymer has the same atoms as the monomers.
- ethene → poly(ethene)
- propene → poly(propene)
- chloroethene → poly(chloroethene), PVC
To draw the **repeating unit**, take the monomer, change C=C to C–C, add bonds sticking out through brackets, and write **n** after the brackets.

## Condensation polymerisation
[S] Monomers with **two different functional groups** (or two monomers each with two of the same group) join, and a small molecule such as **water** is lost each time a link forms. Polyesters are made this way from a diol and a dicarboxylic acid.
[S] **Natural polymers:** DNA (from four nucleotides), proteins (from amino acids) and starch and cellulose (from glucose).

## Properties and problems
Polymers have strong covalent bonds within their chains. Their properties depend on the monomers and conditions. Most plastics are **not biodegradable**, so they persist in landfill and the environment; recycling and burning for energy both have costs.

!tip Make sure the repeating unit has single C–C bonds, extended bonds through the brackets, and n.
!! Leaving the double bond in the polymer.
`,

'c-purity': r`
In chemistry, a **pure** substance contains only one element or compound. **Formulations** are deliberately mixed. **Chromatography** separates mixtures and identifies substances.

@fig chromatography | Rf = distance moved by the spot ÷ distance moved by the solvent front.

## Purity
:: Pure substance :: A single element or compound, not mixed with anything else.
Pure substances melt and boil at **specific, sharp temperatures**. Impurities lower the melting point and make it melt over a **range** of temperatures. This is how purity is tested. (In everyday use, "pure" can just mean natural or unadulterated, e.g. pure orange juice.)

## Formulations
:: Formulation :: A mixture designed as a useful product, in which each component is present in measured quantities.
Examples: fuels, cleaning agents, paints, medicines, alloys, fertilisers and foods.

## Paper chromatography
1. Draw a **start line in pencil** (pencil doesn't dissolve) near the bottom of the paper.
2. Put spots of the samples on the line.
3. Stand the paper in a solvent, with the solvent level **below** the line (so the spots don't dissolve into the solvent).
4. The solvent moves up the paper (**mobile phase**) through the paper (**stationary phase**). Different substances move different distances depending on how they divide between the phases.
5. A **pure** substance gives **one spot** in all solvents. A mixture separates into several spots.
$$ R_f = \frac{\text{distance moved by substance}}{\text{distance moved by solvent}} $$
Compare Rf values with known substances (references) in the same solvent to identify them. Rf is always less than 1.

!ex A spot moves 3.6 cm while the solvent front moves 9.0 cm. Calculate Rf.
A: Rf = 3.6 ÷ 9.0 = 0.40.
!end

!tip Measure both distances from the start line, and to the centre of the spot.
!! Drawing the start line in pen: the ink separates too.
`,

'c-gas-tests': r`
Four gas tests come up again and again. Learn each test and its positive result exactly.

@fig gas-tests | The four standard gas tests and their positive results.

## The tests
:: Hydrogen :: Hold a **lit splint** at the mouth of the tube. Positive result: a **squeaky pop**.
:: Oxygen :: Insert a **glowing splint**. Positive result: the splint **relights**.
:: Carbon dioxide :: Bubble the gas through **limewater** (calcium hydroxide solution). Positive result: it turns **milky** (cloudy).
:: Chlorine :: Hold **damp litmus paper** in the gas. Positive result: it is **bleached** white (blue litmus may turn red first).

## Where you meet them
- Hydrogen: metals reacting with acids, electrolysis at the cathode.
- Oxygen: decomposition of hydrogen peroxide, electrolysis at the anode, photosynthesis.
- Carbon dioxide: acids reacting with carbonates, combustion, respiration.
- Chlorine: electrolysis of sodium chloride solution at the anode.

!tip Use the exact words: "relights" (not "burns brighter"), "squeaky pop", "milky" or "cloudy", "bleached".
!! Using a lit splint for oxygen or a glowing one for hydrogen.
`,

'c-ion-tests': r`
[S] Chemists identify ions in a compound using simple tests: **flame tests** for metal ions, **sodium hydroxide** precipitates, and tests for negative ions. Instruments do the same faster and more sensitively.

@fig ion-tests | Flame test colours and the colours of hydroxide precipitates.

## Flame tests (metal ions)
Dip a clean nichrome wire loop in the sample and hold it in a blue Bunsen flame.
:: Lithium (Li⁺) :: crimson
:: Sodium (Na⁺) :: yellow
:: Potassium (K⁺) :: lilac
:: Calcium (Ca²⁺) :: orange-red
:: Copper (Cu²⁺) :: green
If a sample contains a mixture of ions, some flame colours may be masked.

## Sodium hydroxide test
Add a few drops of NaOH solution to a solution of the compound.
- **Cu²⁺:** blue precipitate. **Fe²⁺:** green precipitate. **Fe³⁺:** brown precipitate.
- **Al³⁺, Ca²⁺, Mg²⁺:** white precipitates. Only aluminium hydroxide **dissolves in excess** NaOH.

## Negative ions
- **Carbonates (CO₃²⁻):** add dilute acid; bubbles of CO₂ turn limewater milky.
- **Halides:** add dilute **nitric acid**, then **silver nitrate**. Chloride → **white** precipitate; bromide → **cream**; iodide → **yellow**.
- **Sulfates (SO₄²⁻):** add dilute **hydrochloric acid**, then **barium chloride**. A **white** precipitate forms.

## Instrumental methods
**Flame emission spectroscopy** puts a sample in a flame and analyses the light given out as a line spectrum. Each metal ion has a unique spectrum, and the intensity shows the concentration. Instruments are **accurate, sensitive and rapid**.

!tip Learn why each acid is added: it removes carbonate ions, which would also give a precipitate and a false positive.
!! Adding hydrochloric acid before the chloride test. It adds chloride ions.
`,

'c-atmosphere': r`
Earth's atmosphere has changed hugely over 4.6 billion years. Today, rising levels of greenhouse gases are changing the climate.

@fig atmosphere | Today's atmosphere is about 4/5 nitrogen and 1/5 oxygen. Greenhouse gases absorb infrared radiation from the Earth.

## Today's atmosphere
About **78% nitrogen**, **21% oxygen**, and small amounts of argon (about 0.9%), carbon dioxide (about 0.04%) and water vapour. This has been roughly stable for about 200 million years.

## How it evolved
1. **Early atmosphere:** intense volcanic activity released mainly **carbon dioxide**, with water vapour, nitrogen and small amounts of methane and ammonia. There was little or no oxygen, like Mars and Venus today.
2. Water vapour **condensed** to form the **oceans**. Carbon dioxide dissolved in the oceans and formed **carbonate precipitates** (sediments).
3. **Algae and plants** evolved and produced **oxygen** by photosynthesis, which also removed carbon dioxide: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.
4. Carbon was locked into **sedimentary rocks** (limestone) and **fossil fuels** (coal, oil and gas).

## The greenhouse effect
Greenhouse gases (**carbon dioxide, methane and water vapour**) let short-wavelength radiation from the Sun pass through, but **absorb** the long-wavelength infrared radiation the Earth emits, and re-emit it, warming the atmosphere. Without them the Earth would be too cold for life.

## Human activity and climate change
- **Carbon dioxide** levels are rising due to burning fossil fuels and deforestation.
- **Methane** levels are rising due to cattle farming, rice fields and landfill.
- Most scientists agree this is causing **global climate change**: rising sea levels, more extreme weather, changes to rainfall and to species' distribution.
- The **carbon footprint** is the total greenhouse gas emitted over the life of a product or event. It can be reduced by renewable energy, energy efficiency, carbon capture and storage, and carbon taxes, though there are economic and political barriers.

!tip Distinguish the greenhouse effect (natural and necessary) from the enhanced greenhouse effect (caused by humans).
!! Saying the greenhouse effect is caused by the hole in the ozone layer.
`,

'c-pollutants': r`
Burning fuels releases more than carbon dioxide. Several pollutants harm human health and the environment.

@fig pollutants | Each pollutant, where it comes from, and its effect.

## The main pollutants
- **Carbon monoxide (CO):** from **incomplete combustion**. It is colourless and odourless, and **toxic**: it binds to haemoglobin and reduces the blood's ability to carry oxygen.
- **Soot (carbon particulates):** from **incomplete combustion**. Causes **global dimming** and **lung damage**.
- **Sulfur dioxide (SO₂):** from **sulfur impurities** in fossil fuels. Causes **acid rain** and respiratory problems.
- **Oxides of nitrogen (NOₓ):** formed when **nitrogen and oxygen from the air** react at the high temperatures in engines. Cause **acid rain** and respiratory problems.

## Reducing pollution
- Remove sulfur from fuels before burning.
- **Catalytic converters** in car exhausts convert carbon monoxide and nitrogen oxides into carbon dioxide and nitrogen.
- Make sure there is plenty of oxygen for complete combustion.

!ex Write the word equation for incomplete combustion of methane producing carbon monoxide.
A: methane + oxygen → carbon monoxide + water, i.e. $2\text{CH}_4 + 3\text{O}_2 \rightarrow 2\text{CO} + 4\text{H}_2\text{O}$.
!end

!tip Nitrogen oxides don't come from the fuel: they come from nitrogen in the air reacting at high temperature.
!! Saying carbon dioxide causes acid rain. Sulfur dioxide and nitrogen oxides are the main causes.
`,

'c-water': r`
**Potable** water is safe to drink. It is not pure, because it contains dissolved substances, but they are at safe levels and microbes have been removed.

@fig water | How fresh water is made safe to drink in the UK.

## Producing potable water
:: Potable water :: Water that is safe to drink: low levels of dissolved salts and microbes.
In the UK, rain collects in lakes, reservoirs and underground rocks (fresh water). It is treated by:
1. **Filtering** through wire meshes and beds of sand to remove solids.
2. **Sterilising** with **chlorine**, **ozone** or **ultraviolet light** to kill microbes.

## Desalination
Where fresh water is scarce, salty water (e.g. sea water) is treated by **distillation** or **reverse osmosis** (passing it through membranes). Both need **large amounts of energy**, so they are expensive.

## Waste water treatment
Sewage and agricultural and industrial waste water must be treated before release:
1. **Screening** and grit removal.
2. **Sedimentation** produces sludge and effluent.
3. **Anaerobic digestion** of the sludge (produces biogas and fertiliser).
4. **Aerobic** biological treatment of the effluent.
Industrial waste water may need extra treatment to remove harmful chemicals.

## Required practical: analysing water
Test the **pH** with a probe or indicator. Find the mass of dissolved solids by **evaporating** a known volume and weighing the residue. Purify salty water by **distillation**, then check the boiling point is 100 °C.

!tip "Pure" water and "potable" water are different: potable water contains dissolved substances.
!! Saying chlorine removes solid particles. It kills microbes; filtration removes solids.
`,

'c-sustainability': r`
Using resources sustainably means meeting today's needs without stopping future generations meeting theirs. Chemists compare products with **life cycle assessments** and reduce waste through reuse and recycling.

@fig lca | A life cycle assessment looks at every stage of a product's life.

## Life cycle assessment (LCA)
An LCA assesses the environmental impact of a product at each stage:
1. **Extracting and processing raw materials.**
2. **Manufacturing and packaging.**
3. **Use and operation** during its lifetime.
4. **Disposal** at the end of its useful life, including transport at each stage.
Some values (water, energy, waste) are easy to measure; others (the harm caused by pollutants) involve judgements, so LCAs can be **biased** or used selectively in advertising.

## Reduce, reuse, recycle
- Glass bottles can be **reused** after washing, or crushed, melted and remade.
- Metals can be **recycled** by melting and recasting. This uses less energy than extracting new metal from ore and reduces mining waste.
- Recycling still needs energy for collecting, sorting and processing.

## Corrosion
[S] **Rusting** of iron needs both **water and oxygen**. It can be prevented by a **barrier** (paint, oil, plastic coating or electroplating) or by **sacrificial protection**: attaching a more reactive metal, such as zinc (galvanising) or magnesium, which corrodes instead of the iron.

!tip In LCA comparison questions (e.g. paper versus plastic bags), work through each stage and say which is better for each, then conclude.
!! Saying recycling uses no energy.
`,

'c-haber': r`
[S] The **Haber process** makes ammonia from nitrogen and hydrogen. Ammonia is used to make **fertilisers**. The conditions are a compromise between yield, rate and cost.

@fig haber | Nitrogen and hydrogen react over an iron catalyst; ammonia is condensed out and the unreacted gases are recycled.

## The process
- Nitrogen comes from the **air**; hydrogen comes from **natural gas** (methane).
- The gases are passed over an **iron catalyst** at about **450 °C** and **200 atmospheres** pressure.
$$ \text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \rightleftharpoons 2\text{NH}_3\text{(g)} $$
- The reaction is **reversible** and the forward reaction is **exothermic**.
- On cooling, ammonia **liquefies** and is removed. Unreacted nitrogen and hydrogen are **recycled**.

## Choosing the conditions
- **Temperature:** a low temperature would give a higher yield (the forward reaction is exothermic), but the rate would be too slow. 450 °C is a **compromise**.
- **Pressure:** a high pressure gives a higher yield (4 gas molecules → 2) and a faster rate, but is expensive and dangerous. 200 atm is a compromise.
- **Catalyst:** iron increases the rate but does not change the yield.

## Fertilisers
**NPK fertilisers** provide nitrogen, phosphorus and potassium for plant growth. Ammonia is used to make ammonium salts and nitric acid, which react to form **ammonium nitrate**. Phosphate rock is treated with acids to make soluble phosphates; potassium chloride and sulfate are mined.

!tip For "explain the conditions", give the effect on yield AND rate for each condition and say why it is a compromise.
!! Saying the catalyst increases the yield.
`,
};
