import './pages.css';
import { renderTopbar, esc, store } from './shared/viewer.js';
import { md } from './shared/markdown.js';

renderTopbar('learn');
const app = document.getElementById('app');
const cache = new Map();
const load = async (id) => cache.get(id) || cache.set(id, await (await fetch(`./learn/${id}.json`)).json()).get(id);
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// progress per subject: { mcq: {id: true|false}, fib: {id: bool}, known: {cardId: true} }
const progress = (sid) => store.get('learn:' + sid, { mcq: {}, fib: {}, known: {} });
const saveProgress = (sid, p) => store.set('learn:' + sid, p);
function mastery(sid, counts) {
  const p = progress(sid);
  const right = Object.values(p.mcq).filter(Boolean).length + Object.values(p.fib).filter(Boolean).length + Object.keys(p.known).length;
  const total = counts.mcq + counts.fib + counts.flashcards;
  return { right, total, pct: total ? Math.round((right / total) * 100) : 0 };
}

async function home() {
  const index = await (await fetch('./learn/index.json')).json();
  app.innerHTML = `<section class="hero"><div class="eyebrow">Your MedRig · Learn</div><h1>Study the body, system by system</h1>
    <p class="muted" style="max-width:640px;line-height:1.55">Each system has readings from a quick overview to an exam cram, plus flashcards, multiple-choice and fill-in-the-blank practice. Your progress is saved on this device.</p></section>
    <div class="subjects">${index.map((s) => { const m = mastery(s.id, s.counts); return `<button class="card subject" data-s="${s.id}">
      <div class="eyebrow">${s.counts.readings} readings · ${s.counts.mcq + s.counts.fib} questions</div><h3>${esc(s.title)}</h3>
      <div class="muted" style="font-size:12.5px">${s.counts.flashcards} flashcards · ${s.counts.concepts} glossary terms</div>
      <div class="meter"><i style="width:${m.pct}%"></i></div><div class="muted" style="font-size:11.5px;margin-top:5px">${m.pct}% mastered</div></button>`; }).join('')}</div>
    <p class="notice" style="margin-top:28px">Learning content adapted from Human Atlas Enhanced (MIT License). Educational use only — not medical advice.</p>`;
  app.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => go(b.dataset.s, 'r0')));
}

const TOOL_TABS = [['flash', 'Flashcards'], ['mcq', 'Quiz'], ['fib', 'Fill in the blank'], ['gloss', 'Glossary'], ['stats', 'My progress']];

async function subject(sid, tab) {
  const S = await load(sid);
  app.innerHTML = `<div class="row" style="justify-content:space-between;flex-wrap:wrap"><div><a href="#" id="homeLink" class="muted" style="font-size:12.5px;text-decoration:none">‹ All systems</a>
    <div class="hero"><h1>${esc(S.title)}</h1><div class="muted">${esc(S.curriculum || '')}</div></div></div>
    <a class="chip" href="./deep.html?q=${encodeURIComponent(S.title.split(' ')[0])}">See it in the Deep Atlas →</a></div>
    <nav class="tabs">${S.readings.map((r, i) => `<button data-t="r${i}" class="${tab === 'r' + i ? 'on' : ''}">${esc(r.tab)}</button>`).join('')}<span class="sep"></span>
    ${TOOL_TABS.map(([k, l]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</nav><div id="body"></div>`;
  document.getElementById('homeLink').onclick = (e) => { e.preventDefault(); go(); };
  app.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => go(sid, b.dataset.t)));
  const body = document.getElementById('body');
  if (tab.startsWith('r')) reading(body, S.readings[+tab.slice(1)] || S.readings[0]);
  else ({ flash: flashcards, mcq: quiz, fib: blanks, gloss: glossary, stats })[tab]?.(body, S);
}

