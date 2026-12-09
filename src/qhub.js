import { initPage } from './core/page.js';
import { TOPICS, TOPIC, SUBJECTS } from './data/index.js';
import { courseFor, visible, boardInfo, tierName, hasTier, mySubjects } from './core/store.js';
import { esc, urlFor } from './core/shell.js';
import { ART } from './core/art.js';
import { loadQuestions, mount } from './core/questions.js';
import { topicStats, subjectStats, mistakes, bar } from './core/progress.js';

initPage();
const app = document.getElementById('app');
const crumbs = document.getElementById('crumbs');
const params = new URLSearchParams(location.search);
const sid = params.get('s');
const tid = params.get('id');
const type = params.get('type') === 'exam' ? 'exam' : params.get('type') === 'mcq' ? 'mcq' : '';
const mixed = params.get('mixed') === '1';
const retry = params.get('retry') === '1';
const showAll = params.get('all') === '1';

const sub = sid ? SUBJECTS.find((s) => s.id === sid) : null;
if (sub) document.body.classList.add('s-' + sub.id);

function setCrumbs(parts) {
  crumbs.innerHTML = ['<span class="sep">/</span><span class="dot"></span>', ...parts.flatMap((p, i) => {
    const bit = p.href ? `<a class="subj" href="${p.href}">${esc(p.label)}</a>` : `<b>${esc(p.label)}</b>`;
    return i ? [`<span class="sep">/</span>`, bit] : [bit];
  })].join('');
}

function typeBtns(hrefBase, mcq, exam, extra = '') {
  return `<span class="qrow-acts">${
    mcq ? `<a class="qtype" href="${hrefBase}&type=mcq">${esc('MCQs')}<i>${mcq}</i></a>` : ''
  }${
    exam ? `<a class="qtype exam" href="${hrefBase}&type=exam">${esc('Exam-style')}<i>${exam}</i></a>` : ''
  }${extra}</span>`;
}

/* ───────────── Subject cards ───────────── */
async function viewHome() {
  document.title = 'Questions · Folio';
  crumbs.innerHTML = '';
  const mine = mySubjects();
  const loaded = await Promise.all(mine.map(({ subject }) => loadQuestions(subject).then((q) => [subject, q])));
  const data = Object.fromEntries(loaded);
  const cards = mine.map(({ subject, course }) => {
    const s = SUBJECTS.find((x) => x.id === subject), cf = courseFor(subject);
    const list = TOPICS.filter((t) => t.subject === subject && visible(t, cf));
    const q = data[subject] || {};
    let mcq = 0, exam = 0, n = 0;
    list.forEach((t) => { if (q[t.id]) { n++; mcq += q[t.id].mcq.length; exam += q[t.id].exam.length; } });
    return `<a class="scard s-${subject}" href="questions.html?s=${subject}">
      <div class="scard-art">${ART[subject]}</div>
      <div class="scard-body"><span class="scard-board">${esc(boardInfo(course.board).name)}</span>
        <h2>${course.subject === 'combined' ? `<small>Combined Science</small>` : ''}${s.name}</h2>
        <p class="scard-meta"><span>${hasTier(subject) ? tierName(course) + ' tier' : 'No tiers: one paper for everyone'}</span></p>
        <div class="scard-prog">${bar(subjectStats(list, q))}</div>
        <div class="scard-foot"><span>${n} topics · ${mcq} MCQs · ${exam} exam</span><span class="go">→</span></div></div></a>`;
  }).join('');
  app.innerHTML = `<section class="home-dash">
    <header class="dash-head"><div><p class="eyebrow">Practice</p><h1>Questions</h1>
      <p class="lede" style="margin:12px 0 0">Multiple-choice and exam-style questions for every topic on your course.</p></div></header>
    <div class="dash-label"><h2>Your subjects</h2><a href="./#settings">Edit subjects</a></div>
    <div class="scard-grid">${cards || '<p class="empty">Add a subject in settings to get started.</p>'}</div>
  </section>`;
}

