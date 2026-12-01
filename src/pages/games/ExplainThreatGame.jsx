import { useState } from 'react';
import { exBank } from '../../data/explainThreat.js';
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

const TAGS = ['WHAT', 'HOW', 'DAMAGE', 'STOP'];

function freshOrder(item) {
  return shuffleArr(item.parts.map((p, i) => ({ tag: p[0], text: p[1], orig: i })));
}

/**
 * Game 6 — Explain the Threat builder: assemble a full-marks explanation in the
 * order What → How → Damage → Stop.
 * @returns {JSX.Element}
 */
export default function ExplainThreatGame() {
  const { addXP } = useProgress();
  const [pos, setPos] = useState(0);
  const [order, setOrder] = useState(() => freshOrder(exBank[0]));
  const [picked, setPicked] = useState([]);
  const [feedback, setFeedback] = useState('');

  const item = exBank[pos];

  function pick(orig) {
    if (picked.includes(orig)) return;
    const expected = picked.length;
    if (orig === expected) {
      const next = picked.concat(orig);
      setPicked(next);
      if (next.length === 4) {
        setFeedback('🏆 Complete chain! What → How → Damage → Stop is exactly how to structure an Explain or Discuss answer.');
        addXP(30, 'Threat explained in full');
      } else {
        setFeedback('✅ Correct — that is part ' + next.length + ' of the chain. Next you need: ' + TAGS[expected + 1] + '.');
      }
    } else {
      const hint = expected === 0 ? 'Start by defining the threat: what IS it?' : expected === 1 ? 'Now explain the mechanism: how does it actually work?' : expected === 2 ? 'Now the consequence: what does it damage — think CIA, cost, reputation?' : 'Finish with the defence matched to this threat.';
      setFeedback('❌ Not yet — the next part of a full-marks explanation is ' + TAGS[expected] + '. ' + hint);
    }
  }

  function loadCase(newPos) {
    setPos(newPos);
    setOrder(freshOrder(exBank[newPos]));
    setPicked([]);
    setFeedback('');
  }

  function next() { loadCase((pos + 1) % exBank.length); }
  function reset() { loadCase(pos); }

  const complete = picked.length === 4;
  const modelText = complete ? item.parts.map((p) => p[1]).join(' ') : '';

  return (
    <article className="game light" aria-label="Explain the threat game">
      <div className="score-row"><span className="pill">GAME 6 • EXPLAIN THE THREAT ✍️</span><span className="pill">Threat <b>{pos + 1}</b> / 4 • Built: <b>{picked.length}</b> / 4</span></div>
      <h3 style={{ marginTop: 10 }}>Build a full-marks explanation</h3>
      <p className="sub">Examiners award marks in a chain: <strong>What it is → How it works → What it damages → How to stop it</strong>. Tap the four sentences for this threat in that order — at the end you'll see the model paragraph you just built, ready to copy into your exam technique.</p>
      <p className="qtext" style={{ color: 'var(--ink)' }}>Threat: {item.name} — build: What it is → How it works → What it damages → How to stop it</p>
      <div className="order-list">
        {order.map((p) => {
          const idx = picked.indexOf(p.orig);
          return (
            <button key={p.orig} className={'builder-item' + (idx > -1 ? ' picked' : '')} onClick={() => pick(p.orig)}>
              <span className="builder-tag">{p.tag}</span><span>{p.text}</span>
              {idx > -1 && <span className="order-num" style={{ marginLeft: 'auto', display: 'grid' }}>{idx + 1}</span>}
            </button>
          );
        })}
      </div>
      <div className={'feedback' + (feedback ? ' show' : '')} style={{ background: 'var(--surface2)', color: 'var(--ink)' }}>{feedback}</div>
      <div className={'model-para' + (complete ? ' show' : '')}><strong>Your full-marks paragraph:</strong><p style={{ margin: '6px 0 0' }}>{modelText}</p></div>
      <div className="row"><button className="btn btn-teal" onClick={next}>Next threat →</button><button className="btn btn-ghost" onClick={reset}>↺ Rebuild this one</button></div>
    </article>
  );
}