function reading(body, r) {
  const secs = r.sections || [];
  const cool = r.kind === 'why-is-this-cool';
  body.innerHTML = `<div class="reading"><nav class="toc card" style="padding:10px">${secs.map((s, i) => `<a href="#sec-${i}">${esc(s.title)}</a>`).join('')}</nav>
    <article><h2>${esc(r.title)}</h2>${r.subtitle ? `<div class="muted" style="margin-bottom:10px">${esc(r.subtitle)}</div>` : ''}
    ${md(r.introMarkdown || '')}
    ${secs.map((s, i) => cool
      ? `<div class="cool"><h3 id="sec-${i}">${esc(s.title)}</h3>${md(s.summary)}<details><summary style="cursor:pointer;color:var(--green);font-weight:600">${esc(s.moreInfoLabel || 'Tell me more')}</summary>${s.moreInfoTitle ? `<h4>${esc(s.moreInfoTitle)}</h4>` : ''}${md(s.moreInfoMarkdown)}</details></div>`
      : `<h3 id="sec-${i}">${esc(s.title)}</h3>${md(s.markdown)}`).join('')}
    </article></div>`;
  body.querySelectorAll('.toc a').forEach((a) => (a.onclick = (e) => { e.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); }));
}

function topicFilter(S, onChange) {
  return `<select id="topic"><option value="">All topics</option>${(S.topics || []).map((t) => `<option value="${t.id}">${esc(t.label)}</option>`).join('')}</select>`;
}

function flashcards(body, S) {
  const p = progress(S.id);
  let deck = [], i = 0, flipped = false;
  function build() {
    const t = body.querySelector('#topic')?.value || '';
    const unknownOnly = body.querySelector('#unknown')?.checked;
    deck = shuffle(S.flashcards.filter((c) => (!t || c.topicId === t) && (!unknownOnly || !p.known[c.id])));
    i = 0; flipped = false; draw();
  }
  function draw() {
    const c = deck[i];
    body.querySelector('#fc').innerHTML = c ? `<div class="card card-flip" id="flip" style="position:relative"><span class="eyebrow side-label">${flipped ? 'Answer' : 'Question'} · ${i + 1}/${deck.length}</span>
      <div>${md(flipped ? c.back : c.front)}</div></div>
      <div class="row" style="justify-content:center;margin-top:14px;gap:10px"><button class="btn ghost" id="prev">‹ Previous</button><button class="btn ghost" id="again">Still learning</button><button class="btn" id="got">I know this ✓</button><button class="btn ghost" id="next">Next ›</button></div>`
      : '<div class="card q">No cards here — try another topic or untick “only cards I’m learning”.</div>';
    if (!c) return;
    body.querySelector('#flip').onclick = () => { flipped = !flipped; draw(); };
    const step = (d) => { i = (i + d + deck.length) % deck.length; flipped = false; draw(); };
    body.querySelector('#prev').onclick = () => step(-1);
    body.querySelector('#next').onclick = () => step(1);
    body.querySelector('#got').onclick = () => { p.known[c.id] = true; saveProgress(S.id, p); step(1); };
    body.querySelector('#again').onclick = () => { delete p.known[c.id]; saveProgress(S.id, p); step(1); };
  }
  body.innerHTML = `<div class="toolbar">${topicFilter(S)}<label class="row muted"><input type="checkbox" id="unknown" /> Only cards I’m still learning</label><span class="muted" style="font-size:12px">Tip: click the card to flip it.</span></div><div id="fc" style="max-width:720px;margin:0 auto"></div>`;
  body.querySelector('#topic').onchange = build; body.querySelector('#unknown').onchange = build;
  build();
}

