// English Literature interactive models. Public-domain texts are quoted freely; An Inspector Calls (in copyright) uses only short phrases.
import { clamp, lerp, fx, fill, dot, txt, line, path, ACC, INK, INK2, INK3, COL, panelCard } from './lib.js';
import { explorer } from './textx.js';
const M = {};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const box = (x, y, w, h, f = '#fff', st = 'var(--ink)', rx = 8, sw = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const wrap = (s, n) => { const o = []; let c = ''; String(s).split(' ').forEach((w) => { if ((c + ' ' + w).trim().length > n) { o.push(c); c = w; } else c = (c + ' ' + w).trim(); }); o.push(c); return o; };
const WINE = '#9f1239', BLUE = '#2f5bff', GREEN = '#0f9d74', ORANGE = '#e07a1f', PURPLE = '#6a4fc9', GREY = '#6b7280';
const card = (x, y, w, h, col, head, body, n = 70, size = 12.5) => box(x, y, w, h, '#fff', col, 10) + txt(x + 14, y + 20, head, 13, col, 'start', 700) + wrap(body, n).slice(0, Math.floor((h - 34) / 17)).map((l, i) => txt(x + 14, y + 42 + i * 17, l, size, INK, 'start')).join('');

M['lit-macbeth'] = explorer({
  title: 'Macbeth · two key speeches', verse: true,
  cats: { img: ['Imagery', WINE], sup: ['Supernatural', PURPLE], form: ['Form and language', BLUE] },
  multi: [
    { label: 'Act 1 Scene 5', src: 'Lady Macbeth, alone, after reading Macbeth\'s letter', intro: 'Lady Macbeth calls on evil spirits to make her capable of murder. Click each highlight.', text: '[[img|The raven himself is hoarse|The raven, a bird of ill omen, is so exhausted from croaking that even nature seems to foretell Duncan\'s death.]]\nThat croaks the fatal entrance of Duncan\nUnder my battlements. [[sup|Come, you spirits\nThat tend on mortal thoughts|An invocation: she summons evil spirits, linking herself to the witches. A Jacobean audience would find this terrifying.]], [[form|unsex me here|A shocking imperative: she asks to lose her femininity, as if gentleness were a weakness.]],\nAnd fill me from the crown to the toe top-full\nOf [[form|direst cruelty|A superlative ("direst"): she wants to be completely filled with cruelty.]]! [[img|Make thick my blood|Thick blood could not carry remorse: she wants to block feeling physically.]];\nStop up th\' access and passage to remorse,\nThat no [[form|compunctious visitings of nature|"Compunctious" means feeling guilt: she fears natural conscience, which will later destroy her.]]\nShake my fell purpose, nor keep peace between\nTh\' effect and it!' },
    { label: 'Act 2 Scene 1', src: 'Macbeth, alone, before murdering Duncan', intro: 'Macbeth sees a dagger floating before him. Is it supernatural or a hallucination?', text: '[[form|Is this a dagger which I see before me,|The soliloquy opens with a question: Macbeth is uncertain and disturbed.]]\n[[img|The handle toward my hand|The dagger seems to offer itself to him, as if fate is leading him to murder.]]? [[form|Come, let me clutch thee.|A short imperative sentence: he tries to grasp it, showing his eagerness as well as fear.]]\nI have thee not, and yet I see thee still.\nArt thou not, [[sup|fatal vision|"Fatal" means deadly and fated: the vision may be supernatural.]], sensible\nTo feeling as to sight? or art thou but\n[[sup|A dagger of the mind, a false creation|He suggests it may be a hallucination: ambiguity about the supernatural runs through the play.]],\nProceeding from [[img|the heat-oppressed brain|His mind is feverish with guilt and ambition.]]?' },
  ],
});

M['lit-romeo'] = explorer({
  title: 'Romeo and Juliet · the Prologue (a sonnet)', verse: true,
  src: 'The Chorus, Prologue', intro: 'The Prologue is a Shakespearean sonnet that gives away the ending. Click each highlight.',
  cats: { fate: ['Fate', PURPLE], conf: ['Conflict', WINE], love: ['Love and death', ORANGE], form: ['Form', BLUE] },
  text: 'Two households, both alike in dignity,\nIn fair Verona, where we lay our scene,\nFrom [[conf|ancient grudge break to new mutiny|The feud is old ("ancient") but erupts again: conflict is inherited.]],\nWhere [[conf|civil blood makes civil hands unclean|Repetition of "civil": citizens kill citizens, so violence stains the whole city.]].\nFrom forth the fatal loins of these two foes\nA pair of [[fate|star-cross\'d lovers|Their love is doomed by the stars: an Elizabethan audience believed in astrology and fate.]] take their life;\nWhose misadventur\'d piteous overthrows\nDoth with their death bury their parents\' strife.\nThe fearful passage of their [[love|death-mark\'d love|Love and death are fused: their love is marked for death from the start.]],\nAnd the continuance of their parents\' rage,\nWhich, but their children\'s end, nought could remove,\nIs now [[form|the two hours\' traffic of our stage|The Chorus reminds the audience that this is a play: dramatic irony begins.]];\n[[form|The which if you with patient ears attend,\nWhat here shall miss, our toil shall strive to mend.|The rhyming couplet ends the sonnet, the traditional form for love poetry, fitting a tragic love story.]]',
});

const STAVE = [['Stave 1', 'Marley\'s Ghost', 0.08, '"solitary as an oyster"', 'Scrooge is cold and isolated; he refuses charity and wishes the poor would die to "decrease the surplus population".'], ['Stave 2', 'Christmas Past', 0.3, '"Another idol has displaced me"', 'Memories of his lonely childhood, Fezziwig\'s kindness and Belle soften him; he begins to feel regret.'], ['Stave 3', 'Christmas Present', 0.55, '"This boy is Ignorance. This girl is Want."', 'He sees the Cratchits\' love and Tiny Tim\'s frailty; his own words are thrown back at him.'], ['Stave 4', 'Christmas Yet to Come', 0.8, '"I am not the man I was."', 'He sees his unmourned death and his grave; he begs for a chance to change.'], ['Stave 5', 'The End of It', 0.98, '"I will honour Christmas in my heart"', 'Transformed: he raises Bob\'s salary, helps Tiny Tim and joins Fred\'s party.']];
M['lit-carol'] = {
  title: 'A Christmas Carol · Scrooge\'s transformation', view: [600, 400],
  steps: STAVE.map(([s, n]) => ({ label: s + ': ' + n, short: s, d: 3 })),
  draw: ({ step, t }) => {
    let s = txt(40, 30, 'generosity and warmth', 11, INK2, 'start', 700) + line(40, 230, 560, 230, INK3, 1.2) + line(40, 40, 40, 230, INK3, 1.2);
    const X = (i) => 90 + i * 110, Y = (q) => 225 - q * 180;
    s += path('M' + STAVE.map((x, i) => `${X(i)} ${Y(x[2]).toFixed(1)}`).join(' L'), '#e3c9cf', 2.4, 'none', 'stroke-dasharray="5 4"');
    s += path('M' + STAVE.slice(0, step + 1).map((x, i) => `${X(i)} ${Y(x[2]).toFixed(1)}`).join(' L'), WINE, 3.2);
    STAVE.forEach(([st, n, q], i) => (s += dot(X(i), Y(q), i === step ? 8 : 5, i <= step ? WINE : '#e3c9cf', '#fff') + txt(X(i), 246, st, 11.5, i === step ? WINE : INK2, 'middle', 700) + txt(X(i), 262, n, 10, INK3)));
    const [st, n, , qu, d] = STAVE[step];
    return s + card(20, 282, 560, 100, WINE, `${st} · ${n} · ${qu}`, d, 88);
  },
};

M['lit-jekyll'] = explorer({
  title: 'Jekyll and Hyde · presenting duality',
  cats: { hyde: ['Hyde as other', WINE], dual: ['Duality', PURPLE], form: ['Language and form', BLUE] },
  multi: [
    { label: 'Hyde described', src: 'Chapter 2, Search for Mr Hyde · Utterson\'s view', intro: 'Utterson tries to describe Hyde after meeting him. Click each highlight.', text: 'Mr. Hyde was [[hyde|pale and dwarfish|Hyde is physically small and unhealthy: perhaps because Jekyll\'s evil side has been less exercised, or to suggest something less than human.]], he gave [[hyde|an impression of deformity without any nameable malformation|Hyde is impossible to describe precisely: his evil is felt rather than seen, which makes it more frightening.]], he had a displeasing smile, he had borne himself to the lawyer with [[form|a sort of murderous mixture of timidity and boldness|Alliteration of "m" and the contradictory pairing suggest an unstable, dangerous character.]], and he spoke with a husky, whispering and somewhat broken voice.' },
    { label: 'Jekyll\'s statement', src: 'Chapter 10, Henry Jekyll\'s Full Statement of the Case', intro: 'Jekyll explains the idea behind his experiment. Click each highlight.', text: 'With every day, and from both sides of my intelligence, [[dual|the moral and the intellectual|Even his mind is divided into two sides.]], I thus drew steadily nearer to that truth, by whose partial discovery I have been doomed to [[form|such a dreadful shipwreck|A metaphor of disaster: his discovery has destroyed him.]]: that [[dual|man is not truly one, but truly two|The novella\'s central idea: everyone has a respectable side and a hidden, darker side.]].' },
  ],
});

const PIP = [['The forge, Kent', 120, 190, 'First stage', 'Pip helps the convict on the marshes and is made ashamed of his home by Estella.', '"a common labouring-boy"'], ['Satis House', 220, 120, 'First stage', 'Miss Havisham\'s stopped clocks and Estella\'s scorn give Pip his ambition to be a gentleman.', '"He calls the knaves, Jacks, this boy!"'], ['London', 380, 110, 'Second stage', 'Pip lives as a gentleman, falls into debt and is embarrassed by Joe\'s visit.', '"life is made of ever so many partings welded together"'], ['Magwitch returns', 470, 200, 'Third stage', 'The convict reveals that he is the benefactor; Pip\'s illusions collapse.', '"I\'ve made a gentleman on you!"'], ['Home and humility', 300, 250, 'Third stage', 'Joe nurses Pip through his illness; Pip learns that loyalty and kindness make a true gentleman.', 'Pip realises Joe\'s worth']];
M['lit-greatexp'] = {
  title: 'Great Expectations · Pip\'s journey · click a place', view: [600, 400], static: true,
  init: (S) => { S.st.p = 0; }, act: (S, a) => { S.st.p = +a; }, acts: PIP.map((_, i) => String(i)),
  draw: (S) => {
    const sel = S.st.p ?? 0; let s = fill(20, 30, 560, 250, '#f4efe2', 10) + fill(20, 30, 290, 250, '#e9eef3', 10, 0.6) + txt(165, 50, 'Kent', 12, INK3, 'middle', 700) + txt(445, 50, 'London', 12, INK3, 'middle', 700);
    s += path('M' + PIP.map(([, x, y]) => `${x} ${y}`).join(' L'), WINE, 2.4, 'none', 'stroke-dasharray="6 4"');
    PIP.forEach(([n, x, y, st], i) => (s += `<g data-act="${i}" style="cursor:pointer">` + dot(x, y, i === sel ? 11 : 8, i === sel ? WINE : '#fff', WINE) + txt(x, y - 20, n, 12, INK, 'middle', 700) + txt(x, y + 24, st, 10, INK3) + '</g>'));
    const [n, , , st, d, q] = PIP[sel];
    return s + card(20, 292, 560, 92, WINE, `${n} · ${st}`, d + ' ' + q, 88);
  },
};

const FRAME = [['Walton\'s letters', 'Robert Walton writes to his sister Margaret from the Arctic.', 'He shares Victor\'s ambition; Victor\'s story is a warning to him. In the end he turns back.', BLUE], ['Victor\'s narrative', 'Victor tells Walton his life story.', 'An unreliable, self-pitying narrator: he presents himself as a victim and rarely admits responsibility.', WINE], ['The Creature\'s story', 'At the centre, the Creature tells Victor what happened to him.', '"I was benevolent and good; misery made me a fiend." Placing his voice at the heart of the novel creates sympathy.', GREEN]];
M['lit-frankenstein'] = {
  title: 'Frankenstein · a frame narrative · click a layer', view: [600, 400], static: true,
  init: (S) => { S.st.l = 2; }, act: (S, a) => { S.st.l = +a; }, acts: ['0', '1', '2'],
  draw: (S) => {
    const sel = S.st.l ?? 2; let s = '';
    FRAME.forEach(([n, , , c], i) => { const w = 300 - i * 90, h = 250 - i * 70, x = 170 - w / 2, y = 150 - h / 2 + 10; s += `<g data-act="${i}" style="cursor:pointer">` + box(x, y, w, h, i === sel ? c : '#fff', c, 14, i === sel ? 2.6 : 1.6) + txt(170, y + 18, n, 12.5, i === sel ? '#fff' : c, 'middle', 700) + '</g>'; });
    const [n, a, b, c] = FRAME[sel];
    return s + box(340, 30, 246, 250, '#fff', c, 10) + txt(354, 52, n, 13.5, c, 'start', 700) + [...wrap(a, 34), '', ...wrap(b, 34)].map((l, i) => txt(354, 76 + i * 18, l, 12.5, INK, 'start')).join('') + txt(300, 320, 'Shelley nests the stories: we hear the Creature only through Victor, and Victor only through Walton.', 11.5, INK2, 'middle', 600) + txt(300, 340, 'Ask how each narrator shapes our sympathy.', 11.5, INK2, 'middle', 600);
  },
};

const COUPLES = [['Elizabeth and Darcy', 0.9, 0.95, 'Love and respect, after both overcome pride and prejudice; also wealth (Pemberley). Austen\'s ideal.'], ['Jane and Bingley', 0.85, 0.8, 'Sincere, gentle love; nearly separated by Darcy\'s interference and the Bennets\' low connections.'], ['Charlotte and Collins', 0.12, 0.7, 'A practical match for security: "I am not romantic, you know." Austen shows why women had little choice.'], ['Lydia and Wickham', 0.35, 0.1, 'Impulsive passion and an elopement; saved from disgrace only by Darcy\'s money.'], ['Mr and Mrs Bennet', 0.2, 0.45, 'A marriage based on early attraction that became mockery and irritation: a warning.']];
M['lit-pride'] = {
  title: 'Pride and Prejudice · comparing marriages · click a couple', view: [600, 400], static: true,
  init: (S) => { S.st.c = 0; }, act: (S, a) => { S.st.c = +a; }, acts: COUPLES.map((_, i) => String(i)),
  draw: (S) => {
    const sel = S.st.c ?? 0, X = (q) => 60 + q * 320, Y = (q) => 260 - q * 220;
    let s = line(60, 260, 390, 260, INK2, 1.4) + line(60, 40, 60, 260, INK2, 1.4) + txt(225, 284, 'love and compatibility →', 11.5, INK2, 'middle', 600) + `<text x="34" y="150" transform="rotate(-90 34 150)" text-anchor="middle" style="font:600 11.5px var(--sans);fill:${INK2}">security and money →</text>`;
    COUPLES.forEach(([n, a, b], i) => (s += `<g data-act="${i}" style="cursor:pointer">` + dot(X(a), Y(b), i === sel ? 10 : 7, i === sel ? WINE : '#fff', WINE) + txt(X(a) + (a > 0.7 ? -14 : 14), Y(b) + 4, n, 11.5, INK, a > 0.7 ? 'end' : 'start', 700) + '</g>'));
    const [n, , , d] = COUPLES[sel];
    return s + box(410, 40, 176, 220, '#fff', WINE, 10) + txt(424, 62, n, 12.5, WINE, 'start', 700) + wrap(d, 26).map((l, i) => txt(424, 86 + i * 17, l, 12, INK, 'start')).join('') + txt(300, 320, '"It is a truth universally acknowledged, that a single man in possession', 12, INK2, 'middle', 500) + txt(300, 338, 'of a good fortune, must be in want of a wife." (Chapter 1: ironic)', 12, INK2, 'middle', 500) + txt(300, 370, 'positions are an interpretation for revision', 10, INK3);
  },
};

const JANE = [['Gateshead', 'childhood', 'Oppression and injustice: Jane rebels against the Reeds and is locked in the red-room.', '"Unjust! unjust!" said my reason'], ['Lowood', 'school', 'Hardship and Brocklehurst\'s hypocrisy; Helen Burns teaches patience and faith.', 'Helen: endurance and forgiveness'], ['Thornfield', 'love', 'Jane falls in love with Rochester; the secret of Bertha forces her to choose conscience over love.', '"I am no bird; and no net ensnares me"'], ['Moor House', 'independence', 'Jane finds family and money, but refuses St John\'s loveless proposal.', 'duty without love is rejected'], ['Ferndean', 'equality', 'Jane returns as an equal to the blinded, humbled Rochester.', '"Reader, I married him."']];
M['lit-janeeyre'] = {
  title: 'Jane Eyre · five settings · click a setting', view: [600, 400], static: true,
  init: (S) => { S.st.p = 2; }, act: (S, a) => { S.st.p = +a; }, acts: JANE.map((_, i) => String(i)),
  draw: (S) => {
    const sel = S.st.p ?? 2; let s = path('M60 170 C 150 80, 200 260, 300 170 S 450 80, 540 170', '#e3c9cf', 4);
    JANE.forEach(([n, st], i) => { const x = 60 + i * 120, y = 170 + [0, 20, -10, 10, 0][i]; s += `<g data-act="${i}" style="cursor:pointer">` + dot(x, y, i === sel ? 14 : 10, i === sel ? WINE : '#fff', WINE) + txt(x, y - 30, n, 13, INK, 'middle', 700) + txt(x, y + 32, st, 11, INK3) + '</g>'; });
    const [n, st, d, q] = JANE[sel];
    return s + txt(300, 60, 'each place marks a stage in Jane\'s growth', 12, INK2, 'middle', 600) + card(20, 262, 560, 120, WINE, `${n} · ${st}`, d + ' ' + q, 86, 13);
  },
};

const CLUES = [['A pearl each year', 'Mary Morstan has received a pearl every year: someone feels they owe her.'], ['Sholto\'s secret', 'Thaddeus reveals his father hid the Agra treasure and Captain Morstan died at his house.'], ['Locked room murder', 'Bartholomew is dead with a poisoned dart; a wooden-legged man\'s print and tiny footprints.'], ['Creosote trail', 'One man trod in creosote; Toby the dog follows the scent to the river.'], ['The Aurora', 'The Irregulars search the river for a steam launch; Holmes disguises himself to find it.'], ['River chase', 'The police launch chases the Aurora down the Thames; Tonga is shot, Small captured.'], ['The sign of four', 'Small\'s confession links the crime to the Agra fort in 1857 and four men\'s pact.']];
M['lit-signoffour'] = {
  title: 'The Sign of Four · the chain of deduction', view: [600, 400],
  steps: CLUES.map(([n]) => ({ label: n, short: n, d: 3 })),
  draw: ({ step }) => {
    let s = '';
    CLUES.forEach(([n], i) => { const x = 50 + i * 83, y = 110 + (i % 2 ? 40 : 0), on = i <= step; s += (i ? line(50 + (i - 1) * 83, 110 + ((i - 1) % 2 ? 40 : 0), x, y, on ? WINE : '#e3c9cf', 2.4) : '') + dot(x, y, i === step ? 11 : 8, on ? WINE : '#fff', WINE) + txt(x, y + (i % 2 ? 28 : -24), n.length > 16 ? n.slice(0, 15) + '…' : n, 10.5, on ? INK : INK3, 'middle', 700); });
    const [n, d] = CLUES[step];
    return s + txt(300, 40, '"when you have eliminated the impossible, whatever remains, however improbable,', 11.5, INK2, 'middle', 500) + txt(300, 56, 'must be the truth" (Holmes, Chapter 6)', 11.5, INK2, 'middle', 500) + card(20, 220, 560, 100, WINE, `${step + 1}. ${n}`, d, 88, 13) + txt(300, 350, 'Watson narrates, so the reader, like Watson, follows the clues a step behind Holmes.', 11.5, INK3);
  },
};

const BIRL = [['Mr Birling', 'Sept 1910', 'sacks Eva after she leads a strike for higher wages', 'no', 'insists he did his duty; most worried about scandal'], ['Sheila', 'Jan 1911', 'has her dismissed from Milwards out of jealousy', 'yes', 'feels real guilt and challenges her parents'], ['Gerald', 'Mar–Sept 1911', 'keeps her as his mistress (as Daisy Renton), then ends it', 'partly', 'moved at first, then relieved when the Inspector seems a hoax'], ['Eric', 'Nov 1911', 'gets her pregnant and steals money to support her', 'yes', 'accepts responsibility and turns on his father'], ['Mrs Birling', 'spring 1912', 'persuades her charity committee to refuse Eva help', 'no', 'blames the father of the child, not realising it is Eric']];
M['lit-inspector'] = {
  title: 'An Inspector Calls · the chain of responsibility · click a character', view: [600, 400], static: true,
  init: (S) => { S.st.c = 0; }, act: (S, a) => { S.st.c = +a; }, acts: BIRL.map((_, i) => String(i)),
  draw: (S) => {
    const sel = S.st.c ?? 0; let s = line(40, 120, 560, 120, INK3, 1.4);
    BIRL.forEach(([n, d, , ch], i) => { const x = 70 + i * 115, c = ch === 'yes' ? GREEN : ch === 'no' ? WINE : ORANGE; s += `<g data-act="${i}" style="cursor:pointer">` + box(x - 50, 60, 100, 34, i === sel ? c : '#fff', c, 17) + txt(x, 77, n, 12, i === sel ? '#fff' : INK, 'middle', 700) + line(x, 94, x, 120, c, 1.6) + dot(x, 120, 5, c) + txt(x, 140, d, 10.5, INK3) + '</g>'; });
    s += txt(560, 108, 'Eva\'s death →', 11, WINE, 'end', 700);
    const [n, , act, ch, resp] = BIRL[sel], c = ch === 'yes' ? GREEN : ch === 'no' ? WINE : ORANGE;
    return s + box(20, 170, 560, 120, '#fff', c, 10) + txt(34, 192, n, 14, c, 'start', 700) + txt(34, 218, 'what they did: ' + act, 12.5, INK, 'start') + txt(34, 240, 'after the Inspector: ' + resp, 12.5, INK, 'start') + txt(34, 266, ch === 'yes' ? 'changes: learns social responsibility' : ch === 'no' ? 'does not change' : 'changes only partly', 12.5, c, 'start', 700) + txt(300, 318, 'green = changes · orange = partly · red = refuses', 11, INK2, 'middle', 600) + txt(300, 340, 'Priestley contrasts the young, who can change, with the old, who will not.', 11.5, INK2, 'middle', 600) + txt(300, 372, 'summary written for this site; the play is in copyright', 10, INK3);
  },
};

M['lit-power'] = explorer({
  title: 'Poetry: power and conflict · filter and click', verse: true,
  cats: { img: ['Imagery', WINE], snd: ['Sound', ORANGE], str: ['Form and structure', BLUE], pow: ['Power', PURPLE] },
  multi: [
    { label: 'Ozymandias', src: 'Percy Bysshe Shelley, Ozymandias (1818)', intro: 'A sonnet about the ruined statue of a tyrant. Click each highlight.', text: '[[str|I met a traveller from an antique land,|A frame: the story is second-hand, which distances us from the long-dead king.]]\nWho said—“Two [[img|vast and trunkless legs of stone|The statue is broken: only fragments of the king\'s power remain.]]\nStand in the desert. . . . Near them, on the sand,\nHalf sunk a [[img|shattered visage|"Shattered" shows the destruction of his image and power.]] lies, whose frown,\nAnd wrinkled lip, and [[pow|sneer of cold command|The sculptor captured the king\'s arrogance and cruelty.]],\nTell that its sculptor well those passions read\nWhich yet survive, stamped on these lifeless things,\nThe hand that mocked them, and the heart that fed;\nAnd on the pedestal, these words appear:\n[[pow|My name is Ozymandias, King of Kings;\nLook on my Works, ye Mighty, and despair!|A boastful imperative, now ironic: there are no works left to look on.]]\n[[str|Nothing beside remains.|A short sentence after the boast: the volta-like turn that undercuts his pride.]] Round the decay\nOf that colossal Wreck, [[snd|boundless and bare|Alliteration stresses the empty desert.]]\n[[snd|The lone and level sands stretch far away|Long vowels and alliteration slow the final line: time and nature outlast human power.]].”' },
    { label: 'London', src: 'William Blake, London (1794), stanzas 1 and 2', intro: 'A speaker walks through London and sees suffering everywhere. Click each highlight.', text: 'I wander thro\' each [[pow|charter\'d street|"Charter\'d" means owned and controlled: even the streets belong to the powerful.]],\nNear where [[pow|the charter\'d Thames|Repetition: even the river, a natural force, is controlled.]] does flow.\nAnd mark in every face I meet\n[[snd|Marks of weakness, marks of woe|Alliteration and repetition of "marks": suffering is stamped on everyone.]].\n\n[[str|In every cry of every Man,\nIn every Infants cry of fear,|Anaphora of "every": the misery is universal and relentless.]]\nIn every voice: in every ban,\n[[img|The mind-forg\'d manacles|A metaphor: people are chained by ideas and fear, as well as by those in power.]] I hear' },
  ],
});

M['lit-love'] = explorer({
  title: 'Poetry: love and relationships · filter and click', verse: true,
  cats: { nat: ['Nature imagery', GREEN], arg: ['Argument and persuasion', WINE], str: ['Form and structure', BLUE] },
  multi: [
    { label: 'Love\'s Philosophy', src: 'Percy Bysshe Shelley, Love\'s Philosophy (1819)', intro: 'The speaker argues from nature that his beloved should kiss him. Click each highlight.', text: '[[nat|The fountains mingle with the river\nAnd the rivers with the ocean,|Natural things join together; the speaker uses this as evidence for his argument.]]\nThe winds of heaven mix for ever\nWith a sweet emotion;\n[[arg|Nothing in the world is single;|A sweeping claim, presented as a universal law.]]\nAll things by a law divine\nIn one spirit meet and mingle.\n[[arg|Why not I with thine?—|A rhetorical question ends the stanza: the dash suggests hesitation or frustration.]]\n\n[[nat|See the mountains kiss high heaven|Personification: even mountains seem to kiss.]]\nAnd the waves clasp one another;\nNo sister-flower would be forgiven\nIf it disdained its brother;\nAnd the sunlight clasps the earth\nAnd the moonbeams kiss the sea:\n[[str|What is all this sweet work worth\nIf thou kiss not me?|The final line is shorter: the argument collapses into a plea, suggesting the love is unrequited.]]' },
    { label: 'Sonnet 43', src: 'Elizabeth Barrett Browning, Sonnet 43 (1850), lines 1 to 4', intro: 'A Petrarchan sonnet listing the ways the speaker loves. Click each highlight.', text: '[[arg|How do I love thee? Let me count the ways.|A question answered by a list: the poem is structured like a sincere argument.]]\n[[str|I love thee|Anaphora begins: "I love thee" is repeated through the poem.]] to [[nat|the depth and breadth and height|Love is measured like space: it is vast, three-dimensional, limitless.]]\nMy soul can reach, when feeling out of sight\nFor [[arg|the ends of being and ideal grace|Spiritual, religious language: her love is almost holy.]].' },
  ],
});

const POEMS = { s18: ['Sonnet 18', 'William Shakespeare (1609)', [['Shall I compare thee to a summer\'s day?', 'a'], ['Thou art more lovely and more temperate:', 'b'], ['Rough winds do shake the darling buds of May,', 'a'], ['And summer\'s lease hath all too short a date;', 'b'], ['Sometime too hot the eye of heaven shines,', 'c'], ['And often is his gold complexion dimm\'d;', 'd'], ['And every fair from fair sometime declines,', 'c'], ['By chance or nature\'s changing course untrimm\'d;', 'd'], ['But thy eternal summer shall not fade,', 'e', 'volta'], ['Nor lose possession of that fair thou ow\'st;', 'f'], ['Nor shall Death brag thou wander\'st in his shade,', 'e'], ['When in eternal lines to time thou grow\'st:', 'f'], ['So long as men can breathe or eyes can see,', 'g', 'couplet'], ['So long lives this, and this gives life to thee.', 'g']], 'A Shakespearean sonnet: three quatrains and a couplet (ABAB CDCD EFEF GG) in iambic pentameter. The volta at line 9 ("But") turns from summer\'s flaws to the beloved\'s eternal beauty; the couplet claims the poem itself will make them immortal.'], eagle: ['The Eagle', 'Alfred, Lord Tennyson (1851)', [['He clasps the crag with crooked hands;', 'a'], ['Close to the sun in lonely lands,', 'a'], ['Ring\'d with the azure world, he stands.', 'a'], ['The wrinkled sea beneath him crawls;', 'b', 'stanza 2'], ['He watches from his mountain walls,', 'b'], ['And like a thunderbolt he falls.', 'b']], 'Two tercets, each with a single rhyme (AAA BBB), in iambic tetrameter. The first stanza shows the eagle still and powerful; the second turns to movement, ending with the sudden simile "like a thunderbolt".'] };
const RC = { a: '#2f5bff', b: '#e07a1f', c: '#0f9d74', d: '#c2417f', e: '#6a4fc9', f: '#b7791f', g: '#9f1239' };
M['lit-unseen'] = {
  title: 'Form, rhyme and metre · choose a poem', view: [600, 400], static: true,
  choose: [{ k: 'p', label: 'Poem', opts: [['s18', 'Sonnet 18'], ['eagle', 'The Eagle']] }],
  html: ({ v }) => {
    const [n, by, lines, note] = POEMS[v.p];
    const syl = v.p === 's18' ? 10 : 8;
    const rows = lines.map(([l, r, tag]) => `${tag ? `<div style="font:600 11px/1.4 var(--mono);color:var(--ink-3);text-transform:uppercase;letter-spacing:.06em;margin:8px 0 2px">${tag}</div>` : ''}<div style="display:flex;gap:10px;align-items:baseline"><b style="display:inline-block;width:20px;text-align:center;border-radius:4px;color:#fff;background:${RC[r]};font:700 12px/1.6 var(--sans)">${r.toUpperCase()}</b><span style="flex:1">${esc(l)}</span><span style="font:500 11px var(--mono);color:var(--ink-3)">${syl}</span></div>`).join('');
    return `<span class="src">${esc(n)} · ${esc(by)} · letters show the rhyme scheme; numbers are syllables per line</span>${rows}<div class="note"><b>${esc(n)}:</b> ${esc(note)}</div>`;
  },
};

const ESS = [['Thesis', 'Shakespeare presents Lady Macbeth as powerful because she rejects the role expected of women.', 'AO1: a clear argument that answers the question.'], ['Evidence', 'She commands the spirits to "unsex me here".', 'AO1: a short quotation embedded in your sentence.'], ['Method', 'The imperative "unsex" shows her taking control, while the verb itself is shocking: she wants to strip away her femininity.', 'AO2: analyse language, form or structure.'], ['Context', 'To a Jacobean audience, influenced by James I\'s fear of witchcraft, a woman calling on spirits would seem dangerous and unnatural.', 'AO3: link context to the analysis.'], ['Link', 'So her power is presented as unnatural, which foreshadows her collapse into guilt and madness.', 'Return to the question and develop the argument.']];
M['lit-essay'] = {
  title: 'Building an analytical paragraph', view: [600, 400],
  steps: ESS.map(([n]) => ({ label: n, short: n, d: 3 })),
  draw: ({ step }) => {
    const cols = [WINE, BLUE, PURPLE, GREEN, ORANGE]; let s = '', y = 30;
    ESS.forEach(([n, t, ao], i) => { if (i > step) { s += box(20, y, 560, 52, '#fafafa', '#e5e7eb', 8, 1) + txt(36, y + 26, n, 12, '#c0c4cc', 'start', 700); y += 60; return; } const L = wrap(t, 84); const h = 30 + L.length * 16; s += box(20, y, 560, h, i === step ? '#fff' : '#fcfcfd', cols[i], 8, i === step ? 2 : 1.2) + txt(36, y + 16, n, 12, cols[i], 'start', 700) + txt(568, y + 16, ao, 10.5, INK3, 'end') + L.map((l, j) => txt(36, y + 34 + j * 16, l, 12.5, INK, 'start')).join(''); y += h + 8; });
    return s;
  },
};

export default M;
