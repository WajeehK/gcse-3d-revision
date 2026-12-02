const r = String.raw;
// [id, title, boards('' = all), flags, keyPoints, equations, tip]
// Boards: A AQA 8035 · E Edexcel A/B · O OCR A/B · W Eduqas A/B · I Edexcel IG 4GE1 · C Cambridge IGCSE 0460
// Geography specifications differ a lot in their options and case studies: use your own specification for which options you study.
export default { id: 'geography', name: 'Geography', units: [
['Natural hazards', [
['gg-tectonics', 'Plate tectonics & plate boundaries', '', '', [
  'The Earth has a crust, mantle, outer core and inner core; the crust and upper mantle form rigid tectonic plates.',
  'Plates move a few centimetres a year, driven by convection in the mantle, slab pull and ridge push.',
  'Constructive (divergent) boundaries move apart; destructive (convergent) boundaries move together; conservative boundaries slide past each other.',
  'Oceanic crust is denser than continental crust, so it subducts at destructive boundaries.'], [], 'Name a real example for every boundary type: Mid-Atlantic Ridge, Andes (Nazca under South American), Himalayas (collision), San Andreas Fault.'],
['gg-eq-volcano', 'Earthquakes & volcanoes: effects & management', '', '', [
  'Primary effects happen immediately (buildings collapse); secondary effects follow (fires, disease, tsunamis, homelessness).',
  'Immediate responses save lives; long-term responses rebuild and reduce future risk.',
  'Risk is reduced by monitoring and prediction, protection (earthquake-resistant buildings) and planning (zoning, drills).',
  'Effects are usually worse in lower-income countries: weaker buildings, fewer emergency services and less money.'], [], 'Compare two named examples at different levels of development and use figures for deaths, cost and people affected.'],
['gg-storms', 'Tropical storms', 'AEOWI', '', [
  'Tropical storms form over warm oceans (at least about 26–27 °C) between roughly 5° and 30° from the Equator.',
  'Warm, moist air rises and condenses, releasing heat; the Coriolis effect makes the storm spin.',
  'Features: a calm eye, a towering eyewall with the strongest winds and heaviest rain, and spiralling rainbands.',
  'Hazards include high winds, storm surges, heavy rain, flooding and landslides.'], [], 'Explain why storms weaken over land: they lose their supply of warm, moist air.'],
['gg-climate', 'Weather, climate & climate change', '', '', [
  'The global atmospheric circulation (Hadley, Ferrel and polar cells) creates areas of high and low pressure and the world\'s climate zones.',
  'The greenhouse effect: greenhouse gases absorb outgoing infrared radiation and warm the atmosphere.',
  'Human activity (burning fossil fuels, deforestation, farming) has raised CO₂ from about 280 ppm before industrialisation to over 420 ppm today.',
  'Responses: mitigation (cutting emissions) and adaptation (living with the changes).'], [], 'Separate natural causes (orbital changes, volcanic eruptions, solar output) from human causes.'],
]],
['Physical landscapes', [
['gg-rivers', 'River processes & landforms', '', '', [
  'Erosion: hydraulic action, abrasion, attrition and solution. Transport: traction, saltation, suspension and solution.',
  'Upper course: steep gradient, V-shaped valleys, interlocking spurs, waterfalls and gorges.',
  'Middle and lower course: meanders, ox-bow lakes, floodplains, levees and estuaries.',
  'Downstream, discharge, width, depth and velocity increase; gradient and sediment size decrease (the Bradshaw model).'], [], 'Draw annotated sequence diagrams for landforms: they score highly in "explain the formation of" questions.'],
['gg-floods', 'Flood hydrographs & flood management', '', '', [
  'A storm hydrograph shows discharge against time after a rainfall event.',
  'Lag time is the time between peak rainfall and peak discharge.',
  'Urbanisation, steep slopes, saturated or impermeable ground and deforestation shorten the lag time and raise the peak.',
  'Hard engineering (dams, embankments, channel straightening) and soft engineering (flood warnings, floodplain zoning, river restoration) reduce flood risk.'],
  [r`\text{discharge (m}^3\text{/s)} = \text{cross-sectional area} \times \text{velocity}`], 'Read lag time from peak rainfall to peak discharge, not from the start of the rain.'],
['gg-coasts', 'Coastal processes, landforms & management', '', '', [
  'Destructive waves have a strong backwash and erode; constructive waves have a strong swash and build beaches.',
  'Erosional landforms: headlands and bays, wave-cut platforms, caves, arches, stacks and stumps.',
  'Longshore drift moves sediment along the coast in the direction of the prevailing wind, forming spits and bars.',
  'Management: sea walls, groynes, rock armour (hard); beach nourishment, dune regeneration, managed retreat (soft).'], [], 'Sequence the cave → arch → stack → stump formation and name the processes at each stage.'],
['gg-glacial', 'Glacial landscapes', 'AEO', '', [
  'Glaciers erode by plucking and abrasion, and carry material as moraine.',
  'Erosional landforms: corries, arêtes, pyramidal peaks, U-shaped (glacial) troughs, hanging valleys, truncated spurs and ribbon lakes.',
  'Depositional landforms: lateral, medial and terminal moraines, drumlins and erratics.',
  'Upland glaciated areas are used for farming, forestry, quarrying and tourism, which must be managed.'], [], 'A corrie forms by snow accumulating in a north-facing hollow, rotational slip, plucking of the back wall and abrasion of the floor.'],
]],
['The living world', [
['gg-ecosystems', 'Ecosystems & biomes', '', '', [
  'An ecosystem is a community of plants and animals and the non-living environment they interact with.',
  'Producers, consumers and decomposers are linked in food chains and food webs; a change to one part affects the others.',
  'Nutrients cycle between the biomass, litter and soil.',
  'Global biomes (tropical rainforest, desert, savanna, tundra, deciduous forest) are controlled mainly by climate.'], [], 'In a food-web question, trace the effect both up and down the web.'],
['gg-rainforests', 'Tropical rainforests', '', '', [
  'Hot (about 27 °C all year) and wet (over 2,000 mm of rain a year) with no real seasons.',
  'Layered structure: emergent, canopy, under-canopy, shrub layer and forest floor.',
  'Most nutrients are stored in the biomass; soils are thin and infertile once the forest is cleared.',
  'Deforestation (logging, farming, mining, roads) causes soil erosion, climate change and loss of biodiversity; sustainable management includes selective logging, ecotourism and debt reduction.'], [], 'Explain adaptations precisely: drip tips shed heavy rain; buttress roots support tall trees in shallow soil.'],
['gg-deserts', 'Hot deserts & desertification', 'AIC', '', [
  'Hot deserts receive less than 250 mm of rain a year, with very hot days and cold nights.',
  'Plants and animals are adapted to drought and heat (cacti store water; camels tolerate dehydration).',
  'Development opportunities include mineral extraction, energy, farming with irrigation and tourism.',
  'Desertification is land degradation at desert margins, caused by overgrazing, over-cultivation, removal of fuelwood and climate change.'], [], 'Give both human and climatic causes of desertification, and a named strategy to reduce it (e.g. stone lines, tree planting).'],
['gg-cold', 'Cold environments', 'A', '', [
  'Polar and tundra environments are very cold, with low precipitation and short growing seasons.',
  'Permafrost is ground that stays frozen for at least two years; the active layer above it thaws in summer.',
  'Plants are low-growing with shallow roots; animals have thick fur or fat and may migrate or hibernate.',
  'Fragile environments: development (oil, mining, tourism) must be managed to protect the permafrost and wildlife.'], [], 'Explain why buildings in permafrost areas are raised on piles: heat from the building would thaw the ground and make it subside.'],
]],
['Urban issues', [
['gg-urban', 'Urbanisation & megacities', '', '', [
  'Urbanisation is the increase in the proportion of people living in towns and cities.',
  'Since 2007 more than half the world\'s population has been urban; the UN projects about 68% by 2050.',
  'Urban growth is fastest in lower-income countries, through rural–urban migration and natural increase.',
  'A megacity has more than 10 million people; rapid growth brings informal settlements, congestion and pollution as well as opportunities.'], [], 'Use push factors (from the countryside) and pull factors (to the city) together to explain migration.'],
['gg-ukcities', 'UK cities: change, regeneration & sustainability', 'AEOW', '', [
  'UK cities have a CBD, an inner city, suburbs and a rural–urban fringe, each with different land uses.',
  'Deindustrialisation left derelict land in many inner cities; regeneration projects reuse it.',
  'Urban sprawl and counter-urbanisation put pressure on the rural–urban fringe; brownfield sites are preferred to greenfield sites.',
  'Sustainable cities save water and energy, recycle waste, provide green space and good public transport.'], [], 'For your case-study city, learn three specific facts: its population, one regeneration scheme and one transport scheme.'],
]],
['Development & economies', [
['gg-development', 'Measuring development & the development gap', '', '', [
  'Economic measures include GNI per head; social measures include life expectancy, literacy, infant mortality and birth rate.',
  'The Human Development Index (HDI) combines life expectancy, education and income (0 to 1).',
  'Causes of uneven development: physical (climate, hazards, landlocked), economic (trade, debt) and historical (colonialism).',
  'Strategies to reduce the gap: aid, fair trade, investment, debt relief, tourism, microfinance and industrial development.'], [], 'A single measure can mislead: GNI per head is an average and hides inequality.'],
['gg-population', 'Population change & the demographic transition model', '', '', [
  'Natural increase = birth rate − death rate (usually per 1,000 people per year).',
  'The demographic transition model (DTM) has five stages as countries develop; death rates fall before birth rates.',
  'Population pyramids show age and sex structure: wide-based in stage 2, narrower and taller in stages 4–5.',
  'Migration is driven by push and pull factors; it can be voluntary or forced.'],
  [r`\text{natural increase} = \text{birth rate} - \text{death rate}`], 'Explain why birth rates fall in stage 3: access to contraception, women in education and work, and lower infant mortality.'],
['gg-ukeconomy', 'The changing UK economy', 'AEOW', '', [
  'Employment sectors: primary (raw materials), secondary (manufacturing), tertiary (services), quaternary (research and IT).',
  'Since the 1960s UK manufacturing has declined (deindustrialisation) and services have grown to about 80% of jobs.',
  'Causes: globalisation, cheaper production abroad, mechanisation and government policy.',
  'The north–south divide: wages, health and life expectancy tend to be higher in the South East.'], [], 'Explain the Clark–Fisher model: as countries develop, employment shifts from primary to secondary to tertiary.'],
['gg-resources', 'Resource management: food, water & energy', '', '', [
  'Demand for food, water and energy is rising with population growth and economic development.',
  'Food and water insecurity occur when people cannot reliably obtain enough safe food or water.',
  'The UK\'s energy mix has shifted from coal towards gas and renewables; North Sea oil and gas are declining.',
  'Sustainable strategies include renewable energy, water transfer and conservation, and local food sourcing.'], [], 'Use the energy-mix data: you should be able to describe a trend and give a reason for it.'],
['gg-watercycle', 'The water cycle & drainage basins', '', '', [
  'The global water cycle is a closed system; a drainage basin is an open system with inputs and outputs.',
  'Input: precipitation. Stores: interception, surface storage, soil water, groundwater, the channel.',
  'Flows (transfers): infiltration, percolation, throughflow, groundwater flow and surface runoff (overland flow).',
  'Outputs: evaporation, transpiration and river discharge into the sea.'], [], 'Watersheds separate drainage basins; tributaries join at confluences; the river flows out at its mouth.'],
]],
['Skills & fieldwork', [
['gg-skills', 'Map skills, graphs & fieldwork', '', '', [
  'Four-figure grid references give a square; six-figure grid references give a point within it (eastings then northings).',
  'Scale converts map distance to real distance: on a 1:50,000 map, 2 cm = 1 km.',
  'Contours join points of equal height; close contours mean steep land.',
  'Fieldwork enquiries: question, data collection, presentation, analysis, conclusion and evaluation.'], [], 'Along the corridor and up the stairs: eastings first, then northings.'],
]],
] };