function quiz(body, S) {
  const p = progress(S.id);
  let qs = [], i = 0, score = 0, answered = 0;
  function build() {
    const t = body.querySelector('#topic').value;
    const missed = body.querySelector('#missed').checked;
    qs = shuffle(S.mcq.filter((q) => (!t || q.topicId === t) && (!missed || p.mcq[q.id] !== true))).slice(0, +body.querySelector('#len').value || 10);
    i = 0; score = 0; answered = 0; draw();
  }
  function draw() {
    const box = body.querySelector('#qbox');
    if (!qs.length) { box.innerHTML = '<div class="card q">No questions match — try another topic.</div>'; return; }
    if (i >= qs.length) {
      box.innerHTML = `<div class="card q" style="text-align:center"><div class="eyebrow">Round complete</div><h3 style="font-size:28px">${score} / ${qs.length}</h3><p class="muted">${score === qs.length ? 'Perfect round!' : 'Review the explanations, then try the questions you missed.'}</p><button class="btn" id="again">New round</button></div>`;
      box.querySelector('#again').onclick = build; return;
    }
    const q = qs[i];
    box.innerHTML = `<div class="card q"><div class="eyebrow">Question ${i + 1} of ${qs.length} · score ${score}</div><h3>${md(q.stem).replace(/^<p>|<\/p>$/g, '')}</h3>
      ${shuffle(q.choices).map((c) => `<button class="choice" data-c="${c.id}">${md(c.text).replace(/^<p>|<\/p>$/g, '')}</button>`).join('')}<div id="after"></div></div>`;
    box.querySelectorAll('.choice').forEach((b) => (b.onclick = () => {
      if (box.querySelector('.choice.right')) return;
      const ok = b.dataset.c === q.correctChoiceId;
      box.querySelectorAll('.choice').forEach((x) => { if (x.dataset.c === q.correctChoiceId) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      if (ok) score++;
      answered++;
      p.mcq[q.id] = ok; saveProgress(S.id, p);
      box.querySelector('#after').innerHTML = `<div class="explain"><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${md(q.explanation || '').replace(/^<p>|<\/p>$/g, '')}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="nextQ">${i + 1 < qs.length ? 'Next question ›' : 'See score'}</button></div>`;
      box.querySelector('#nextQ').onclick = () => { i++; draw(); };
    }));
  }
  body.innerHTML = `<div class="toolbar">${topicFilter(S)}<select id="len"><option value="10">10 questions</option><option value="20">20 questions</option><option value="999">All</option></select>
    <label class="row muted"><input type="checkbox" id="missed" /> Only ones I haven’t got right</label><button class="btn ghost" id="start">Start new round</button></div><div id="qbox" style="max-width:760px"></div>`;
  body.querySelector('#start').onclick = build;
  build();
}

function blanks(body, S) {
  const p = progress(S.id);
  let qs = shuffle(S.fib), i = 0;
  const normalize = (t) => t.toLowerCase().replace(/[^a-z0-9α-ω ]/g, ' ').replace(/\s+/g, ' ').trim();
  function draw() {
    const box = body.querySelector('#fbox');
    const q = qs[i % qs.length];
    box.innerHTML = `<div class="card q"><div class="eyebrow">Blank ${(i % qs.length) + 1} of ${qs.length}</div><h3>${md(q.prompt).replace(/^<p>|<\/p>$/g, '')}</h3>
      <form id="f" class="row" style="flex-wrap:wrap"><input class="fib" id="ans" autocomplete="off" placeholder="Type your answer" /><button class="btn">Check</button><button type="button" class="btn ghost" id="hint">Hint</button><button type="button" class="btn ghost" id="skip">Skip ›</button></form><div id="after"></div></div>`;
    const after = box.querySelector('#after');
    box.querySelector('#hint').onclick = () => { after.innerHTML = `<div class="explain">Hint: ${esc(q.hint || 'No hint for this one.')}</div>`; };
    box.querySelector('#skip').onclick = () => { i++; draw(); };
    box.querySelector('#f').onsubmit = (e) => {
      e.preventDefault();
      const a = normalize(box.querySelector('#ans').value);
      const ok = [q.answer, ...(q.acceptedAnswers || [])].some((x) => normalize(x) === a);
      p.fib[q.id] = ok; saveProgress(S.id, p);
      after.innerHTML = `<div class="explain"><b>${ok ? 'Correct!' : 'Answer: ' + esc(q.answer)}</b> ${md(q.explanation || '').replace(/^<p>|<\/p>$/g, '')}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="nx">Next ›</button></div>`;
      after.querySelector('#nx').onclick = () => { i++; draw(); };
    };
    box.querySelector('#ans').focus();
  }
  body.innerHTML = `<div id="fbox" style="max-width:760px"></div>`;
  draw();
}

function glossary(body, S) {
  const list = [...S.concepts].sort((a, b) => a.term.localeCompare(b.term));
  body.innerHTML = `<div class="toolbar"><input class="search" id="gq" placeholder="Search ${list.length} terms…" style="max-width:360px" /></div><div class="gloss card" style="padding:8px 22px" id="gl"></div>`;
  const draw = () => {
    const q = body.querySelector('#gq').value.toLowerCase();
    body.querySelector('#gl').innerHTML = list.filter((c) => !q || (c.term + ' ' + (c.aliases || []).join(' ') + ' ' + c.definition).toLowerCase().includes(q))
      .map((c) => `<div><b>${esc(c.term)}</b>${c.aliases?.length ? ` <span class="muted">(${c.aliases.map(esc).join(', ')})</span>` : ''}<br/><span style="line-height:1.5">${esc(c.definition)}</span>
        <br/><a class="muted" style="font-size:12px" href="./deep.html?q=${encodeURIComponent(c.term)}">Find in 3D ›</a></div>`).join('') || '<div class="muted">No match</div>';
  };
  body.querySelector('#gq').oninput = draw; draw();
}

function stats(body, S) {
  const p = progress(S.id);
  const mcqTried = Object.keys(p.mcq).length, mcqRight = Object.values(p.mcq).filter(Boolean).length;
  const fibTried = Object.keys(p.fib).length, fibRight = Object.values(p.fib).filter(Boolean).length;
  const known = Object.keys(p.known).length;
  const m = mastery(S.id, { mcq: S.mcq.length, fib: S.fib.length, flashcards: S.flashcards.length });
  const byTopic = (S.topics || []).map((t) => { const qs = S.mcq.filter((q) => q.topicId === t.id); const r = qs.filter((q) => p.mcq[q.id] === true).length; return { t, r, n: qs.length }; });
  body.innerHTML = `<div class="card q" style="max-width:760px"><div class="eyebrow">My progress · saved on this device</div>
    <div class="stats" style="margin:12px 0 18px"><div><b>${m.pct}%</b><span class="muted">mastered</span></div><div><b>${mcqRight}/${S.mcq.length}</b><span class="muted">quiz right (${mcqTried} tried)</span></div>
    <div><b>${fibRight}/${S.fib.length}</b><span class="muted">blanks right (${fibTried} tried)</span></div><div><b>${known}/${S.flashcards.length}</b><span class="muted">cards known</span></div></div>
    <h3 style="font-size:14px">Quiz mastery by topic</h3>${byTopic.map(({ t, r, n }) => `<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:13px"><span>${esc(t.label)}</span><span class="muted">${r}/${n}</span></div><div class="meter"><i style="width:${n ? (r / n) * 100 : 0}%"></i></div></div>`).join('')}
    <button class="btn ghost" id="reset" style="margin-top:14px">Reset progress for this system</button></div>`;
  body.querySelector('#reset').onclick = () => { if (confirm('Reset all saved progress for this system?')) { saveProgress(S.id, { mcq: {}, fib: {}, known: {} }); stats(body, S); } };
}

function go(sid, tab) { location.hash = sid ? `${sid}/${tab || 'r0'}` : ''; }
function route() {
  const [sid, tab] = location.hash.slice(1).split('/');
  window.scrollTo(0, 0);
  if (sid) subject(sid, tab || 'r0').catch(() => home()); else home();
}
window.addEventListener('hashchange', route);
route();
