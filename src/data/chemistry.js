const r = String.raw;
export default { id: 'chemistry', name: 'Chemistry', units: [
['Atomic structure & the periodic table', [
['c-atoms', 'Atoms, isotopes & electron arrangement', '', '', [
  'Protons (+1, mass 1) and neutrons (0, mass 1) are in the nucleus; electrons (−1, tiny mass) are in shells.',
  'Atomic number = protons; mass number = protons + neutrons.',
  'Isotopes: same protons, different neutrons. Relative atomic mass is a weighted mean of isotope masses.',
  'Shells fill 2, 8, 8 for the first 20 elements.'],
  [r`A_r = \frac{\sum(\text{mass}\times\text{abundance})}{100}`], 'Neutrons = mass number − atomic number.'],
['c-atom-history', 'Development of the atomic model', 'AEOW', '', [
  'Dalton: solid spheres. Thomson discovered electrons (plum pudding model).',
  'Rutherford\'s gold foil experiment showed a small, dense, positive nucleus.',
  'Bohr placed electrons in shells; Chadwick discovered neutrons.'],
  [], 'Explain why the model changed: new experimental evidence.'],
['c-periodic-table', 'The periodic table', '', '', [
  'Elements are arranged by atomic number; groups share the same number of outer electrons.',
  'Mendeleev left gaps for undiscovered elements and predicted their properties.',
  'Metals (left) form positive ions; non-metals (right) usually don\'t.',
  'Period number = number of occupied shells.'],
  [], 'Group number = outer-shell electrons (for groups 1–7).'],
['c-groups', 'Groups 1, 7 & 0', '', '', [
  'Group 1 (alkali metals) react with water to make hydroxides and hydrogen; reactivity increases down the group.',
  'Group 7 (halogens) exist as diatomic molecules; reactivity decreases down the group.',
  'A more reactive halogen displaces a less reactive one from its salt solution.',
  'Group 0 (noble gases) are unreactive because they have full outer shells; boiling point rises down the group.'],
  [r`2\text{Na} + 2\text{H}_2\text{O} \rightarrow 2\text{NaOH} + \text{H}_2`, r`\text{Cl}_2 + 2\text{KBr} \rightarrow 2\text{KCl} + \text{Br}_2`], 'Explain reactivity trends using distance of the outer shell from the nucleus and shielding.'],
['c-transition-metals', 'Transition metals', '', 's', [
  'Transition metals are hard, dense, have high melting points and form coloured compounds.',
  'They form ions with different charges, e.g. Fe²⁺ and Fe³⁺.',
  'They and their compounds are useful catalysts (iron in the Haber process).'],
  [], 'Compare with Group 1: transition metals are much less reactive.'],
]],
['Bonding, structure & properties', [
['c-ionic-bonding', 'Ionic bonding', '', '', [
  'Work out protons, neutrons and electrons from the atomic number and mass number.',
  'Write electron arrangements for the first 20 elements.',
  'Explain why Group 1 metals form 1+ ions and Group 7 non-metals form 1− ions.',
  'Draw dot-and-cross diagrams for ionic compounds such as NaCl and MgO.',
  'Describe the ionic bond as electrostatic attraction between oppositely charged ions.'],
  [r`\text{Na} \rightarrow \text{Na}^{+} + e^{-}`, r`\text{Cl} + e^{-} \rightarrow \text{Cl}^{-}`], 'Ionic compounds conduct when molten or dissolved (ions free to move), not when solid.', 'chemistry.html'],
['c-covalent', 'Covalent bonding & simple molecules', '', '', [
  'A covalent bond is a shared pair of electrons between non-metal atoms.',
  'Draw dot-and-cross diagrams for H₂, Cl₂, HCl, H₂O, NH₃, CH₄, O₂, N₂ and CO₂.',
  'Simple molecular substances have low melting points: only weak intermolecular forces need overcoming.',
  'They do not conduct electricity because molecules have no overall charge.'],
  [], 'When a simple molecule melts, the covalent bonds do not break.'],
['c-giant-covalent', 'Giant covalent structures & carbon', '', '', [
  'Diamond: each carbon bonded to 4 others; very hard, very high melting point, does not conduct.',
  'Graphite: layers of hexagons, each carbon bonded to 3; delocalised electrons conduct; layers slide.',
  'Silicon dioxide is giant covalent with a very high melting point.',
  'S|Graphene is a single layer of graphite; fullerenes (e.g. C₆₀) and nanotubes have uses in electronics and drug delivery.'],
  [], 'Graphite is soft because of weak forces between layers, not weak covalent bonds.'],
['c-metallic', 'Metallic bonding & alloys', '', '', [
  'Metals are a lattice of positive ions in a sea of delocalised electrons.',
  'Delocalised electrons carry charge and thermal energy, so metals conduct.',
  'Layers of ions can slide, so metals are malleable.',
  'Alloys are harder because different-sized atoms distort the layers.'],
  [], 'Metallic bonding is the attraction between positive ions and delocalised electrons.'],
['c-states', 'States of matter & state symbols', '', '', [
  'Particle model: solids vibrate in place; liquids move past each other; gases move fast and randomly.',
  'Melting and boiling need energy to overcome forces between particles.',
  'State symbols: (s), (l), (g) and (aq) for aqueous solution.'],
  [], 'Stronger forces between particles mean higher melting and boiling points.'],
['c-nanoparticles', 'Nanoparticles', 'AEO', 's', [
  'Nanoparticles are 1–100 nm across (a few hundred atoms).',
  'They have a very high surface area to volume ratio, so they make good catalysts.',
  'Uses: sun creams, deodorants, medicine; risks are not yet fully known.'],
  [], 'As side length decreases by 10×, surface area : volume increases by 10×.'],
]],
['Quantitative chemistry', [
['c-conservation-mass', 'Conservation of mass & balanced equations', '', '', [
  'Mass is conserved: atoms are rearranged, not created or destroyed.',
  'Balance equations by changing the numbers in front of formulae, never the small numbers.',
  'An apparent mass change usually means a gas has escaped or been gained from the air.',
  'Relative formula mass (Mᵣ) = sum of the relative atomic masses in the formula.'],
  [r`\text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O}`], 'Count atoms of each element on both sides to check.'],
['c-moles', 'Moles & reacting masses', '', 'h', [
  'One mole contains 6.02 × 10²³ particles (the Avogadro constant).',
  'Moles = mass ÷ Mᵣ.',
  'Use the mole ratio from the balanced equation to find reacting masses.',
  'The limiting reactant is used up first and determines the amount of product.'],
  [r`n = \frac{m}{M_r}`], 'Always convert to moles before using the ratio.'],
['c-concentration', 'Concentration & titrations', '', '', [
  'Concentration = mass (or moles) ÷ volume in dm³ (1 dm³ = 1000 cm³).',
  'S|A titration finds the exact volume that reacts: rinse, use an indicator, swirl and add dropwise near the end point.',
  'S|Concordant titres are within 0.10 cm³; average them.',
  'S|H|Use moles = concentration × volume and the mole ratio to find an unknown concentration.'],
  [r`c = \frac{n}{V}`, r`n = c \times \frac{V(\text{cm}^3)}{1000}`], 'Divide cm³ by 1000 to get dm³.'],
['c-yield', 'Percentage yield & atom economy', '', 's', [
  'Percentage yield = actual mass ÷ theoretical mass × 100.',
  'Yields are below 100% due to incomplete or reversible reactions, side reactions and losses.',
  'Atom economy = Mᵣ of desired product ÷ total Mᵣ of reactants × 100.',
  'High atom economy means less waste and is more sustainable.'],
  [r`\%\ \text{yield} = \frac{\text{actual}}{\text{theoretical}}\times100`, r`\text{atom economy} = \frac{M_r(\text{desired})}{\sum M_r(\text{reactants})}\times100`], 'Use the balanced-equation amounts (including big numbers) in atom economy.'],
['c-gas-volumes', 'Volumes of gases', '', 'h', [
  'One mole of any gas occupies 24 dm³ at room temperature and pressure.',
  'Volume of gas = moles × 24 dm³.',
  'Gas volume ratios equal the mole ratios in the equation.'],
  [r`V = n \times 24\ \text{dm}^3`], '24 dm³ = 24 000 cm³.'],
]],
['Chemical changes', [
['c-reactivity', 'Reactivity series & extracting metals', '', '', [
  'Reactivity: K, Na, Li, Ca, Mg, (C), Zn, Fe, (H), Cu, Ag, Au.',
  'Metals less reactive than carbon are extracted by reduction with carbon.',
  'Metals more reactive than carbon (e.g. aluminium) are extracted by electrolysis.',
  'A more reactive metal displaces a less reactive one from its compounds.'],
  [r`2\text{Fe}_2\text{O}_3 + 3\text{C} \rightarrow 4\text{Fe} + 3\text{CO}_2`], 'Unreactive gold is found native (uncombined).'],
['c-redox', 'Oxidation, reduction & ionic equations', '', '', [
  'Oxidation is gain of oxygen; reduction is loss of oxygen.',
  'H|In terms of electrons: OIL RIG (oxidation is loss, reduction is gain).',
  'H|Write ionic equations showing only the species that change, e.g. Zn + Cu²⁺ → Zn²⁺ + Cu.'],
  [r`\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}`], 'Spectator ions are left out of ionic equations.'],
['c-acids-salts', 'Acids, bases & making salts', '', '', [
  'Acid + metal → salt + hydrogen; acid + base → salt + water; acid + carbonate → salt + water + CO₂.',
  'Hydrochloric acid makes chlorides, sulfuric makes sulfates, nitric makes nitrates.',
  'Soluble salt prep: add excess insoluble base, filter, then crystallise the filtrate.',
  'Alkalis are soluble bases; they form OH⁻ ions in water.'],
  [r`\text{H}^{+}(aq) + \text{OH}^{-}(aq) \rightarrow \text{H}_2\text{O}(l)`], 'Don\'t heat the solution to dryness; crystallise slowly.'],
['c-ph', 'pH & strong and weak acids', '', '', [
  'pH 0–6 acidic, 7 neutral, 8–14 alkaline; measure with universal indicator or a pH probe.',
  'Acids produce H⁺ ions in solution; alkalis produce OH⁻ ions.',
  'H|Strong acids fully ionise; weak acids (ethanoic, citric, carbonic) only partially ionise.',
  'H|A decrease of 1 pH unit means a 10× increase in H⁺ concentration.'],
  [], 'Strong ≠ concentrated: strength is about ionisation, concentration is about amount per volume.'],
['c-electrolysis', 'Electrolysis', '', '', [
  'Electrolysis splits ionic compounds that are molten or dissolved, using a d.c. supply.',
  'Positive ions go to the cathode (−) and are reduced; negative ions go to the anode (+) and are oxidised.',
  'In aqueous solutions: hydrogen forms at the cathode unless the metal is less reactive than hydrogen.',
  'At the anode: a halogen forms if halide ions are present; otherwise oxygen.',
  'Aluminium is extracted from aluminium oxide dissolved in molten cryolite (lowers the melting point).'],
  [r`\text{cathode: } \text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}`, r`\text{anode: } 2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-`], 'Carbon anodes in aluminium extraction burn away (react with oxygen) and must be replaced.'],
]],
['Energy changes', [
['c-exo-endo', 'Exothermic & endothermic reactions', '', '', [
  'Exothermic reactions release energy to the surroundings (temperature rises): combustion, neutralisation.',
  'Endothermic reactions take in energy (temperature falls): thermal decomposition, citric acid + sodium hydrogencarbonate.',
  'Reaction profiles show reactants, products, ΔH and activation energy.'],
  [], 'In an exothermic profile the products are lower than the reactants.'],
['c-bond-energies', 'Bond energies', '', 'h', [
  'Breaking bonds is endothermic; making bonds is exothermic.',
  'Energy change = bonds broken − bonds made.',
  'A negative answer means the reaction is exothermic.'],
  [r`\Delta H = \sum(\text{bonds broken}) - \sum(\text{bonds made})`], 'Count every bond, including multiples from the balanced equation.'],
['c-cells', 'Chemical cells & fuel cells', 'AEOWIC', 's', [
  'A cell has two different metals in an electrolyte; a bigger reactivity difference gives a bigger voltage.',
  'Non-rechargeable cells stop when a reactant is used up.',
  'Hydrogen fuel cells: hydrogen + oxygen → water, producing a voltage with no CO₂ at the point of use.'],
  [r`2\text{H}_2 + \text{O}_2 \rightarrow 2\text{H}_2\text{O}`], 'Hydrogen is hard to store, and producing it may use fossil fuels.'],
]],
['Rates & equilibrium', [
['c-rates', 'Rates of reaction', '', '', [
  'Rate = quantity of reactant used or product formed ÷ time.',
  'Collision theory: particles must collide with at least the activation energy.',
  'Rate increases with temperature, concentration, pressure (gases), surface area and catalysts.',
  'Catalysts provide an alternative pathway with lower activation energy and are not used up.',
  'Measure rate by gas volume, mass loss or a disappearing cross (colour/turbidity).'],
  [r`\text{rate} = \frac{\text{amount}}{\text{time}}`], 'Temperature increases both collision frequency and the proportion of successful collisions.'],
['c-equilibrium', 'Reversible reactions & equilibrium', '', '', [
  'Reversible reactions are shown with ⇌; if forward is exothermic, backward is endothermic.',
  'At dynamic equilibrium the forward and backward rates are equal in a closed system.',
  'H|Le Chatelier: the system shifts to oppose any change in conditions.',
  'H|Higher pressure favours the side with fewer gas molecules; higher temperature favours the endothermic direction.'],
  [r`\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3`], 'A catalyst does not shift the equilibrium position; it only gets there faster.'],
]],
['Organic chemistry', [
['c-crude-oil', 'Crude oil, alkanes & fractional distillation', '', '', [
  'Crude oil is a mixture of hydrocarbons, mostly alkanes (CₙH₂ₙ₊₂).',
  'Fractional distillation separates it by boiling point; larger molecules condense lower down the column.',
  'Longer chains: higher boiling point, more viscous, less flammable.',
  'Complete combustion gives CO₂ + H₂O; incomplete gives CO or soot.'],
  [r`\text{C}_n\text{H}_{2n+2}`], 'Alkanes are saturated: single C–C bonds only.'],
['c-cracking', 'Cracking & alkenes', '', '', [
  'Cracking breaks long alkanes into shorter, more useful alkanes and alkenes.',
  'Catalytic cracking uses a hot catalyst; steam cracking uses high temperature with steam.',
  'Alkenes (CₙH₂ₙ) have a C=C double bond; they decolourise bromine water.',
  'S|Alkenes react with hydrogen, water (steam) and halogens by addition.'],
  [r`\text{C}_{10}\text{H}_{22} \rightarrow \text{C}_8\text{H}_{18} + \text{C}_2\text{H}_4`], 'Bromine water turns from orange to colourless with alkenes.'],
['c-alcohols-acids', 'Alcohols, carboxylic acids & esters', '', 's', [
  'Alcohols contain –OH (methanol, ethanol, propanol, butanol); used as fuels and solvents.',
  'Ethanol is made by fermentation of sugar with yeast (anaerobic, ~30 °C) or from ethene and steam.',
  'Carboxylic acids contain –COOH; they are weak acids.',
  'Alcohol + carboxylic acid → ester + water (acid catalyst); esters smell fruity.'],
  [r`\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\text{C}_2\text{H}_5\text{OH} + 2\text{CO}_2`], 'Name esters from the alcohol first: ethanol + ethanoic acid → ethyl ethanoate.'],
['c-polymers', 'Polymers', '', '', [
  'Addition polymers form from alkene monomers; the C=C opens up and no other product forms.',
  'Draw the repeat unit with brackets and "n", with bonds through the brackets.',
  'S|Condensation polymers form from two functional groups, releasing a small molecule (e.g. water).',
  'S|Natural polymers: DNA, proteins (from amino acids), starch and cellulose (from sugars).'],
  [r`n\,\text{CH}_2{=}\text{CH}_2 \rightarrow (\text{–CH}_2\text{–CH}_2\text{–})_n`], 'The polymer name comes from the monomer: ethene → poly(ethene).'],
]],
['Chemical analysis', [
['c-purity', 'Purity, formulations & chromatography', '', '', [
  'A pure substance has a sharp, fixed melting and boiling point.',
  'Formulations are mixtures designed for a purpose (paints, medicines, fuels).',
  'Paper chromatography: draw the baseline in pencil; spots that travel further are more soluble.',
  'Rf = distance moved by spot ÷ distance moved by solvent.'],
  [r`R_f = \frac{\text{distance moved by substance}}{\text{distance moved by solvent}}`], 'Pencil, not pen, for the baseline: pen ink would also separate.'],
['c-gas-tests', 'Tests for gases', '', '', [
  'Hydrogen: lit splint gives a squeaky pop.',
  'Oxygen: relights a glowing splint.',
  'Carbon dioxide: turns limewater milky (cloudy).',
  'Chlorine: bleaches damp litmus paper white. Ammonia turns damp red litmus blue (some boards).'],
  [], 'Glowing splint for oxygen, lit splint for hydrogen: don\'t mix them up.'],
['c-ion-tests', 'Tests for ions & instrumental analysis', '', 's', [
  'Flame tests: Li⁺ crimson, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Cu²⁺ green.',
  'NaOH(aq) precipitates: Cu²⁺ blue, Fe²⁺ green, Fe³⁺ brown; Al³⁺, Ca²⁺, Mg²⁺ white (Al³⁺ dissolves in excess).',
  'Carbonates fizz with acid (CO₂); sulfates give a white precipitate with acidified BaCl₂.',
  'Halides with acidified AgNO₃: Cl⁻ white, Br⁻ cream, I⁻ yellow.',
  'Instrumental methods (e.g. flame emission spectroscopy) are fast, accurate and sensitive.'],
  [], 'Acidify first so carbonate ions don\'t give a false positive.'],
]],
['Earth & atmospheric chemistry', [
['c-atmosphere', 'The atmosphere & climate change', '', '', [
  'Today\'s atmosphere: ~78% nitrogen, ~21% oxygen, small amounts of argon, CO₂ and water vapour.',
  'Early atmosphere was mostly CO₂ from volcanoes; oceans and photosynthesis reduced it, and oxygen increased.',
  'Greenhouse gases (CO₂, methane, water vapour) absorb infrared radiation and warm the Earth.',
  'Effects of climate change: rising sea levels, extreme weather, habitat change; reduce your carbon footprint.'],
  [], 'Greenhouse gases trap infrared re-emitted by the Earth, not incoming visible light.'],
['c-pollutants', 'Atmospheric pollutants', '', '', [
  'Carbon monoxide is toxic: it stops blood carrying oxygen.',
  'Sulfur dioxide and nitrogen oxides cause acid rain and breathing problems.',
  'Particulates (soot) cause global dimming and lung damage.'],
  [], 'NOx comes from nitrogen and oxygen in air reacting at high engine temperatures, not from the fuel.'],
['c-water', 'Water treatment', '', '', [
  'Potable water is safe to drink but not pure.',
  'Fresh water: filter, then sterilise with chlorine, ozone or UV.',
  'Desalination (distillation or reverse osmosis) needs lots of energy.',
  'Test water purity: pure water boils at exactly 100 °C; anhydrous copper sulfate turns blue with water.'],
  [], 'Potable ≠ pure: it still contains dissolved substances.'],
['c-sustainability', 'Using resources: LCA, recycling & corrosion', '', '', [
  'Life-cycle assessments look at raw materials, manufacture, use and disposal.',
  'Recycling metals, glass and plastics saves resources and energy.',
  'Rusting needs both water and oxygen; prevent it with paint, oil, galvanising or sacrificial protection.',
  'S|Sacrificial protection uses a more reactive metal (e.g. zinc) that corrodes instead of iron.'],
  [r`\text{iron} + \text{water} + \text{oxygen} \rightarrow \text{hydrated iron(III) oxide}`], 'Rusting is specifically for iron; other metals corrode.'],
['c-haber', 'The Haber process & fertilisers', '', 's', [
  'N₂ + 3H₂ ⇌ 2NH₃: iron catalyst, ~450 °C, ~200 atm, unreacted gases recycled.',
  'The conditions are a compromise between yield, rate and cost.',
  'NPK fertilisers supply nitrogen, phosphorus and potassium for plant growth.'],
  [r`\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3\quad \Delta H<0`], 'Lower temperature gives a higher yield but is too slow, hence the compromise.'],
]],
]};