/* ───────────── Topic list ───────────── */
async function viewSubject() {
  const s = courseFor(sub.id), b = boardInfo(s.board);
  document.title = `${sub.name} questions · Folio`;
  setCrumbs([{ href: 'questions.html', label: 'Questions' }, { label: sub.name }]);
  const all = TOPICS.filter((t) => t.subject === sub.id);
  const mine = all.filter((t) => showAll || visible(t, s));
  const hidden = all.length - all.filter((t) => visible(t, s)).length;
  const q = await loadQuestions(sub.id);
  const wrong = mistakes(mine, q), nWrong = wrong.mcq.length + wrong.exam.length, sst = subjectStats(mine, q);
  const count = (t) => (q[t.id] ? { mcq: q[t.id].mcq.length, exam: q[t.id].exam.length } : null);
  let mcq = 0, exam = 0;
  mine.forEach((t) => { const c = count(t); if (c) { mcq += c.mcq; exam += c.exam; } });
  let n = 0;
  const units = sub.units.map((u) => {
    const list = mine.filter((t) => t.unit === u && count(t));
    if (!list.length) return '';
    n++;
    return `<section class="unit"><h2><span class="n">${String(n).padStart(2, '0')}</span>${esc(u)}<small>${list.length} topic${list.length > 1 ? 's' : ''}</small></h2>
      <div class="rows">${list.map((t) => {
        const c = count(t);
        return `<div class="qrow${visible(t, s) ? '' : ' off'}"><span class="tr-main"><span class="tr-title">${esc(t.title)}</span>${bar(topicStats(t.id, q[t.id]))}</span>${typeBtns(`questions.html?s=${sub.id}&id=${t.id}`, c.mcq, c.exam)}</div>`;
      }).join('')}</div></section>`;
  }).join('');
  app.innerHTML = `<section class="qhub-sub">
    <a class="back" href="questions.html">← All questions</a>
    <header class="sub-head"><div>
      <p class="eyebrow">${s.mine ? `${esc(b.name)}${s.tiered !== false ? ' · ' + (s.higher ? (s.board === 'cie' ? 'Extended' : 'Higher') : (s.board === 'cie' ? 'Core' : 'Foundation')) : ''}${s.combined ? ' · Combined Science' : ''}` : 'All boards'}</p>
      <h1>${sub.name}</h1>
      <p class="lede">${mine.length} topics · ${mcq} multiple-choice · ${exam} exam-style questions.</p></div></header>
    <div class="q-overview"><div><span class="qo-k">Your progress</span><b>${sst.done} / ${sst.total}</b><small>questions attempted</small></div><div><span class="qo-k">Score</span><b>${sst.done ? sst.pct + '%' : '—'}</b><small>on attempted questions</small></div>
      <div class="qo-acts">${nWrong ? `<a class="pill solid" href="questions.html?s=${sub.id}&retry=1&type=${wrong.mcq.length ? 'mcq' : 'exam'}">Retry my mistakes <i>${nWrong}</i></a>` : '<span class="pill" aria-disabled="true">No mistakes to retry</span>'}<a class="pill" href="mock.html?s=${sub.id}">Mock paper</a><a class="pill" href="cards.html?s=${sub.id}">Flashcards</a></div></div>
    ${hidden ? `<label class="chk q-all"><input type="checkbox" ${showAll ? 'checked' : ''} onchange="location.search='s=${sub.id}'+(this.checked?'&all=1':'')"> Also show ${hidden} topic${hidden > 1 ? 's' : ''} not on your exam board or tier</label>` : ''}
    <div class="qrow qrow-mixed"><span class="tr-main"><span class="tr-title">Mixed practice</span>
      <span class="tr-badges"><i class="kind">Random set from across the course</i></span></span>${typeBtns(`questions.html?s=${sub.id}&mixed=1`, mcq, exam)}</div>
    ${units}
  </section>`;
}

