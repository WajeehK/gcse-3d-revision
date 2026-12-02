import maths from './maths.js';
import physics from './physics.js';
import chemistry from './chemistry.js';
import biology from './biology.js';

export const BOARDS = [
  { id: 'aqa', k: 'A', short: 'AQA', name: 'AQA GCSE' },
  { id: 'edexcel', k: 'E', short: 'Edexcel', name: 'Pearson Edexcel GCSE' },
  { id: 'ocr', k: 'O', short: 'OCR', name: 'OCR GCSE' },
  { id: 'wjec', k: 'W', short: 'WJEC', name: 'WJEC / Eduqas GCSE' },
  { id: 'iedexcel', k: 'I', short: 'Edexcel IG', name: 'Pearson Edexcel International GCSE', igcse: true },
  { id: 'cie', k: 'C', short: 'Cambridge', name: 'Cambridge IGCSE', igcse: true },
];
const byKey = Object.fromEntries(BOARDS.map((b) => [b.k, b.id]));
import { MODEL_IDS } from '../models/ids.js';
export const SUBJECTS = [maths, physics, chemistry, biology].map((s) => ({ id: s.id, name: s.name, units: s.units.map((u) => u[0]) }));
export const ACCENT = { maths: '#2f5bff', physics: '#ff5a36', chemistry: '#0f9d74', biology: '#c2417f' };

function point(raw) {
  let text = raw, higher = false, separate = false;
  for (;;) {
    if (text.startsWith('H|')) { higher = true; text = text.slice(2); }
    else if (text.startsWith('S|')) { separate = true; text = text.slice(2); }
    else break;
  }
  return { text, higher, separate };
}
export const TOPICS = [];
for (const s of [maths, physics, chemistry, biology]) {
  for (const [unit, list] of s.units) {
    for (const [id, title, boards, flags, kp, eq, tip, scene] of list) {
      TOPICS.push({
        id, subject: s.id, unit, title,
        boards: (boards || 'AEOWIC').split('').map((k) => byKey[k]),
        higher: flags.includes('h'), separate: flags.includes('s'),
        keyPoints: kp.map(point), equations: eq || [], tip, scene: scene || null, model: !!scene || MODEL_IDS.includes(id),
      });
    }
  }
}
export const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
export const topicUrl = (t) => `topic.html?id=${t.id}`;
