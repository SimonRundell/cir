import { useEffect, useRef, useState } from 'react';
import { practiceBank, pqChecks } from '../../data/practiceBank.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';

/** Fisher-Yates shuffle, returns a new shuffled copy. */
function shuffleArr(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const AIM_NAME = { A: 'Aim A — Threats', B: 'Aim B — Protection', C: 'Aim C — Response', D: 'Aim D — Review & Law' };

/** True if any term in `terms` appears in `text`. */
function pqHas(text, terms) {
  for (let i = 0; i < terms.length; i++) { if (text.indexOf(terms[i]) !== -1) return true; }
  return false;
}

/** True if a negation word appears within 40 chars either side of index idx. */
function pqNegated(text, idx) {
  const s = text.slice(Math.max(0, idx - 40), idx + 40);
  return /(not|n't|never|no guarantee|should not)/.test(s);
}

/**
 * Marks a written answer point-by-point against the checker data for this question,
 * ported verbatim from the original analyseWritten().
 * @param {object} item - The practiceBank question.
 * @param {string} raw - The learner's raw answer text.
 * @returns {{words:number,results:Array,covered:number,total:number,flags:string[],est:number}}
 */
function analyseWritten(item, raw) {
  const text = ' ' + raw.toLowerCase().replace(/[’]/g, "'") + ' ';
  const words = raw.trim() ? raw.trim().split(/\s+/).length : 0;
  const bi = practiceBank.indexOf(item);
  const checks = bi > -1 && pqChecks[bi] ? pqChecks[bi] : null;
  const results = [];
  let covered = 0;
  if (checks) {
    checks.forEach((c) => { const got = pqHas(text, c.t); if (got) covered++; results.push({ l: c.l, got }); });
  } else {
    item.points.forEach((p) => results.push({ l: p, got: false }));
  }
  const flags = [];
  let payIdx = text.indexOf('pay the ransom');
  if (payIdx === -1) payIdx = text.indexOf('paying the ransom');
  if (payIdx !== -1 && !pqNegated(text, payIdx)) flags.push("You wrote about paying the ransom as if it's the answer. That's wrong — payment doesn't guarantee recovery or deletion of stolen data, and it funds crime. Write that the organisation should NOT pay, and why.");
  if (bi === 5) {
    const rI = text.indexOf('restore');
    const cI = Math.min(...['contain', 'isolat', 'disconnect'].map((w) => { const i = text.indexOf(w); return i === -1 ? 9999 : i; }));
    if (rI !== -1 && cI !== 9999 && rI < cI) flags.push("Order problem in your answer: you put restoring before containing. That's wrong — if you restore while ransomware is still spreading, the clean systems just get infected again. Contain / isolate FIRST.");
    if (rI !== -1 && cI === 9999) flags.push("Your answer jumps to restoring but never says to contain / isolate the affected machines. That's the wrong first move — the ransomware would still be spreading.");
  }
  if (bi === 11 && /(delet|just move on)/.test(text) && /(is fine|is good|is correct|is right|good idea)/.test(text)) flags.push("You've agreed with deleting the logs and moving on — that's the wrong position for this question. The question asks you to explain why it is POOR practice: evidence is destroyed and the lessons-learned stage is skipped.");
  if ((item.cmd === 'Explain' || item.cmd === 'Discuss' || item.cmd === 'Evaluate') && words > 25 && !/(because|so that|therefore|which means|this means|leads to|results in|so the|so it)/.test(text)) flags.push("You haven't explained anything — there is no 'because / so that / therefore…' in your answer. For " + item.cmd + " questions, a list of points with no explanation stays in the low band, however many points you name.");
  if (words > 0 && words < Math.max(15, item.marks * 7)) flags.push('Your answer is very short for a ' + item.marks + "-mark question (" + words + ' words). At roughly a minute per mark, an examiner would expect about ' + item.marks + ' developed points — short answers almost always mean missing marks, even if what you wrote is correct.');
  let target = checks ? Math.min(checks.length, Math.max(item.marks, 1)) : item.points.length;
  if (item.marks >= 6 && checks) target = checks.length;
  let est = target ? Math.round(Math.min(1, covered / target) * item.marks) : 0;
  if (!words) est = 0;
  return { words, results, covered, total: results.length, flags, est };
}

/** Formats seconds as mm:ss. */
function fmtTime(s) {
  const m = Math.floor(s / 60), ss = s % 60;
  return (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss;
}

/**
 * Written Exam Practice: scenario-based questions with a point-by-point answer checker,
 * marking-point reveal, honest self-marking, and a 25-minute timed mock mode.
 * @returns {JSX.Element}
 */
export default function WrittenPractice() {
  const { addXP } = useProgress();
  const toast = useToast();
  const [pList, setPList] = useState(practiceBank.slice());
  const [pPos, setPPos] = useState(0);
  const [answer, setAnswer] = useState('');
  const [checkResult, setCheckResult] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [attempted, setAttempted] = useState({});
  const [bestVal, setBestVal] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [mockOn, setMockOn] = useState(false);
  const [mockSeconds, setMockSeconds] = useState(1500);
  const mockIntervalRef = useRef(null);

  useEffect(() => () => { if (mockIntervalRef.current) clearInterval(mockIntervalRef.current); }, []);

  const item = pList[pPos] || practiceBank[0];
  const words = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  function resetQuestionState() {
    setAnswer('');
    setCheckResult(null);
    setRevealed(false);
  }

  function goTo(pos) { setPPos(pos); resetQuestionState(); }
  function next() { goTo((pPos + 1) % pList.length); }
  function prev() { goTo((pPos - 1 + pList.length) % pList.length); }

  function filter(f) {
    setActiveFilter(f);
    let list;
    if (f === 'all') list = practiceBank.slice();
    else if (f === 'long') list = practiceBank.filter((x) => x.marks >= 6);
    else list = practiceBank.filter((x) => x.aim === f);
    setPList(list);
    goTo(0);
    toast(list.length + ' question' + (list.length === 1 ? '' : 's') + ' in this set');
  }

  function shuffle() {
    const shuffled = shuffleArr(pList);
    setPList(shuffled);
    goTo(0);
    toast('Questions shuffled 🔀');
  }

  function checkAnswer() {
    const a = analyseWritten(item, answer);
    setCheckResult(a);
    return a;
  }

  function reveal() {
    let a = checkResult;
    if (answer.trim()) a = checkAnswer();
    else a = analyseWritten(item, answer);
    setCheckResult(a);
    setRevealed(true);
  }

  function selfMark(level) {
    const key = item.q;
    const first = !attempted[key];
    setAttempted((prev2) => ({ ...prev2, [key]: level }));
    if (level === 'full') { addXP(20, 'Honest marking — full marks'); if (bestVal < 3) setBestVal(3); }
    else if (level === 'part') { addXP(10, 'Partly there — keep building'); if (bestVal < 2) setBestVal(2); }
    else { addXP(5, 'Now you know what to revise'); if (bestVal < 1) setBestVal(1); }
    if (first) toast('Attempt recorded — ' + (Object.keys(attempted).length + (first ? 1 : 0)) + ' of ' + practiceBank.length + ' questions attempted');
    setTimeout(() => next(), 600);
  }

  function startMock() {
    const list = shuffleArr(practiceBank).slice(0, 5);
    setPList(list);
    setActiveFilter('');
    goTo(0);
    if (mockIntervalRef.current) clearInterval(mockIntervalRef.current);
    setMockSeconds(1500);
    setMockOn(true);
    mockIntervalRef.current = setInterval(() => {
      setMockSeconds((s) => {
        if (s <= 1) {
          clearInterval(mockIntervalRef.current);
          toast('⏱️ Mock time up! Reveal the marking points and mark all 5 answers honestly.');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    toast('Mock started: 5 questions, 25 minutes. No peeking at marking points until you have written an answer!');
  }

  function stopMock() {
    if (mockIntervalRef.current) clearInterval(mockIntervalRef.current);
    setMockOn(false);
  }

  let statusCls = '', statusText = '';
  if (checkResult) {
    if (!checkResult.words) { statusCls = 'bad'; statusText = '✗ Not marked yet — the box is empty, so this would score 0 / ' + item.marks + '.'; }
    else if (checkResult.est <= Math.floor(item.marks / 2)) { statusCls = 'bad'; statusText = '✗ This answer is wrong / incomplete — about ' + checkResult.est + ' / ' + item.marks + ' marks as written.'; }
    else if (checkResult.est < item.marks) { statusCls = 'mid'; statusText = '◐ Part-way there — about ' + checkResult.est + ' / ' + item.marks + ' marks as written.'; }
    else { statusCls = 'good'; statusText = '✓ This covers the marking points — about ' + checkResult.est + ' / ' + item.marks + ' marks.'; }
    if (checkResult.flags.length && checkResult.words) statusText += ' There’s also a specific mistake flagged below.';
  }
  const textareaCls = 'answer-box' + (statusCls === 'bad' ? ' is-wrong' : statusCls === 'mid' ? ' is-partial' : statusCls === 'good' ? ' is-good' : '');

  return (
    <>
      <div className="practice-hero">
        <div>
          <h3>How to use this page</h3>
          <p><strong style={{ color: '#fff' }}>1.</strong> Pick a learning aim or shuffle all questions &nbsp; <strong style={{ color: '#fff' }}>2.</strong> Write your answer under timed conditions — roughly 1 minute per mark &nbsp; <strong style={{ color: '#fff' }}>3.</strong> Press <strong style={{ color: '#fff' }}>Check my answer</strong> — the site marks what you wrote and shows you in red what’s wrong or missing &nbsp; <strong style={{ color: '#fff' }}>4.</strong> Fix the red points, check again, then compare with the model answer. That rewrite is where the marks are won.</p>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn btn-teal" onClick={startMock}>⏱️ Start timed mock (5 questions)</button>
            <button className="btn btn-outline" onClick={shuffle}>🔀 Shuffle questions</button>
          </div>
        </div>
        <div className="practice-stats">
          <div className="pstat"><b>{practiceBank.length}</b><span>Questions</span></div>
          <div className="pstat"><b>{Object.keys(attempted).length}</b><span>Attempted</span></div>
          <div className="pstat"><b>2–8</b><span>Marks range</span></div>
          <div className="pstat"><b>A–D</b><span>All aims</span></div>
          <div className="pstat"><b>{bestVal === 3 ? 'Full marks' : bestVal === 2 ? 'Part marks' : bestVal === 1 ? 'Attempted' : '—'}</b><span>Best self-mark</span></div>
          <div className="pstat"><b>1 min</b><span>Per mark guide</span></div>
        </div>
      </div>

      <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '.92rem', margin: '6px 0 14px' }}>— or practise <strong>written</strong> exam answers below, with marking points and model answers —</div>

      {mockOn && (
        <div className="timer-bar">
          <div><strong style={{ fontFamily: '"Avenir Next","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif' }}>⏱️ Mock mode</strong> <span style={{ color: 'var(--muted)' }}>— 5 questions, no marking points until the end of each answer. Keep moving!</span></div>
          <div className="timer-display">{fmtTime(mockSeconds)}</div>
          <button className="btn btn-ghost" onClick={stopMock}>End mock</button>
        </div>
      )}

      <div className="pfilters" role="group" aria-label="Filter by learning aim">
        <button className="pfilter" aria-pressed={activeFilter === 'all'} onClick={() => filter('all')}>All aims</button>
        <button className="pfilter" aria-pressed={activeFilter === 'A'} onClick={() => filter('A')}>A — Threats</button>
        <button className="pfilter" aria-pressed={activeFilter === 'B'} onClick={() => filter('B')}>B — Protection</button>
        <button className="pfilter" aria-pressed={activeFilter === 'C'} onClick={() => filter('C')}>C — Response</button>
        <button className="pfilter" aria-pressed={activeFilter === 'D'} onClick={() => filter('D')}>D — Review &amp; Law</button>
        <button className="pfilter" aria-pressed={activeFilter === 'long'} onClick={() => filter('long')}>★ 6–8 mark questions</button>
      </div>

      <div className="pq-card" aria-live="polite">
        <div className="score-row" style={{ marginBottom: 10 }}><span className="pill" style={{ background: 'var(--surface2)', color: 'var(--ink)' }}>Question <b>{pPos + 1}</b> of {pList.length}</span><span style={{ color: 'var(--muted)', fontSize: '.9rem' }}>Write first — reveal later</span></div>
        <div className="progress" style={{ background: 'var(--surface2)' }}><i style={{ width: ((pPos + 1) / pList.length) * 100 + '%' }} /></div>
        <div className="pq-meta">
          <span className="badge badge-aim">{AIM_NAME[item.aim]}</span>
          <span className="badge badge-marks">{item.marks} marks</span>
          <span className="badge badge-cmd">Command word: {item.cmd}</span>
          <span className="badge badge-time">⏱️ Aim for ~{item.marks} minutes</span>
        </div>
        <div className="scenario-box"><strong>Scenario:</strong> {item.scenario}</div>
        <p className="pq-question">{item.q} ({item.marks} marks)</p>
        <label htmlFor="pqAnswer" style={{ fontWeight: 700, display: 'block', marginBottom: 8 }}>Your answer — write it, then check it</label>
        <textarea
          className={textareaCls}
          id="pqAnswer"
          placeholder="Write your answer here in full sentences. Use the scenario — name the organisation, its data and its users. Point → Explain → Link to impact…"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <div className="word-row"><span>{words} words</span><span>Tip: for Explain / Discuss, every point needs a “because / so that…”</span></div>
        {checkResult && <p className={'answer-status show ' + (statusCls === 'bad' ? 'bad' : statusCls === 'mid' ? 'mid' : 'good')} role="status">{statusText}</p>}

        <div className="row">
          <button className="btn btn-ghost" onClick={prev}>← Previous</button>
          <button className="btn" style={{ background: 'var(--red)', color: '#fff', fontSize: '1.02rem' }} onClick={checkAnswer}>✗ Check my answer — show me what’s wrong</button>
          <button className="btn btn-teal" onClick={reveal}>Then show marking points &amp; model answer</button>
          <button className="btn btn-ghost" onClick={next}>Next question →</button>
        </div>

        {checkResult && (
          <div className={'pq-check show ' + statusCls} aria-live="polite">
            <h4>Checking YOUR answer — not just the correct one</h4>
            <p className="pq-verdict">{statusText}</p>
            <p style={{ margin: 0, fontSize: '.94rem' }}>
              {!checkResult.words
                ? 'Write an answer in the box first — checking an empty box can only score 0.'
                : checkResult.est <= Math.floor(item.marks / 2) || checkResult.est < item.marks
                  ? `You covered ${checkResult.covered} of ${checkResult.total} marking points we checked for. ${checkResult.est < item.marks ? 'The red ✗ points below are still missing, and they are exactly the marks you would lose.' : "The red ✗ points below are what is wrong or missing in YOUR answer — fix those first, don’t just read the model answer."}`
                  : `You covered ${checkResult.covered} of ${checkResult.total} marking points we checked for, and no wrong moves were spotted. Now compare your wording with the model answer to sharpen it.`}
            </p>
            <div>
              {checkResult.flags.map((f, i) => (
                <div key={i} className="wrong-flag">⚠️ What’s wrong: {f}</div>
              ))}
            </div>
            <ul className="check-list">
              {checkResult.results.map((r, i) => (
                <li key={i} className={r.got ? 'got' : 'missed'}>
                  <span className="ic">{r.got ? '✓' : '✗'}</span>
                  <div>
                    <strong>{r.got ? 'You wrote this: ' : 'WRONG / MISSING in your answer: '}</strong>{r.l}
                    {!r.got && <small style={{ display: 'block', color: 'var(--muted)', fontWeight: 600, marginTop: 2 }}>Your answer doesn't mention this — an examiner can't award this mark. Add a sentence about it, in your own words, linked to the scenario.</small>}
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ margin: '12px 0 0', fontSize: '.92rem' }}><strong>Fix the red ✗ points in your answer above, then check again.</strong> The box border turns red when points are missing or wrong, amber when you’re part-way there, and green when you’ve covered enough for full marks. Only look at the model answer after you’ve tried fixing it.</p>
          </div>
        )}

        {revealed && checkResult && (
          <div className="mark-guide show">
            <h4>Marking points — what YOU got, and what YOU missed</h4>
            <p style={{ margin: 0, fontSize: '.94rem' }}>Each point is marked against your answer above: <strong style={{ color: 'var(--green)' }}>✓ You wrote this</strong> or <strong style={{ color: 'var(--red)' }}>✗ You missed this — this is what was wrong</strong>. Examiners can only award marks for points you actually wrote down — compare the red points with your answer, don’t just copy the model.</p>
            <ul className="mark-points">
              {item.points.map((pt, idx) => {
                const res = checkResult.results[idx];
                const got = res ? res.got : false;
                const show = answer.trim().length > 0;
                return (
                  <li key={idx} className={show ? (got ? 'got' : 'missed') : ''}>
                    <span>{pt}</span>
                    {show && <span className="tag">{got ? '✓ You wrote this' : '✗ You missed this'}</span>}
                  </li>
                );
              })}
            </ul>
            <div className="model-box"><strong>Model answer (one way to score full marks):</strong><p style={{ margin: '6px 0 0' }}>{item.model}</p></div>
            <div className="exam-link" style={{ marginTop: 12 }}><strong>Examiner tip:</strong> {item.tip}</div>
          </div>
        )}

        {revealed && (
          <div className="self-mark show">
            <strong style={{ fontFamily: '"Avenir Next","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif' }}>Mark yourself honestly — how did you do?</strong>
            <div className="row">
              <button className="btn" style={{ background: 'var(--green)', color: '#fff' }} onClick={() => selfMark('full')}>🏆 Full / nearly full marks (+20 XP)</button>
              <button className="btn btn-amber" onClick={() => selfMark('part')}>↗️ Partly — I missed some points (+10 XP)</button>
              <button className="btn btn-ghost" onClick={() => selfMark('miss')}>📚 Not yet — I'll revise &amp; retry (+5 XP)</button>
            </div>
          </div>
        )}
      </div>

      <div style={{ height: 16 }} />
      <div className="tips" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="tip"><h3>📝 What a full mock paper feels like</h3><p>The Unit 11 assessment mixes short Identify / Describe questions with longer Explain and Discuss / Evaluate questions based on a scenario. Practise moving on when time is up — in the mock above you get 5 questions and 25 minutes, just like working at roughly 1 minute per mark plus reading time.</p></div>
        <div className="tip"><h3>🎯 Before you reveal any answer</h3><ul><li>Underline the command word and the marks.</li><li>Plan one distinct point per mark (plus development for longer questions).</li><li>Use names, data and systems from the scenario — never write a generic answer.</li><li>Finish with impact: confidentiality, integrity, availability, cost, reputation or the law.</li></ul></div>
      </div>
    </>
  );
}