/* ───────────── Dedicated practice page ───────────── */
async function viewPractice() {
  const qall = await loadQuestions(sub.id);
  const s = courseFor(sub.id);
  const topics = TOPICS.filter((t) => t.subject === sub.id && visible(t, s) && qall[t.id]);
  const isExam = type === 'exam';
  const kind = isExam ? 'Exam-style questions' : 'Multiple choice';
  let title, unit, items, note, onNew, back, notesHref = '';

  if (retry) {
    title = 'Retry my mistakes';
    unit = sub.name;
    const pick = () => mistakes(topics, qall);
    items = pick(); onNew = null;
    note = `Questions you got wrong last time. Get one right and it leaves this list.`;
    back = `questions.html?s=${sub.id}`;
    document.title = `Retry my mistakes · ${sub.name} · Folio`;
    setCrumbs([{ href: 'questions.html', label: 'Questions' }, { href: back, label: sub.name }, { label: 'Mistakes' }]);
  } else if (mixed) {
    title = 'Mixed practice';
    unit = sub.name;
    const pick = () => {
      const m = [], x = [];
      topics.forEach((t) => { qall[t.id].mcq.forEach((q) => m.push([q, t])); qall[t.id].exam.forEach((q) => x.push([q, t])); });
      const sh = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      return { mcq: sh(m).slice(0, 10), exam: sh(x).slice(0, 5) };
    };
    items = pick();
    onNew = pick;
    const n = topics.reduce((a, t) => a + qall[t.id].mcq.length, 0), k = topics.reduce((a, t) => a + qall[t.id].exam.length, 0);
    note = isExam
      ? `A random set of ${items.exam.length} from ${k} exam-style questions across ${topics.length} topics.`
      : `A random set of ${items.mcq.length} from ${n} multiple-choice questions across ${topics.length} topics.`;
    back = `questions.html?s=${sub.id}`;
    document.title = `${kind} · Mixed practice · ${sub.name} · Folio`;
    setCrumbs([{ href: 'questions.html', label: 'Questions' }, { href: back, label: sub.name }, { label: 'Mixed practice' }]);
  } else {
    const t = TOPIC[tid];
    if (!t || t.subject !== sub.id || !qall[t.id]) {
      app.innerHTML = `<section class="qhub-sub"><a class="back" href="questions.html">← All questions</a><h1>Questions not found</h1></section>`;
      return;
    }
    title = t.title;
    unit = t.unit;
    items = { mcq: qall[t.id].mcq.map((x) => [x]), exam: qall[t.id].exam.map((x) => [x]) };
    back = `questions.html?s=${sub.id}`;
    notesHref = urlFor(t);
    document.title = `${kind} · ${t.title} · ${sub.name} · Folio`;
    setCrumbs([{ href: 'questions.html', label: 'Questions' }, { href: back, label: sub.name }, { label: t.title }]);
  }

  const other = isExam ? 'mcq' : 'exam';
  const otherLabel = isExam ? 'Multiple-choice questions' : 'Exam-style questions';
  const otherHref = retry ? `questions.html?s=${sub.id}&retry=1&type=${other}` : mixed ? `questions.html?s=${sub.id}&mixed=1&type=${other}` : `questions.html?s=${sub.id}&id=${tid}&type=${other}`;
  const n = isExam ? items.exam.length : items.mcq.length;
  const marks = isExam ? items.exam.reduce((a, [q]) => a + q[0], 0) : 0;
  const lede = isExam
    ? `${n} question${n === 1 ? '' : 's'} · ${marks} marks. Reveal the mark scheme when you’re ready.`
    : `${n} question${n === 1 ? '' : 's'}. You’ll see whether you’re right, and a short explanation, as soon as you pick an answer.`;

  app.innerHTML = `<section class="qhub-prac">
    <a class="back" href="${back}">← ${esc(sub.name)} questions</a>
    <header class="qprac-head">
      <p class="eyebrow">${esc(sub.name)}${unit && unit !== sub.name ? ' · ' + esc(unit) : ''}</p>
      <h1>${esc(title)}</h1>
      <p class="lede">${lede}</p>
      <p class="q-switch">${notesHref ? `<a href="${notesHref}">Read the notes</a><span class="dotsep"></span>` : ''}<a href="${otherHref}">${otherLabel} →</a></p>
    </header>
    <section class="qs qs-page"></section>
  </section>`;
  mount(app.querySelector('.qs-page'), items, { only: type, onNew, topic: tid ? TOPIC[tid] : null });
}

if (!sub) viewHome();
else if (type && (mixed || tid || retry)) viewPractice();
else if (sub) viewSubject();
