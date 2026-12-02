const r = String.raw;
// [id, title, boards('' = all), flags, keyPoints, equations, tip]
// Boards: A AQA 8145 · E Edexcel 1HI0 · O OCR A/B · W Eduqas · I Edexcel IG 4HI1 · C Cambridge IGCSE 0470
// History specifications are built from options: your school chooses which of these units you study.
export default { id: 'history', name: 'History', units: [
['Medicine through time', [
['hi-med-medieval', 'Medieval medicine c1250–c1500', 'AEOW', '', [
  'Most people believed disease was caused by God, the stars (astrology) or an imbalance of the four humours.',
  'Hippocrates and Galen\'s ideas dominated; the Church supported Galen and controlled education.',
  'Treatments: prayer, bleeding, purging, herbal remedies and the theory of opposites.',
  'The Black Death (1348–49) killed perhaps a third to a half of England\'s population; people blamed miasma, God and the planets.'], [], 'Explain why ideas stayed the same: the Church, respect for ancient authority and no way of testing ideas.'],
['hi-med-renaissance', 'Renaissance medicine c1500–c1700', 'AEOW', '', [
  'Vesalius (1543) corrected Galen\'s anatomy through dissection; Harvey (1628) proved that blood circulates.',
  'The printing press spread new ideas; the Royal Society (1660) encouraged experiment.',
  'Treatment for ordinary people changed little: the Great Plague of 1665 was still blamed on miasma and God.',
  'Thomas Sydenham observed symptoms carefully and classified diseases.'], [], 'Separate understanding (which improved) from treatment (which barely changed) in this period.'],
['hi-med-industrial', 'Medicine in the 18th and 19th centuries', 'AEOWI', '', [
  'Jenner developed vaccination against smallpox (1796); it was made compulsory in 1853.',
  'Pasteur published germ theory (1861); Koch identified the bacteria causing specific diseases.',
  'Anaesthetics (chloroform, 1847) and antiseptics (Lister, carbolic acid, 1867) made surgery safer.',
  'John Snow linked cholera to a water pump (1854); the 1875 Public Health Act forced councils to provide clean water and sewers.'], [], 'Name the individual, the date, what they did and why it mattered: four parts to every factor answer.'],
['hi-med-modern', 'Modern medicine c1900–present', 'AEOWI', '', [
  'Magic bullets (Salvarsan 606, 1909) and antibiotics (Fleming 1928; Florey and Chain mass-produced penicillin in the 1940s).',
  'Technology: X-rays, blood transfusions, CT and MRI scans, keyhole surgery and transplants.',
  'The NHS (1948) gave free healthcare to everyone; government campaigns tackle smoking and obesity.',
  'The discovery of DNA (1953) led to genetic medicine and the Human Genome Project (2003).'], [], 'War, science, technology, government and individuals are the factors examiners expect you to weigh up.'],
]],
['Elizabethan England', [
['hi-eliz-govt', 'Elizabeth I: government & the religious settlement', 'AEOW', '', [
  'Elizabeth became queen in 1558, aged 25: unmarried, Protestant and seen by Catholics as illegitimate.',
  'She governed through the Privy Council (William Cecil), Parliament, lord lieutenants and justices of the peace.',
  'The 1559 religious settlement (Acts of Supremacy and Uniformity) made the Church of England Protestant but kept some Catholic features: a middle way.',
  'Puritans wanted more reform; Catholics remained loyal to the Pope; the Pope excommunicated Elizabeth in 1570.'], [], 'Explain the "middle way": Protestant doctrine, but bishops, vestments and some ceremonies were kept to calm Catholics.'],
['hi-eliz-threats', 'Plots, Mary, Queen of Scots & the Armada', 'AEOW', '', [
  'Mary, Queen of Scots fled to England in 1568 and became the focus of Catholic plots.',
  'Plots: the Revolt of the Northern Earls (1569), Ridolfi (1571), Throckmorton (1583) and Babington (1586); Walsingham\'s spy network uncovered them.',
  'Mary was executed in February 1587.',
  'The Spanish Armada (1588) was defeated by English fire ships at Calais, the Battle of Gravelines, storms and poor Spanish planning.'], [], 'Give multiple reasons for the Armada\'s defeat and judge which mattered most.'],
['hi-eliz-society', 'Elizabethan society: poverty, theatre & exploration', 'AEOW', '', [
  'Population growth, rising prices, enclosure and bad harvests increased poverty.',
  'The Poor Laws distinguished deserving from undeserving poor; the 1601 Act set a compulsory poor rate.',
  'The theatre flourished (the Globe, 1599; Shakespeare); Puritans opposed it.',
  'Drake circumnavigated the world (1577–80); Raleigh\'s colony at Roanoke (1585, 1587) failed.'], [], 'Link causes of poverty to the government\'s changing response.'],
]],
['Norman England', [
['hi-norman-conquest', '1066 & the Norman Conquest', 'AEO', '', [
  'Edward the Confessor died in January 1066 without an heir; Harold Godwinson was crowned.',
  'Claimants: Harold Godwinson, William of Normandy, Harald Hardrada (and Edgar Ætheling).',
  'Hardrada and Tostig won at Fulford but lost to Harold at Stamford Bridge (25 September 1066).',
  'William landed at Pevensey and won the Battle of Hastings (14 October 1066); he was crowned on Christmas Day.'], [], 'Explain why William won using several factors: Harold\'s tired army, the feigned retreat, William\'s leadership, cavalry and luck.'],
['hi-norman-control', 'Norman control: castles, feudalism, Domesday & the Church', 'AEO', '', [
  'Motte-and-bailey castles were built quickly to control towns and routes.',
  'The Harrying of the North (1069–70) brutally crushed rebellion.',
  'The feudal system: land granted in return for loyalty and military service; Anglo-Saxon earls were replaced by Normans.',
  'The Domesday Book (1086) recorded land and resources for tax; Lanfranc reformed the English Church.'], [], 'For "how did William control England", combine force (castles, harrying) with systems (feudalism, Domesday, the Church).'],
]],
['Germany 1918–1939', [
['hi-weimar', 'The Weimar Republic 1918–1929', '', '', [
  'Germany became a republic in November 1918; the new democracy signed the armistice and the Treaty of Versailles.',
  'Weaknesses: proportional representation, Article 48, and the "stab in the back" myth.',
  'Crises of 1919–23: the Spartacist revolt, the Kapp Putsch, the occupation of the Ruhr, hyperinflation and the Munich Putsch.',
  'Recovery under Stresemann (1923–29): the Rentenmark, the Dawes Plan (1924), Locarno (1925) and the League of Nations (1926).'], [], 'The "golden years" were built on American loans: explain why that made recovery fragile.'],
['hi-nazi-rise', 'Hitler\'s rise to power 1929–1934', '', '', [
  'The Wall Street Crash (1929) and the Depression left about 6 million Germans unemployed by 1932.',
  'Nazi support grew from 12 seats (1928) to 230 (July 1932), the largest party, through propaganda, the SA and promises.',
  'Hitler became Chancellor on 30 January 1933 through a deal with von Papen and Hindenburg.',
  'He consolidated power: the Reichstag Fire, the Enabling Act (March 1933), banning trade unions and parties, the Night of the Long Knives (June 1934) and becoming Führer (August 1934).'], [], 'Hitler did not win a majority: explain how a backroom deal made him Chancellor.'],
['hi-nazi-life', 'Life in Nazi Germany 1933–1939', '', '', [
  'Control: the SS, Gestapo, concentration camps, propaganda (Goebbels) and censorship.',
  'Young people: Hitler Youth and League of German Maidens; a Nazified curriculum.',
  'Women were encouraged to focus on Kinder, Küche, Kirche; workers were organised by the DAF and Strength Through Joy.',
  'Persecution of Jews escalated: the 1933 boycott, the Nuremberg Laws (1935) and Kristallnacht (November 1938).'], [], 'Use "control and consent": some Germans supported the regime because of jobs and stability, others were terrorised.'],
]],
['Russia 1894–1941', [
['hi-russia', 'Tsarism to revolution 1894–1924', 'AEIC', '', [
  'Nicholas II ruled as an autocrat over a vast, mainly peasant empire.',
  'The 1905 revolution (Bloody Sunday) forced the October Manifesto and a Duma, but the Tsar kept power.',
  'The First World War brought defeat, shortages and inflation; the February Revolution of 1917 ended Tsarism.',
  'The Bolsheviks seized power in October 1917, won the Civil War (1918–21) and Lenin introduced the NEP (1921).'], [], 'Explain why the Provisional Government failed: it continued the war and delayed land reform.'],
['hi-stalin', 'Stalin\'s USSR 1924–1941', 'AEIC', '', [
  'Stalin defeated Trotsky and other rivals to lead the USSR by 1928.',
  'Five-Year Plans (from 1928) rapidly expanded heavy industry.',
  'Collectivisation forced peasants onto collective farms; kulaks were persecuted and famine killed millions (1932–33).',
  'The purges and show trials (1936–38) removed opponents; propaganda built a cult of personality.'], [], 'Weigh the gains (industrial output) against the human cost (famine, the Gulag, purges).'],
]],
['The USA 1918–1974', [
['hi-usa-boom', 'The USA: boom, Depression & New Deal', 'AOWIC', '', [
  'The 1920s boom: mass production (Ford), hire purchase, advertising and republican laissez-faire policies.',
  'Not everyone shared it: farmers, Black Americans and many immigrants stayed poor; Prohibition (1920–33) fuelled organised crime.',
  'The Wall Street Crash (October 1929) led to the Great Depression: about a quarter of workers were unemployed by 1933.',
  'Roosevelt\'s New Deal (from 1933): the Alphabet Agencies, relief, recovery and reform.'], [], 'Explain both long-term causes of the Crash (over-production, unequal wealth) and short-term ones (speculation, buying on the margin).'],
['hi-civil-rights', 'Civil rights in the USA 1945–1974', 'AEWI', '', [
  'Segregation under "Jim Crow" laws in the South; Black Americans were often prevented from voting.',
  'Brown v. Board of Education (1954) ruled school segregation unconstitutional; Little Rock (1957) tested it.',
  'Peaceful protest: the Montgomery Bus Boycott (1955–56), sit-ins, Freedom Rides, Birmingham and the March on Washington (1963).',
  'The Civil Rights Act (1964) and the Voting Rights Act (1965); Black Power and Malcolm X offered a different approach.'], [], 'Assess the role of Martin Luther King against other factors: grassroots campaigners, the courts, the media and presidents.'],
]],
['International relations 1894–1991', [
['hi-ww1', 'The First World War: causes & course', 'AIC', '', [
  'Long-term causes: the alliance system (Triple Alliance, Triple Entente), militarism, imperialism and nationalism (MAIN).',
  'The assassination of Archduke Franz Ferdinand (28 June 1914) triggered the July Crisis.',
  'The Schlieffen Plan failed; the Western Front became trench warfare (the Somme, 1916; Verdun, 1916).',
  'The USA joined in 1917; Germany\'s Spring Offensive failed and the armistice was signed on 11 November 1918.'], [], 'Explain how the alliance system turned a Balkan crisis into a European war in five weeks.'],
['hi-interwar', 'Versailles, the League & the road to war', 'AOC', '', [
  'The Treaty of Versailles (1919): war guilt, reparations (£6.6 billion), territorial losses and military restrictions.',
  'The League of Nations had successes in the 1920s but failed in Manchuria (1931) and Abyssinia (1935).',
  'Hitler broke the treaty: rearmament, the Rhineland (1936), the Anschluss (1938), the Sudetenland (Munich, 1938).',
  'Appeasement ended when Germany invaded Poland (1 September 1939), after the Nazi–Soviet Pact.'], [], 'Weigh appeasement fairly: Britain was unready for war in 1938, but each success made Hitler bolder.'],
['hi-coldwar-origins', 'Origins of the Cold War 1941–1956', 'AEOIC', '', [
  'Wartime allies disagreed at Yalta and Potsdam (1945) over Germany and Eastern Europe.',
  'Soviet control spread across Eastern Europe; Churchill spoke of an "iron curtain" (1946).',
  'The Truman Doctrine and Marshall Plan (1947) aimed to contain communism.',
  'The Berlin Blockade and Airlift (1948–49) led to two German states and NATO (1949); the Warsaw Pact followed in 1955.'], [], 'Explain why the Grand Alliance broke down: ideology, mutual suspicion and the atomic bomb.'],
['hi-coldwar-crises', 'Cold War crises: Hungary, Berlin, Cuba & détente', 'AEOIC', '', [
  'The Soviet Union crushed the Hungarian Uprising (1956).',
  'The Berlin Wall (August 1961) stopped East Germans escaping to the West.',
  'The Cuban Missile Crisis (October 1962) brought the world close to nuclear war; Khrushchev removed the missiles and the USA secretly agreed to remove missiles from Turkey.',
  'Détente followed: the hotline (1963), the Test Ban Treaty (1963) and SALT 1 (1972).'], [], 'Know the 13 days of the Cuban crisis in order: it is a favourite narrative question.'],
]],
['Historical skills', [
['hi-sources', 'Sources, interpretations & exam skills', '', '', [
  'Analyse a source\'s content, provenance (who, when, why) and context.',
  'Usefulness depends on the question: even a biased source is useful as evidence of attitudes.',
  'Interpretations are historians\' views; they differ because of the evidence used, their focus and when they wrote.',
  'Explain-and-judge questions need a balanced argument, specific evidence and a supported conclusion.'], [], 'Every paragraph should make a point, back it with precise knowledge, and explain how it answers the question.'],
]],
] };
