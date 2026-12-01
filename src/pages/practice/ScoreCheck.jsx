import { useState } from 'react';
import { examBank100 } from '../../data/examBank100.js';
import { useProgress } from '../../context/ProgressContext.jsx';

/** Fisher-Yates shuffle, returns a new shuffled copy. */
function shuffleArr(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const COUNTS = [10, 20, 30, 50, 100];
const AIM_NAMES = { A: 'Threats', B: 'Protection', C: 'Response', D: 'Review, Law & Risk' };
const LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Score Check: the 100-question auto-marked test. The learner picks a size (10/20/30/50/100,
 * never level-locked) and an aim filter, answers with instant feedback, then reviews
 * every right/wrong answer at the end.
 * @returns {JSX.Element}
 */
export default function ScoreCheck() {
  const { recordBestScore, addXP } = useProgress();
  const [count, setCount] = useState(10);
  const [aimFilter, setAimFilter] = useState('all');
  const [phase, setPhase] = useState('setup');
  const [testList, setTestList] = useState([]);
  const [pos, setPos] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);
  const [chosenCurrent, setChosenCurrent] = useState(-1);
  const [reviewFilter, setReviewFilter] = useState('all');

  function pool() {
    return aimFilter === 'all' ? examBank100.slice() : examBank100.filter((x) => x.aim === aimFilter);
  }

  function start() {
    const p = shuffleArr(pool());
    const list = p.slice(0, Math.min(count, p.length));
    setTestList(list);
    setPos(0);
    setAnswers([]);
    setAnsweredCurrent(false);
    setChosenCurrent(-1);
    setPhase('test');
  }

  function answer(chosen) {
    if (answeredCurrent) return;
    const item = testList[pos];
    const isCorrect = chosen === item.a;
    setAnswers((a) => a.concat([{ item, chosen, correct: isCorrect }]));
    setAnsweredCurrent(true);
    setChosenCurrent(chosen);
    if (isCorrect) addXP(10, 'Correct answer');
  }

  function next() {
    if (!answeredCurrent) return;
    if (pos >= testList.length - 1) finish(false);
    else { setPos(pos + 1); setAnsweredCurrent(false); setChosenCurrent(-1); }
  }

  function quit() {
    if (answers.length === 0) { setPhase('setup'); return; }
    finish(true);
  }

  function finish(early) {
    setPhase('results');
    setReviewFilter('all');
    const total = answers.length;
    const score = answers.filter((a) => a.correct).length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    if (total > 0) recordBestScore(pct);
    if (pct >= 80 && !early) addXP(50, 'Score Check smashed');
  }

  const poolSize = pool().length;
  const current = phase === 'test' ? testList[pos] : null;
  const correctSoFar = answers.filter((a) => a.correct).length;
  const wrongSoFar = answers.filter((a) => !a.correct).length;

  const total = answers.length;
  const score = answers.filter((a) => a.correct).length;
  const pct = total ? Math.round((score / total) * 100) : 0;
  const byAim = {};
  answers.forEach((a) => { if (!byAim[a.item.aim]) byAim[a.item.aim] = { c: 0, t: 0 }; byAim[a.item.aim].t++; if (a.correct) byAim[a.item.aim].c++; });
  const breakdownParts = LETTERS.filter((k) => byAim[k]).map((k) => `Aim ${k}: ${byAim[k].c}/${byAim[k].t}`);
  const gradeMsg = pct >= 80 ? '🏆 Exam-ready — excellent work!' : pct >= 60 ? '✅ Good — review your wrong answers below and you will push this higher.' : pct >= 40 ? '↗️ Getting there — focus on the red questions below, then retake.' : '📚 Keep going — read the explanations for every red question, revisit Learn, then try again.';

  const visibleAnswers = answers.filter((a) => (reviewFilter === 'right' ? a.correct : reviewFilter === 'wrong' ? !a.correct : true));

  return (
    <div className="sc-panel" id="scoreCheck">
      <div className="label" style={{ color: '#7ef0dd' }}>// New — Check Your Score • Auto-Marked</div>
      <h3>Want to know your score? Take the 100-question check ✓</h3>
      <p className="sub">Pick any test size you want — 10, 20, 30, 50 or the full 100 — at any level: tap the size you want, then start. Answer, and the site tells you <strong style={{ color: '#fff' }}>straight away</strong> if you are right or wrong, with the reason. At the end you get your overall score, your percentage, and a full review of <strong style={{ color: '#fff' }}>every question you got right and wrong</strong> — so you know exactly what to revise.</p>

      {phase === 'setup' && (
        <div>
          <div className="sc-label">1 — How many questions?</div>
          <div className="sc-choices" role="group" aria-label="Choose number of questions">
            {COUNTS.map((n) => (
              <button key={n} className={'sc-choice' + (count === n ? ' sel' : '')} onClick={() => setCount(n)}>{n === 100 ? '100 — Full bank' : n}</button>
            ))}
          </div>
          <div className="sc-label">2 — Which topics?</div>
          <div className="sc-choices" role="group" aria-label="Choose topic">
            <button className={'sc-choice small' + (aimFilter === 'all' ? ' sel' : '')} onClick={() => setAimFilter('all')}>All Aims A–D</button>
            {LETTERS.map((a) => (
              <button key={a} className={'sc-choice small' + (aimFilter === a ? ' sel' : '')} onClick={() => setAimFilter(a)}>{a} — {AIM_NAMES[a]}</button>
            ))}
          </div>
          <p style={{ color: '#ffd166', fontSize: '.94rem', margin: '14px 0 0', fontWeight: 700 }}>Pick any size you like — 10, 20, 30, 50 or the full 100 questions. Every size is open at every level.</p>
          <p style={{ color: '#a9c6d1', fontSize: '.92rem', margin: '8px 0 0' }}>
            You picked {count} questions — {Math.min(count, poolSize)} will be picked at random from {aimFilter === 'all' ? 'the full bank of 100' : `Aim ${aimFilter} — ${poolSize} questions available`}. No two tests are the same.
            {count > poolSize ? ` (You chose ${count}, so you will get all ${poolSize} available for this topic.)` : ''}
          </p>
          <div className="row" style={{ marginTop: 14 }}><button className="btn btn-teal" style={{ fontSize: '1.05rem', padding: '14px 24px' }} onClick={start}>▶ Start my test — check my answers as I go</button></div>
        </div>
      )}

      {phase === 'test' && current && (
        <div>
          <div className="score-row"><span className="pill">Question <b>{pos + 1}</b> / <span>{testList.length}</span></span><span className="pill">Score so far: <b>{correctSoFar}</b> correct</span><span className="pill">{wrongSoFar} wrong</span></div>
          <div className="progress"><i style={{ width: (pos / testList.length) * 100 + '%' }} /></div>
          <div className="sc-qbox">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><span className="badge badge-aim">Aim {current.aim} — {AIM_NAMES[current.aim]}</span><span className="badge badge-time">Question {pos + 1} of {testList.length}</span></div>
            <p className="sc-qtext">{current.q}</p>
            <div>
              {current.o.map((opt, i) => {
                let cls = 'sc-opt';
                if (answeredCurrent) {
                  if (i === current.a) cls += ' correct';
                  else if (i === chosenCurrent) cls += ' wrong';
                  else cls += ' dim';
                }
                return (
                  <button key={i} className={cls} onClick={() => answer(i)}>
                    <span className="letter">{LETTERS[i] || ''}</span><span>{opt}</span>
                  </button>
                );
              })}
            </div>
            {answeredCurrent && (
              <div
                className={'sc-feedback show ' + (chosenCurrent === current.a ? 'good' : 'bad')}
                dangerouslySetInnerHTML={{
                  __html: (chosenCurrent === current.a
                    ? '✅ <strong>CORRECT!</strong> '
                    : '❌ <strong>WRONG — the correct answer is: ' + current.o[current.a] + '.</strong> ') + current.e,
                }}
              />
            )}
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn btn-ghost" onClick={quit}>End test early</button>
              <button className="btn btn-teal" disabled={!answeredCurrent} style={!answeredCurrent ? { opacity: 0.5 } : undefined} onClick={next}>
                {!answeredCurrent ? 'Answer first, then Next →' : (pos === testList.length - 1 ? 'Finish — see my score →' : 'Next question →')}
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'results' && (
        <div>
          <div className="sc-result-hero">
            <span className="mono" style={{ fontSize: '.8rem', letterSpacing: '.1em', color: 'var(--accent)', fontWeight: 700 }}>YOUR OVERALL SCORE</span>
            <b className="big"><span>{score}</span> / <span>{total}</span></b>
            <p style={{ margin: '6px 0 0', fontSize: '1.1rem' }}><strong>{pct}%</strong> &nbsp;•&nbsp; <span>{gradeMsg}</span></p>
            <p style={{ margin: '8px 0 0', color: 'var(--muted)' }}>{breakdownParts.join('  •  ')}  •  Wrong answers to revise: {total - score}</p>
            <div className="row" style={{ justifyContent: 'center', marginTop: 14 }}>
              <button className="btn btn-teal" onClick={() => setPhase('setup')}>↺ Take another test</button>
            </div>
          </div>
          <h4 style={{ color: '#fff', margin: '20px 0 4px', fontSize: '1.1rem' }}>What you got right — and what you got wrong</h4>
          <p style={{ color: '#a9c6d1', margin: 0, fontSize: '.94rem' }}>Green = correct. Red = wrong — your answer and the correct answer are both shown, with why, so you can fix it before the real exam.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            <button className="btn btn-ghost" onClick={() => setReviewFilter('all')}>Show all</button>
            <button className="btn" style={{ background: '#1a9e6b', color: '#fff' }} onClick={() => setReviewFilter('right')}>✓ Only correct</button>
            <button className="btn" style={{ background: '#e94f37', color: '#fff' }} onClick={() => setReviewFilter('wrong')}>✗ Only wrong — revise these</button>
          </div>
          <div className="sc-review">
            {visibleAnswers.length === 0 && (
              <div className="sc-review-item"><p style={{ margin: 0 }}>{reviewFilter === 'wrong' ? 'Nothing in this filter — you got everything right in this test! 🏆' : 'Nothing in this filter — try another filter.'}</p></div>
            )}
            {visibleAnswers.map((ans, idx) => (
              <div key={idx} className={'sc-review-item ' + (ans.correct ? 'right' : 'wrongItem')}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span className={'sc-badge ' + (ans.correct ? 'ok' : 'no')}>{ans.correct ? '✓ CORRECT' : '✗ WRONG'}</span>
                  <span className="sc-badge aimB">Aim {ans.item.aim}</span>
                  <span className="sc-badge" style={{ background: 'var(--surface2)' }}>Q{idx + 1}</span>
                </div>
                <h4>{ans.item.q}</h4>
                <p><strong>Your answer ({LETTERS[ans.chosen]}):</strong> {ans.item.o[ans.chosen]}</p>
                {!ans.correct && <p><strong>Correct answer ({LETTERS[ans.item.a]}):</strong> {ans.item.o[ans.item.a]}</p>}
                <p><strong>Why:</strong> {ans.item.e}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 14 }}><button className="btn btn-teal" onClick={() => setPhase('setup')}>↺ Choose a new test</button></div>
        </div>
      )}
    </div>
  );
}
