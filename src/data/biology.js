const r = String.raw;
export default { id: 'biology', name: 'Biology', units: [
['Cell biology', [
['b-animal-cell', 'Animal & plant cells', '', '', [
  'Label the nucleus, cell membrane, cytoplasm, mitochondria and ribosomes on a diagram.',
  'Give the function of each part.',
  'Name three structures found in plant cells but not animal cells.',
  'Explain why ribosomes can only be seen with an electron microscope.',
  'Use magnification = image size ÷ real size and convert between mm and µm.'],
  [r`\text{magnification} = \frac{\text{image size}}{\text{real size}}`], 'Plant cells have a cell wall, chloroplasts and a permanent vacuole; animal cells do not.', 'biology.html'],
['b-cell-types', 'Prokaryotes, specialised cells & microscopy', '', '', [
  'Prokaryotic cells (bacteria) have no nucleus: DNA is a single loop plus plasmids.',
  'Specialised cells are adapted for their function: sperm, nerve, muscle, root hair, xylem, phloem.',
  'Electron microscopes have much higher magnification and resolution than light microscopes.',
  'S|Culture bacteria aseptically; find the area of inhibition zones with πr².'],
  [r`1\ \text{mm} = 1000\ \mu\text{m}`], 'Bacteria have cell walls too, but not made of cellulose.'],
['b-mitosis', 'Cell division, mitosis & stem cells', '', '', [
  'The cell cycle: DNA replicates, organelles copy, then mitosis divides the nucleus, then the cytoplasm divides.',
  'Mitosis makes two genetically identical cells for growth and repair.',
  'Stem cells are undifferentiated; embryonic stem cells can become any cell type.',
  'Plant meristems contain stem cells all through the plant\'s life (used for cloning).',
  'Ethical issues and risks (infection, rejection) affect stem-cell treatments.'],
  [], 'Mitosis produces diploid, identical cells; meiosis produces haploid, varied gametes.'],
['b-transport', 'Diffusion, osmosis & active transport', '', '', [
  'Diffusion: net movement of particles from high to low concentration (passive).',
  'Osmosis: diffusion of water through a partially permeable membrane from dilute to concentrated solution.',
  'Active transport moves substances against a concentration gradient using energy from respiration.',
  'Exchange surfaces have large surface area, thin walls and a good blood supply.'],
  [r`\%\ \text{change in mass} = \frac{\text{final} - \text{initial}}{\text{initial}}\times100`], 'Osmosis is only about water; say "water potential" or "dilute/concentrated solution" correctly.'],
['b-enzymes', 'Enzymes', '', '', [
  'Enzymes are biological catalysts made of protein with a specific active site.',
  'Lock and key: only a substrate with a complementary shape fits.',
  'High temperature or extreme pH changes the active site shape: the enzyme is denatured.',
  'Carbohydrases (amylase) → sugars; proteases → amino acids; lipases → fatty acids + glycerol.'],
  [r`\text{rate} = \frac{1000}{\text{time}}`], 'Enzymes are denatured, never "killed".'],
]],
['Organisation', [
['b-digestion', 'The digestive system', '', '', [
  'Cells → tissues → organs → organ systems.',
  'Food is digested in the mouth, stomach and small intestine; absorbed in the small intestine (villi).',
  'Bile (made in the liver, stored in the gall bladder) neutralises acid and emulsifies fats.',
  'Food tests: iodine (starch, blue-black), Benedict\'s (sugar, brick red when heated), biuret (protein, purple), ethanol (lipid, cloudy).'],
  [], 'Bile is not an enzyme.'],
['b-heart', 'The heart & blood vessels', '', '', [
  'The heart is a double pump: right side to the lungs, left side to the body.',
  'Blood flows: vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta.',
  'Valves prevent backflow; the left ventricle wall is thickest.',
  'Arteries: thick, elastic walls (high pressure). Veins: valves, wide lumen. Capillaries: one cell thick.',
  'A pacemaker (group of cells in the right atrium) controls the heart rate.'],
  [r`\text{cardiac output} = \text{stroke volume}\times\text{heart rate}`], 'Arteries carry blood away from the heart (not always oxygenated).'],
['b-blood', 'Blood', '', '', [
  'Red blood cells carry oxygen (haemoglobin, no nucleus, biconcave).',
  'White blood cells defend against pathogens.',
  'Platelets help blood clot; plasma carries dissolved substances, e.g. glucose, CO₂, urea, hormones.'],
  [], 'Platelets are cell fragments, not cells.'],
['b-cvd', 'Cardiovascular disease & health', '', '', [
  'Coronary heart disease: fatty deposits narrow coronary arteries, reducing oxygen to heart muscle.',
  'Treatments: stents, statins, valve replacement, transplants; each has risks.',
  'Risk factors for non-communicable diseases: smoking, diet, alcohol, lack of exercise.',
  'Correlation in data doesn\'t prove a factor causes a disease.'],
  [], 'Statins lower blood cholesterol; stents physically hold arteries open.'],
['b-lungs', 'Gas exchange & breathing', '', '', [
  'Air passes trachea → bronchi → bronchioles → alveoli.',
  'Alveoli: huge surface area, thin walls, moist, rich blood supply for fast diffusion.',
  'Breathing in: intercostal muscles contract, ribs move up and out, diaphragm flattens, pressure falls.'],
  [r`\text{breathing rate} = \frac{\text{breaths}}{\text{minutes}}`], 'Gas exchange happens by diffusion, not by breathing itself.'],
['b-plant-transport', 'Plant tissues, transpiration & translocation', '', '', [
  'Xylem carries water and minerals up from the roots (dead cells, lignin).',
  'Phloem carries dissolved sugars both ways (translocation).',
  'Transpiration is water loss from leaves through stomata; guard cells control the stomata.',
  'Transpiration increases with temperature, light, wind and lower humidity.'],
  [], 'Measure transpiration with a potometer; it actually measures water uptake.'],
]],
['Infection & response', [
['b-pathogens', 'Communicable diseases', '', '', [
  'Pathogens: viruses (measles, HIV, TMV), bacteria (salmonella, gonorrhoea), fungi (rose black spot), protists (malaria).',
  'Spread by air, water, direct contact or vectors.',
  'Prevent spread with hygiene, isolation, vector control and vaccination.'],
  [], 'Antibiotics do not work on viruses.'],
['b-immunity', 'Immune system, vaccination & antibiotics', '', '', [
  'Non-specific defences: skin, nose hairs, mucus and cilia, stomach acid.',
  'White blood cells: phagocytosis, antibodies and antitoxins.',
  'Vaccines contain dead or inactive pathogens; memory cells give a fast secondary response.',
  'Antibiotics kill bacteria; overuse causes antibiotic-resistant strains (e.g. MRSA).'],
  [], 'Antibodies are specific to one antigen.'],
['b-drugs', 'Drug discovery & development', 'AEOW', '', [
  'Drugs are tested for toxicity, efficacy and dose.',
  'Preclinical tests use cells, tissues and animals; clinical trials use healthy volunteers then patients.',
  'Double-blind trials with placebos prevent bias.',
  'Digitalis (foxgloves), aspirin (willow) and penicillin (mould) came from natural sources.'],
  [], 'In a double-blind trial neither the patients nor the doctors know who gets the drug.'],
['b-monoclonal', 'Monoclonal antibodies', 'AEO', 'sh', [
  'Made by fusing a mouse lymphocyte with a tumour cell to make a hybridoma.',
  'The hybridoma divides to make lots of identical antibodies for one antigen.',
  'Uses: pregnancy tests, diagnosis, research, and targeting drugs to cancer cells.'],
  [], 'They cause more side effects than first hoped.'],
['b-plant-disease', 'Plant diseases & defences', 'AEOW', 's', [
  'Identify disease by stunted growth, spots, decay, growths, discolouration and pests.',
  'Mineral deficiency: nitrate → stunted growth; magnesium → chlorosis (yellow leaves).',
  'Defences: cellulose cell walls, waxy cuticle, bark, antibacterial chemicals, thorns.'],
  [], 'Aphids are pests, not pathogens, but they can spread viruses.'],
]],
['Bioenergetics', [
['b-photosynthesis', 'Photosynthesis', '', '', [
  'Photosynthesis is endothermic and happens in chloroplasts.',
  'Limiting factors: light intensity, CO₂ concentration, temperature and amount of chlorophyll.',
  'Glucose is used for respiration, starch storage, cellulose, proteins (with nitrates) and lipids.',
  'H|Light intensity follows an inverse square law with distance.'],
  [r`6\text{CO}_2 + 6\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2`, r`\text{light intensity} \propto \frac{1}{d^2}`], 'Explain a plateau on a graph: another factor has become limiting.'],
['b-respiration', 'Respiration & metabolism', '', '', [
  'Aerobic respiration happens in mitochondria and releases more energy than anaerobic.',
  'Anaerobic in muscles: glucose → lactic acid (oxygen debt). In yeast and plants: glucose → ethanol + CO₂.',
  'During exercise, heart rate, breathing rate and breath volume increase.',
  'Metabolism is the sum of all reactions in a cell or body.'],
  [r`\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \rightarrow 6\text{CO}_2 + 6\text{H}_2\text{O}`], 'Respiration releases energy; it doesn\'t "make" energy.'],
]],
['Homeostasis & response', [
['b-nervous', 'Homeostasis & the nervous system', '', '', [
  'Homeostasis keeps internal conditions constant (temperature, blood glucose, water).',
  'Stimulus → receptor → coordinator → effector → response.',
  'Reflex arcs are fast and automatic: sensory → relay → motor neurone.',
  'Synapses transmit impulses chemically by diffusion of neurotransmitters.'],
  [], 'Reflexes don\'t involve the conscious brain.'],
['b-brain-eye', 'The brain & the eye', 'AEOWIC', 's', [
  'Cerebral cortex (memory, language), cerebellum (coordination), medulla (unconscious actions).',
  'The eye: retina contains receptors; iris controls pupil size; lens focuses light.',
  'Accommodation: ciliary muscles contract for near objects, making the lens fatter.',
  'Myopia is corrected with concave lenses; hyperopia with convex lenses.'],
  [], 'In bright light, circular muscles of the iris contract and the pupil gets smaller.'],
['b-hormones', 'Hormones & the endocrine system', '', '', [
  'Hormones are chemicals carried in the blood to target organs; slower but longer-lasting than nerves.',
  'The pituitary gland is the "master gland".',
  'Adrenaline prepares the body for fight or flight. H|Thyroxine controls metabolic rate via negative feedback.'],
  [], 'Hormone effects are slower because they travel in the blood.'],
['b-glucose', 'Blood glucose & diabetes', '', '', [
  'The pancreas monitors blood glucose and releases insulin when it is high.',
  'Insulin makes liver and muscle cells take up glucose and store it as glycogen.',
  'H|Glucagon makes the liver convert glycogen back to glucose when levels are low.',
  'Type 1: pancreas makes no insulin (injections). Type 2: cells stop responding (diet and exercise).'],
  [], 'Glycogen, glucagon and glucose are three different things.'],
['b-reproductive-hormones', 'Reproductive hormones & contraception', '', '', [
  'FSH matures eggs; LH triggers ovulation; oestrogen and progesterone maintain the uterus lining.',
  'Hormonal contraception (pill, implant) inhibits FSH and ovulation; barrier methods stop sperm.',
  'H|IVF uses FSH and LH to mature several eggs, which are fertilised in the lab.'],
  [], 'Know the order: FSH → oestrogen → LH → progesterone.'],
['b-thermoregulation', 'Thermoregulation & the kidneys', '', 's', [
  'The thermoregulatory centre in the brain monitors blood temperature.',
  'Too hot: sweating and vasodilation. Too cold: shivering and vasoconstriction.',
  'Kidneys filter blood and reabsorb glucose, some ions and the right amount of water.',
  'ADH from the pituitary increases water reabsorption when blood is too concentrated.'],
  [], 'Blood vessels don\'t move up and down in the skin; they widen or narrow.'],
['b-plant-hormones', 'Plant hormones & tropisms', '', '', [
  'Auxin controls phototropism (towards light) and gravitropism/geotropism.',
  'In shoots auxin causes cell elongation on the shaded side.',
  'S|Uses: rooting powder and weed killers (auxin), ripening fruit (ethene), seed germination (gibberellins).'],
  [], 'Auxin inhibits growth in roots but promotes it in shoots.'],
]],
['Inheritance, variation & evolution', [
['b-reproduction', 'Sexual & asexual reproduction, meiosis', '', '', [
  'Sexual reproduction joins two gametes (fertilisation) and causes variation.',
  'Asexual reproduction needs one parent and produces clones by mitosis.',
  'Meiosis makes four genetically different haploid gametes.',
  'Humans have 23 pairs of chromosomes; sex is determined by XX (female) or XY (male).'],
  [], 'Gametes are haploid (23 chromosomes in humans), not diploid.'],
['b-dna', 'DNA, genes & protein synthesis', '', '', [
  'DNA is a double helix polymer made of nucleotides; a gene codes for one protein.',
  'The genome is all of an organism\'s genetic material.',
  'S|Bases pair A–T and C–G; three bases code for one amino acid.',
  'S|Protein synthesis: transcription (mRNA copy in the nucleus) then translation at ribosomes.'],
  [], 'A gene codes for a protein, not directly for a characteristic.'],
['b-genetics', 'Genetic inheritance', '', '', [
  'Alleles are versions of a gene; dominant alleles show with one copy, recessive need two.',
  'Homozygous = two identical alleles; heterozygous = two different alleles.',
  'Genotype is the alleles; phenotype is the characteristic shown.',
  'Use Punnett squares to predict ratios and probabilities.',
  'Inherited disorders: polydactyly (dominant), cystic fibrosis (recessive).'],
  [], 'A 3 : 1 ratio is a probability, not a guarantee for small families.'],
['b-evolution', 'Variation, evolution & natural selection', '', '', [
  'Variation is genetic, environmental or both; mutations create new alleles.',
  'Natural selection: variation → those best adapted survive and reproduce → pass on alleles.',
  'Evidence: fossils and antibiotic-resistant bacteria.',
  'Speciation happens when populations become so different they can no longer interbreed.'],
  [], 'Organisms don\'t choose to adapt; a mutation happens randomly first.'],
['b-breeding-gm', 'Selective breeding & genetic engineering', '', '', [
  'Selective breeding: choose parents with desired traits over many generations.',
  'It reduces genetic variation and can cause inbreeding problems.',
  'Genetic engineering transfers a gene from one organism into another (e.g. insulin-producing bacteria, GM crops).',
  'H|Enzymes cut out the gene; a vector (plasmid or virus) inserts it.'],
  [], 'Give benefits and concerns in a balanced way for "evaluate" questions.'],
['b-classification', 'Classification', '', '', [
  'Linnaean system: kingdom, phylum, class, order, family, genus, species.',
  'Binomial names use genus + species, e.g. Homo sapiens.',
  'Three-domain system (Archaea, Bacteria, Eukaryota) is based on chemical analysis.'],
  [], 'Write binomial names with a capital for the genus only.'],
]],
['Ecology', [
['b-ecosystems', 'Ecosystems, adaptations & interdependence', '', '', [
  'Communities depend on each other for food, shelter, pollination and seed dispersal.',
  'Abiotic factors: light, temperature, water, CO₂, pH. Biotic: predators, competition, disease, food.',
  'Adaptations are structural, behavioural or functional; extremophiles live in extreme conditions.',
  'Predator–prey populations cycle, with predator peaks lagging behind prey.',
  'Sample with quadrats and transects: estimated population = mean per quadrat × total area.'],
  [], 'Place quadrats randomly to avoid bias.'],
['b-cycles', 'Carbon & water cycles', '', '', [
  'Carbon cycle: photosynthesis removes CO₂; respiration, combustion and decomposition return it.',
  'Decomposers (bacteria and fungi) recycle nutrients; decay is faster when warm, moist and with oxygen.',
  'Water cycle: evaporation, transpiration, condensation and precipitation.'],
  [], 'Microorganisms respire as they decompose, releasing CO₂.'],
['b-biodiversity', 'Biodiversity & human impact', '', '', [
  'Biodiversity is the variety of organisms; high biodiversity makes ecosystems more stable.',
  'Threats: deforestation, peat bog destruction, pollution, global warming, land use.',
  'Conservation: breeding programmes, protecting habitats, hedgerows, reducing deforestation and carbon emissions.'],
  [], 'Name a specific example and its effect in "describe" questions.'],
['b-food-chains', 'Trophic levels, biomass & food security', '', '', [
  'Producers → primary consumers → secondary consumers → tertiary consumers.',
  'Only about 10% of biomass passes to the next level; the rest is lost in respiration, waste and uneaten parts.',
  'S|Efficiency of transfer = biomass at higher level ÷ biomass at lower level × 100.',
  'S|Food security is threatened by population growth, pests, conflict and climate change.'],
  [r`\text{efficiency} = \frac{\text{biomass transferred}}{\text{biomass available}}\times100`], 'Pyramids of biomass are almost always pyramid-shaped; pyramids of number may not be.'],
['b-plant-reproduction', 'Flowering plant reproduction', 'IC', '', [
  'Anthers make pollen; the stigma receives it; ovules in the ovary become seeds.',
  'Insect-pollinated flowers are bright and scented; wind-pollinated have large feathery stigmas.',
  'Germination needs water, oxygen and a suitable temperature.'],
  [], 'Pollination is transfer of pollen; fertilisation is fusion of nuclei.'],
]],
]};
