// English Language interactive models: annotated text explorers (public-domain and original texts) and planners
import { clamp, lerp, fx, fill, dot, txt, line, path, ACC, INK, INK2, INK3, COL, panelCard } from './lib.js';
import { explorer } from './textx.js';
const M = {};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const box = (x, y, w, h, f = '#fff', st = 'var(--ink)', rx = 8, sw = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const wrap = (s, n) => { const o = []; let c = ''; String(s).split(' ').forEach((w) => { if ((c + ' ' + w).trim().length > n) { o.push(c); c = w; } else c = (c + ' ' + w).trim(); }); o.push(c); return o; };
const PURPLE = '#6a4fc9', PINK = '#c2417f', GREEN = '#0f9d74', ORANGE = '#e07a1f', BLUE = '#2f5bff';

M['el-retrieval'] = explorer({
  title: 'Explicit or implicit? · click the highlights',
  src: 'Charles Dickens, Hard Times (1854) · Coketown',
  cats: { exp: ['Explicit (stated)', BLUE], imp: ['Implicit (inferred)', PINK] },
  intro: 'Blue highlights are stated facts you could retrieve. Pink highlights need inference: click them to see what they suggest.',
  text: 'It was a town of [[exp|red brick|Stated directly: the buildings are brick.]], or of [[imp|brick that would have been red if the smoke and ashes had allowed it|Suggests heavy pollution: soot has blackened the town, so industry dominates.]]; but as matters stood, it was a town of unnatural red and black like the painted face of a savage. It was a town of [[exp|machinery and tall chimneys|Stated: there are machines and chimneys, so it is an industrial town.]], out of which [[imp|interminable serpents of smoke trailed themselves for ever and ever|"Interminable" and "for ever and ever" imply the pollution never stops; "serpents" suggests something sinister.]], and never got uncoiled. It had [[exp|a black canal in it|Stated: there is a canal, and it is black.]], and [[imp|a river that ran purple with ill-smelling dye|Implies factories dump waste into the river, so the environment is poisoned.]], and vast piles of building full of windows where there was [[imp|a rattling and a trembling all day long|Suggests relentless noise and work: the workers get no peace.]], and where [[imp|the piston of the steam-engine worked monotonously up and down, like the head of an elephant in a state of melancholy madness|Implies that the work is repetitive and dehumanising: even the machine seems driven mad by it.]].',
});

M['el-language'] = explorer({
  title: 'Language methods and effects · filter and click',
  src: 'Charles Dickens, Bleak House (1853) · opening',
  cats: { word: ['Word choice', BLUE], img: ['Imagery', PINK], sent: ['Sentence form', GREEN], snd: ['Sound', ORANGE] },
  intro: 'Choose a method in the Highlight menu, then click a phrase to see how it creates an effect.',
  text: '[[sent|London.|A one-word minor sentence: it sets the scene abruptly, like a heading or a stage direction.]] Michaelmas term lately over, and the Lord Chancellor sitting in Lincoln\'s Inn Hall. [[sent|Implacable November weather.|Another verbless sentence. "Implacable" (impossible to calm) makes the weather sound like a hostile force.]] As much mud in the streets as if [[img|the waters had but newly retired from the face of the earth|An allusion to Noah\'s flood in Genesis: London seems primeval and filthy, as if civilisation had barely begun.]]...\n\n[[word|Fog everywhere.|Repetition of "fog" begins here; the word becomes inescapable, just as the fog is.]] [[snd|Fog up the river|The repeated sound and pattern of "fog up... fog down" create a relentless rhythm.]], where it flows among green aits and meadows; [[snd|fog down the river|The parallel phrase completes the pattern: the fog is everywhere, up and down.]], where it [[img|rolls defiled|Personification: the fog moves like a living thing; "defiled" (made impure) suggests corruption, perhaps of the law courts too.]] among the tiers of shipping and the waterside pollutions of a great [[word|(and dirty)|A sarcastic aside in brackets: the narrator undercuts the city\'s greatness.]] city.',
});

const GE = [['the marsh country', 'wide shot: the whole landscape', 1.0], ['the churchyard', 'narrows to a single place', 0.78], ['the marshes', 'pans out over the flat wilderness', 0.66], ['the river', 'the low leaden line', 0.5], ['the sea', 'the distant savage lair', 0.4], ['Pip', 'close-up: the small bundle of shivers', 0.14], ['"Hold your noise!"', 'sudden shift: a terrible voice', 0.14]];
M['el-structure'] = {
  title: 'Structure: the camera in the opening of Great Expectations', view: [600, 400],
  steps: GE.map(([n]) => ({ label: n, short: n.replace(/"/g, ''), d: 2.4 })),
  draw: ({ step, t }) => {
    let s = fill(20, 30, 330, 210, '#e9eef3', 8) + fill(20, 30, 330, 40, '#c8d6e5', 8) + txt(185, 50, 'the sea', 11, INK2) + fill(20, 92, 330, 14, '#9fb3c8', 0) + txt(185, 99, 'the river (the low leaden line)', 10, '#fff') + fill(20, 120, 330, 70, '#d7d2b8', 0) + txt(70, 150, 'the marshes', 11, INK2);
    for (let i = 0; i < 7; i++) s += fill(220 + i * 15, 196 + (i % 2) * 5, 6, 16 - (i % 2) * 4, '#9a9582', 1);
    s += txt(268, 230, 'churchyard', 10.5, INK2) + dot(248, 222, 4, step >= 5 ? ORANGE : INK3) + txt(240, 222, 'Pip', 10, step >= 5 ? ORANGE : INK3, 'end', 700);
    const fr = [[20, 30, 330, 210], [205, 186, 110, 50], [20, 116, 330, 80], [20, 86, 330, 28], [20, 30, 330, 48], [230, 210, 36, 24], [222, 200, 54, 40]][step];
    s += box(fr[0], fr[1], fr[2], fr[3], 'none', step === 6 ? '#e5484d' : ACC, 4, 3);
    if (step === 6) s += txt(250, 190, '!', 22, '#e5484d', 'middle', 800);
    s += txt(20, 262, 'width of focus', 11, INK2, 'start', 700) + line(20, 370, 350, 370, INK3, 1.2);
    GE.forEach(([n, , w], i) => { const x = 40 + i * 48, y = 370 - w * 90; s += (i ? line(40 + (i - 1) * 48, 370 - GE[i - 1][2] * 90, x, y, i <= step ? ACC : '#d0d4dc', 2) : '') + dot(x, y, i === step ? 6 : 4, i <= step ? (i === 6 ? '#e5484d' : ACC) : '#d0d4dc'); });
    const [n, d] = GE[step];
    const why = ['Dickens begins with the setting, establishing a bleak, isolated place.', 'The focus narrows: the churchyard introduces death and Pip\'s dead family.', 'The view widens again, stressing emptiness: "dark flat wilderness".', 'Each layer moves further away: a list of clauses joined by "and that".', '"Savage lair" personifies the sea as a beast: the landscape is hostile.', 'The climax of the long sentence: the tiny, frightened child, named last.', 'A short line of dialogue breaks the calm: the turning point that hooks the reader.'][step];
    return s + panelCard(366, 30, 220, n, [d, '', ...wrap(why, 30)], { hi: 0, size: 12 }) + txt(476, 380, 'Charles Dickens, 1861 (public domain)', 10, INK3);
  },
};

M['el-evaluation'] = explorer({
  title: 'Evaluating a statement · supporting and complicating evidence',
  src: 'Mary Shelley, Frankenstein (1818) · Chapter 5',
  cats: { sup: ['Supports the statement', GREEN], comp: ['Complicates it', ORANGE] },
  intro: 'Statement: "In this part of the novel, the writer makes the moment of creation horrifying." Click the highlights to build a balanced evaluation.',
  text: 'It was on [[sup|a dreary night of November|Gothic setting: darkness and gloom create foreboding before anything happens.]] that I beheld [[comp|the accomplishment of my toils|Victor sounds proud: this is a moment of triumph, not only horror, which makes the reversal more shocking.]]. With [[sup|an anxiety that almost amounted to agony|Intense emotional language builds tension; the alliteration stresses his suffering.]], I collected the instruments of life around me, that I might [[comp|infuse a spark of being|An image of hope and creation: the scientific ambition is almost beautiful.]] into [[sup|the lifeless thing that lay at my feet|"Thing" dehumanises the creature, making it unsettling.]]. It was already one in the morning; [[sup|the rain pattered dismally against the panes|Pathetic fallacy: the dismal weather mirrors the dark event.]], and [[sup|my candle was nearly burnt out|The dying light symbolises fading hope and increases suspense.]], when, by the glimmer of the half-extinguished light, I saw [[sup|the dull yellow eye of the creature open|A horrifying close-up: "dull yellow" is sickly and unnatural.]]; it breathed hard, and [[comp|a convulsive motion agitated its limbs|Horror is mixed with pity: the creature seems to struggle, like a newborn.]].',
});

const SUMPTS = [['The town is blackened by smoke and ash', 1, 8], ['Chimneys pour out smoke without stopping', 1, 6], ['The canal is black', 1, 4], ['Factory dye pollutes the river', 1, 5], ['Dickens compares the town to a painted face', 0, 8], ['The buildings shake with constant noise', 1, 6], ['Work is repetitive and monotonous', 1, 5], ['The steam engine is like an elephant', 0, 7], ['The novel was published in 1854', 0, 6]];
M['el-summary'] = {
  title: 'Summary: how does the town affect its environment and people?', view: [600, 400], static: true,
  init: (S) => { S.st.on = SUMPTS.map(() => false); }, act: (S, a) => { S.st.on[+a] = !S.st.on[+a]; }, acts: SUMPTS.map((_, i) => String(i)),
  html: (S) => {
    const on = S.st.on || [], words = SUMPTS.reduce((a, p, i) => a + (on[i] ? p[2] : 0), 0), good = SUMPTS.filter((p, i) => on[i] && p[1]).length, bad = SUMPTS.filter((p, i) => on[i] && !p[1]).length, tot = SUMPTS.filter((p) => p[1]).length;
    const rows = SUMPTS.map(([t, ok], i) => `<div data-act="${i}" style="cursor:pointer;display:flex;gap:10px;align-items:center;padding:7px 10px;margin:0 0 6px;border-radius:8px;border:1px solid ${on[i] ? (ok ? GREEN : '#e5484d') : 'var(--line, #ddd)'};background:${on[i] ? (ok ? '#e6f5ef' : '#fdecec') : 'transparent'};font:400 14px/1.4 var(--sans)"><span style="width:18px;height:18px;border-radius:4px;border:1.5px solid ${INK2};display:inline-grid;place-items:center;font-size:12px">${on[i] ? '✓' : ''}</span>${esc(t)}</div>`).join('');
    const msg = !good && !bad ? 'Tick the points you would include. A summary keeps the main ideas and drops examples, imagery and irrelevant facts.' : bad ? `You have ${bad} point${bad > 1 ? 's' : ''} that ${bad > 1 ? 'are' : 'is'} not relevant: images and background facts are not main ideas for this focus.` : good === tot ? 'All the relevant points and nothing else. Now group them: pollution of air and water; noise and monotony for the workers.' : `${good} of ${tot} relevant points so far.`;
    return `<span class="src">Source: Hard Times (Coketown extract) · own-words points</span>${rows}<div class="note"><b>${words} words</b> selected. ${esc(msg)}</div>`;
  },
};

M['el-comparing'] = explorer({
  title: 'Comparing viewpoints · switch passage and filter',
  cats: { view: ['Viewpoint', PURPLE], meth: ['Method', ORANGE] },
  multi: [
    { label: 'A: Mayhew, 1851', src: 'Source A · Henry Mayhew, London Labour and the London Poor (1851)', intro: 'Mayhew interviewed street traders for a middle-class readership. Click to see his viewpoint and methods.', text: 'The little watercress girl who gave me the following statement, although [[meth|only eight years of age|A precise fact placed early: the age shocks the reader.]], [[view|had entirely lost all childish ways|Viewpoint: poverty has destroyed her childhood completely ("entirely").]], and was, indeed, in thoughts and manner, a woman. [[view|There was something cruelly pathetic|Mayhew openly states his pity and his sense of injustice ("cruelly").]] in hearing [[meth|this infant, so young that her features had scarcely formed themselves|Emotive description stressing how physically young she is.]], talking of [[meth|the bitterest struggles of life|A superlative that contrasts with her youth.]], with [[view|the calm earnestness of one who had endured them all|She seems resigned rather than angry: Mayhew presents her acceptance as tragic.]].' },
    { label: 'B: modern article', src: 'Source B · an original 21st-century article written for this site', intro: 'A modern article about a young carer. Compare its viewpoint and methods with Source A.', text: 'Every morning before school, [[meth|twelve-year-old Maya|An anecdote about a named individual: personal and relatable.]] makes breakfast, counts out her mum\'s tablets and checks the gas is off. [[meth|Charities estimate that there are hundreds of thousands of young carers in the UK.|A statistic broadens the anecdote into a national issue.]] Yet [[view|Maya still laughs at the same cartoons as her friends|Viewpoint: childhood survives alongside responsibility; the tone is hopeful.]]. [[view|What she needs is not pity, but support|The writer rejects pity (contrast with Mayhew) and argues for practical help.]]: [[meth|a teacher who notices, a club that welcomes her, a break|The rule of three lists concrete solutions, ending with a short, simple need.]].' },
  ],
});

M['el-19c'] = explorer({
  title: 'Reading a 19th-century text · vocabulary, syntax and attitude',
  src: 'Charles Dickens, Night Walks, in The Uncommercial Traveller (1860)',
  cats: { voc: ['Vocabulary', BLUE], syn: ['Sentence structure', GREEN], att: ['Attitude', PINK] },
  intro: 'Click the highlights for meanings of unfamiliar words, how the sentences are built and the attitude behind them.',
  text: '[[syn|Some years ago, a temporary inability to sleep, referable to a distressing impression, caused me to walk about the streets all night, for a series of several nights.|One long, balanced sentence with several clauses separated by commas; break it into chunks to understand it.]] [[voc|referable to|"Caused by" or "that could be traced to".]] [[voc|a distressing impression|An upsetting experience or feeling; Dickens keeps the cause private.]]\n\nIn the course of those nights, I finished my education in [[att|a fair amateur experience of houselessness|Ironic and gently humorous: Dickens, who had a home, calls himself an "amateur" at being homeless, but this also hints at real sympathy for those who were. "Houselessness" means being without shelter at night.]].',
});

const ARC = [['Exposition', 0.08, 0.2, 'Introduce one character and a setting quickly.', 'The ferry was the last of the day, and Lena was its only passenger.'], ['Rising action', 0.3, 0.45, 'Introduce a problem and build tension.', 'Halfway across, the engine coughed once and fell silent.'], ['Climax', 0.55, 0.88, 'The turning point: slow the pace and use the senses.', 'In the silence she heard it: water, lapping somewhere it should not be, inside the hull.'], ['Falling action', 0.75, 0.55, 'Show the consequences and the character\'s reaction.', 'She found the leak, pressed her coat into it and held on.'], ['Resolution', 0.93, 0.3, 'End with change: open, twist or cyclical.', 'At dawn the island appeared, exactly where it had always been, and Lena laughed for the first time in hours.']];
const CAM = [['Wide shot', 'Establish the whole scene.', 'The harbour lay flat and grey under a low sky.'], ['Zoom in', 'Pick out one striking detail.', 'A single red buoy nodded on the swell.'], ['Senses', 'Add sound, smell and touch.', 'Salt stung the air; ropes creaked against the posts.'], ['Shift in time', 'Move forward or back to show change.', 'By noon the fishermen had returned, and the quiet was gone.'], ['Return', 'Echo the opening for a cyclical ending.', 'And the red buoy kept nodding, as if nothing had happened.']];
M['el-descriptive'] = {
  title: 'Planning creative writing · click a stage', view: [600, 400], static: true,
  choose: [{ k: 'm', label: 'Plan', opts: [['n', 'Narrative arc'], ['d', 'Descriptive camera']] }],
  init: (S) => { S.st.s = 2; }, act: (S, a) => { S.st.s = +a; }, acts: ['0', '1', '2', '3', '4'], onChange: (S) => { S.st.s = S.v.m === 'n' ? 2 : 0; },
  draw: (S) => {
    const sel = S.st.s ?? 0; let s = '';
    if (S.v.m === 'd') {
      CAM.forEach(([n], i) => { const w = [520, 400, 300, 400, 520][i], x = 300 - w / 2, y = 30 + i * 46, on = i === sel; s += `<g data-act="${i}" style="cursor:pointer">` + box(x, y, w, 36, on ? PURPLE : '#fff', PURPLE, 18) + txt(300, y + 18, `${i + 1}. ${n}`, 13, on ? '#fff' : INK, 'middle', 700) + '</g>'; });
      const [n, d, e] = CAM[sel];
      return s + box(20, 270, 560, 110, '#fff', PURPLE, 10) + txt(36, 292, n + ': ' + d, 13, PURPLE, 'start', 700) + wrap('"' + e + '"', 70).map((l, i) => txt(36, 320 + i * 20, l, 14, INK, 'start', 500)).join('') + txt(576, 372, 'original example', 10, INK3, 'end');
    }
    const X = (q) => 40 + q * 520, Y = (q) => 250 - q * 200;
    s += line(40, 250, 560, 250, INK3, 1.2) + txt(30, 140, 'tension', 11, INK2, 'middle', 600) + path('M' + ARC.map(([, a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join(' L'), PURPLE, 3);
    ARC.forEach(([n, a, b], i) => { const on = i === sel; s += `<g data-act="${i}" style="cursor:pointer">` + dot(X(a), Y(b), on ? 10 : 7, on ? PURPLE : '#fff', PURPLE) + txt(X(a), Y(b) - 18, n, 12, on ? PURPLE : INK, 'middle', 700) + '</g>'; });
    const [n, , , d, e] = ARC[sel];
    return s + box(20, 270, 560, 110, '#fff', PURPLE, 10) + txt(36, 292, n + ': ' + d, 13, PURPLE, 'start', 700) + wrap('"' + e + '"', 70).map((l, i) => txt(36, 320 + i * 20, l, 14, INK, 'start', 500)).join('') + txt(576, 372, 'original example', 10, INK3, 'end');
  },
};

M['el-viewpoint'] = explorer({
  title: 'Persuasive devices in a speech · filter and click',
  src: 'An original speech to a school assembly, written for this site',
  cats: { addr: ['Direct address and pronouns', BLUE], rq: ['Rhetorical question', PURPLE], three: ['Rule of three', GREEN], ev: ['Evidence and anecdote', ORANGE], counter: ['Counter-argument', PINK] },
  intro: 'Topic: "Our school should switch off the lights for one hour every week." Click each device.',
  text: '[[addr|Good morning, everyone.|A greeting establishes the speech form and the audience.]] [[rq|How many of you walked past an empty classroom this morning with every light blazing?|Makes the audience picture something familiar and feel slightly guilty.]]\n\n[[ev|Last year our school spent more on electricity than on library books.|A striking fact (invented for this example) gives the argument authority.]] [[ev|When I stayed late on Tuesday, I counted fourteen rooms lit up for nobody.|A short anecdote makes the problem concrete and personal.]]\n\n[[counter|Some people say one hour will not make a difference.|The writer raises the opposing view fairly...]] [[counter|But habits begin with a single hour.|...and rebuts it with a short, confident sentence.]] [[three|It is cheaper, it is cleaner and it is kinder to the planet we will inherit.|The rule of three builds to the strongest, most emotive point.]]\n\n[[addr|So let us be the school that switches off first.|Inclusive "us" and a call to action end the speech memorably.]]',
});

const FORMS = { letter: ['Formal letter', ['your address and the date (top right)', 'recipient\'s address (left)', 'Dear Mr Khan or Dear Sir or Madam', 'clear paragraphs with topic sentences', 'Yours sincerely (named) or Yours faithfully (Sir or Madam)']], article: ['Article', ['headline (a pun or alliteration)', 'standfirst: a one-sentence summary', 'subheadings to break up the text', 'quotations or expert views', 'a closing line that leaves a thought']], speech: ['Speech', ['greeting to the audience', 'signposting: firstly, finally', 'direct address and rhetorical questions', 'repetition and the rule of three', 'a memorable ending and thanks']], leaflet: ['Leaflet', ['a clear title', 'subheadings for each section', 'bullet points for key information', 'an imperative call to action', 'where to find out more']], report: ['Report', ['title and To / From lines', 'introduction stating the purpose', 'headed sections with findings', 'impersonal, formal tone', 'numbered recommendations']], review: ['Review', ['title naming the thing reviewed', 'a hook and brief description', 'strengths and weaknesses', 'a personal, informed voice', 'a final verdict or rating']] };
const AUD = { formal: ['an adult in authority (headteacher, council, MP)', 'formal standard English; no contractions; polite, measured tone'], peers: ['students your age', 'standard English but lively: humour, direct address, relatable examples'], general: ['the general public', 'clear and accessible; explain specialist terms; neutral to warm tone'] };
M['el-forms'] = {
  title: 'Purpose, audience and form · pick a form and an audience', view: [600, 400], static: true,
  choose: [{ k: 'f', label: 'Form', opts: Object.entries(FORMS).map(([k, v]) => [k, v[0]]) }, { k: 'a', label: 'Audience', opts: [['formal', 'Authority'], ['peers', 'Peers'], ['general', 'Public']] }],
  draw: ({ v }) => {
    const [n, conv] = FORMS[v.f], [aw, reg] = AUD[v.a];
    let s = box(20, 24, 250, 352, '#fff', '#c9c4b6', 6, 1.2);
    const L = { letter: [[150, 40, 100, 8], [150, 54, 70, 8], [36, 84, 90, 8], [36, 112, 110, 9, 1], [36, 136, 218, 6], [36, 148, 218, 6], [36, 160, 180, 6], [36, 184, 218, 6], [36, 196, 218, 6], [36, 208, 150, 6], [36, 300, 100, 9, 1]], article: [[36, 40, 218, 18, 1], [36, 68, 200, 8], [36, 92, 218, 6], [36, 104, 218, 6], [36, 116, 180, 6], [36, 138, 120, 10, 1], [36, 158, 218, 6], [36, 170, 218, 6], [36, 192, 218, 24, 2], [36, 228, 218, 6]], speech: [[36, 40, 150, 10, 1], [36, 64, 218, 6], [36, 76, 200, 6], [36, 98, 218, 6], [36, 110, 218, 6], [36, 132, 218, 6], [36, 144, 160, 6], [36, 300, 140, 10, 1]], leaflet: [[36, 40, 218, 18, 1], [36, 72, 120, 10, 1], [48, 90, 180, 6], [48, 102, 180, 6], [48, 114, 160, 6], [36, 138, 120, 10, 1], [48, 156, 180, 6], [48, 168, 150, 6], [36, 300, 218, 22, 2]], report: [[36, 40, 160, 14, 1], [36, 62, 100, 7], [36, 74, 100, 7], [36, 98, 110, 10, 1], [36, 114, 218, 6], [36, 138, 110, 10, 1], [36, 154, 218, 6], [36, 166, 200, 6], [36, 190, 130, 10, 1], [48, 206, 180, 6], [48, 218, 180, 6]], review: [[36, 40, 200, 16, 1], [36, 64, 90, 10, 2], [36, 88, 218, 6], [36, 100, 218, 6], [36, 122, 218, 6], [36, 134, 200, 6], [36, 156, 218, 6], [36, 300, 150, 12, 1]] }[v.f];
    L.forEach(([x, y, w, h, k]) => (s += fill(x, y, w, h, k === 1 ? PURPLE : k === 2 ? '#e6e0f8' : '#d8dbe2', 3)));
    s += txt(145, 360, n + ' layout', 11, INK3);
    return s + panelCard(290, 24, 296, n + ' conventions', conv.flatMap((c) => wrap(c, 38).map((l, j) => (j ? '   ' : '✓ ') + l)), { size: 12 }) + panelCard(290, 232, 296, 'Register', [...wrap('for ' + aw, 40), ...wrap(reg, 40)], { hi: 0, size: 12 });
  },
};

M['el-spag'] = explorer({
  title: 'Sentence types and punctuation · click a sentence',
  src: 'Original sentences written for this site',
  cats: { simp: ['Simple', BLUE], comp: ['Compound', GREEN], cplx: ['Complex', PURPLE], minor: ['Minor', ORANGE] },
  intro: 'Click each sentence to see its type and how it is punctuated.',
  text: '[[simp|The storm arrived at midnight.|One main clause (subject "the storm", verb "arrived"): simple, direct and clear.]] [[comp|The windows rattled, and the lights flickered.|Two main clauses joined by a comma and the coordinating conjunction "and".]] [[cplx|Although she was tired, Amira stayed awake to watch.|A fronted subordinate clause ("Although she was tired") followed by a comma, then the main clause.]] [[minor|Thunder.|A minor sentence (no main verb) for sudden impact.]]\n\n[[cplx|The old oak, which had stood for a century, finally fell.|A relative clause, marked off by a pair of commas, adds extra information in the middle of the main clause.]] [[comp|It was late; the street was silent.|A semicolon joins two closely related main clauses. A comma here would be a comma splice.]] [[simp|She needed one thing: sleep.|A simple sentence; the colon introduces and emphasises the explanation.]] [[cplx|When the morning came, the town\'s roads were blocked with branches.|A subordinate clause of time, plus a possessive apostrophe ("the town\'s").]]',
});

M['el-spoken'] = {
  title: 'Planning a spoken presentation', view: [600, 400], dur: 6,
  sliders: [{ k: 'm', label: 'Length', min: 2, max: 10, step: 0.5, v: 4, unit: ' min' }, { k: 'w', label: 'Pace', min: 100, max: 180, step: 5, v: 140, unit: ' wpm' }],
  draw: ({ v }) => {
    const words = Math.round(v.m * v.w), secs = v.m * 60;
    const parts = [['Hook', 0.1, ORANGE], ['Point 1', 0.25, PURPLE], ['Point 2', 0.25, BLUE], ['Point 3', 0.25, GREEN], ['Conclusion', 0.15, PINK]];
    let s = txt(40, 40, `about ${words} words of script`, 20, INK, 'start', 700) + txt(40, 66, `${v.m} minutes at ${v.w} words per minute`, 12, INK2, 'start');
    let x = 40; parts.forEach(([n, f, c]) => { const w = f * 520; s += fill(x, 100, w - 3, 40, c, 6, 0.85) + txt(x + w / 2, 120, n, 12, '#fff', 'middle', 700) + txt(x + w / 2, 154, `${Math.round(f * secs)} s`, 10.5, INK2, 'middle', 600) + txt(x + w / 2, 168, `${Math.round(f * words)} words`, 10.5, INK3, 'middle', 500); x += w; });
    const pace = v.w < 120 ? 'slow: good for emphasis, but keep energy up' : v.w > 160 ? 'fast: the audience may struggle to follow' : 'a comfortable pace for most audiences';
    return s + panelCard(40, 196, 250, 'Pace check', [pace.split(':')[0], ...(pace.includes(':') ? wrap(pace.split(':')[1].trim(), 34) : [])], { size: 12 }) + panelCard(310, 196, 250, 'Then: questions', ['the audience asks questions', 'predict two or three', 'answer in full sentences', 'standard English throughout'], { size: 12 }) + txt(300, 372, 'AQA, Edexcel, OCR and Eduqas: endorsement graded Pass, Merit or Distinction', 10.5, INK3);
  },
};

export default M;
