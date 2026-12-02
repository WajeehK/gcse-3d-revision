const r = String.raw;
// [id, title, boards('' = all), flags, keyPoints, equations, tip]
// Boards: A AQA 8700 · E Edexcel 1EN0 · O OCR J351 · W Eduqas C700 · I Edexcel IG 4EA1 · C Cambridge IGCSE 0500
// The skills are shared by every board; the papers, question numbers and text types differ. Check your board's paper structure.
export default { id: 'englang', name: 'English Language', units: [
['Reading skills', [
['el-retrieval', 'Retrieval & inference', '', '', [
  'Retrieval means finding explicit information: facts that are stated directly in the text.',
  'Inference means working out implicit meaning: what the writer suggests but does not state.',
  'Use short, precise quotations or paraphrases, and only from the lines the question points you to.',
  'For inference, explain what a detail suggests and why ("this implies… because…").'], [], 'Retrieval questions reward accuracy, not length. Underline the line range in the question before you start.'],
['el-language', 'Analysing language', '', '', [
  'Identify a method (word choice, imagery, sentence form, sound), quote it and explain its effect on the reader.',
  'Zoom in on single words and their connotations: what associations do they carry?',
  'Explain how imagery (simile, metaphor, personification) shapes our view of a person or place.',
  'Link the effect back to the writer\'s purpose and the focus of the question.'], [], 'Naming a technique earns little on its own. The marks are for explaining the effect of the exact words.'],
['el-structure', 'Analysing structure', 'AEOWI', '', [
  'Structure is how a text is put together: its order, focus, shifts and patterns.',
  'Look at the opening, how the focus moves (wide to narrow, outside to inside), turning points and the ending.',
  'Sentence and paragraph lengths, repetition, flashbacks and cyclical structure are all structural choices.',
  'Explain why the writer orders things that way: to build tension, introduce character or surprise the reader.'], [], 'Track the focus: "At the start the writer focuses on…, then shifts to…, which makes the reader…".'],
['el-evaluation', 'Evaluating a text', 'AEOW', '', [
  'Evaluation questions give a statement about a text and ask how far you agree.',
  'Judge how successfully the writer achieves an effect, using evidence and analysis of methods.',
  'A strong answer shows a personal, critical response and can partly agree or add nuance.',
  'Keep referring to the statement\'s key words throughout your answer.'], [], 'Start with a clear judgement ("I largely agree…") and return to it in your final sentence.'],
['el-summary', 'Summary & synthesis', '', '', [
  'A summary selects the relevant points and leaves out examples, repetition and minor detail.',
  'Write in your own words where possible, in a clear and concise order.',
  'Synthesis means combining information from two texts: similarities or differences on one focus.',
  'Cambridge and Edexcel IG set word limits: keep within them and avoid copying whole phrases.'], [], 'Make a quick list of points first, cross out the irrelevant ones, then group the rest.'],
['el-comparing', 'Comparing writers\' viewpoints', 'AEOWI', '', [
  'Compare what each writer thinks and feels (their viewpoint) and how they express it (their methods).',
  'Use comparative connectives: similarly, whereas, in contrast, both writers.',
  'Each paragraph should cover both texts, with evidence from each.',
  'Consider tone (angry, sympathetic, humorous), purpose and the effect on the reader.'], [], 'Compare throughout rather than writing about one text and then the other.'],
['el-19c', 'Reading 19th-century texts', 'AEOW', '', [
  'Nineteenth-century texts often use long sentences, formal vocabulary and unfamiliar references.',
  'Work out unfamiliar words from context; don\'t let them stop you reading.',
  'Consider the attitudes of the time (class, gender, poverty, empire) and how the writer presents them.',
  'AQA and Eduqas pair 19th-century non-fiction with a modern text; Edexcel GCSE sets 19th-century fiction in Paper 1.'], [], 'Read the introduction to the extract: it often tells you who wrote it, when and why.'],
]],
['Writing skills', [
['el-descriptive', 'Descriptive & narrative writing', '', '', [
  'Plan a clear structure: an engaging opening, development, a turning point and a satisfying ending.',
  'Show, don\'t tell: use precise detail, the senses and imagery to create atmosphere.',
  'Keep the plot simple; a small moment described well beats a crowded story.',
  'Vary sentence lengths and openings for effect, and check paragraphing.'], [], 'Spend about 10 minutes planning and 5 checking. On AQA, 16 of the 40 marks for each writing question are for technical accuracy.'],
['el-viewpoint', 'Persuasive & viewpoint writing', '', '', [
  'State a clear viewpoint and sustain it with a range of arguments.',
  'Use rhetorical devices: direct address, rhetorical questions, the rule of three, anecdote, statistics and counter-argument.',
  'Match the tone and register to the audience: formal for a headteacher, lively for students.',
  'End with a powerful conclusion or call to action.'], [], 'Acknowledge and rebut a counter-argument: it shows control and makes your view more convincing.'],
['el-forms', 'Purpose, audience & form', '', '', [
  'Every writing task has a purpose (inform, argue, persuade, advise, describe), an audience and a form.',
  'Forms have conventions: letters (address and sign-off), articles (headline, standfirst), speeches (direct address), leaflets (headings).',
  'Register should fit the audience: formal standard English unless the task clearly suggests otherwise.',
  'Cambridge directed writing and Edexcel IG transactional writing reward using ideas from the reading texts.'], [], 'Underline the purpose, audience and form (PAF) in the question before planning.'],
]],
['Technical accuracy & spoken language', [
['el-spag', 'Sentences, punctuation & grammar', '', '', [
  'Sentence types: simple (one clause), compound (clauses joined by and, but, or), complex (a main clause plus a subordinate clause) and minor.',
  'Punctuation: commas in lists and after subordinate clauses; semicolons join related main clauses; colons introduce explanations or lists.',
  'Apostrophes show possession (the dog\'s bowl) or omission (don\'t); its is possessive, it\'s means it is.',
  'Common errors: comma splices, their/there/they\'re, could of instead of could have.'], [], 'A comma cannot join two complete sentences. Use a full stop, a semicolon or a connective.'],
['el-spoken', 'Spoken language', 'AEOW', '', [
  'AQA, Edexcel, OCR and Eduqas assess a presentation as a separate endorsement (Pass, Merit, Distinction).',
  'You give a prepared, formal presentation and respond to questions from the audience.',
  'Use standard English, clear structure and audience awareness.',
  'Plan a hook, three main points and a conclusion; practise to time.'], [], 'Prepare for questions: think of two or three your audience might ask and how you would answer them.'],
]],
] };
