import { useState } from 'react';
import { orderItems, correctOrder } from '../../data/orderGame.js';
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

function freshDisplay() {
  return shuffleArr(orderItems.map((t, i) => ({ t, orig: i })));
}

const HINTS = ['spotting & confirming', 'escalating & activating the plan', 'stopping the spread', 'removing the cause', 'getting back safely', 'learning lessons'];

/**
 * Game 3 — put the 6 incident-response actions into the correct order.
 * @returns {JSX.Element}
 */
export default function OrderGame() {
  const { addXP } = useProgress();
  const [display, setDisplay] = useState(freshDisplay);
  const [picked, setPicked] = useState([]);
  const [feedback, setFeedback] = useState('');

  function pick(orig) {
    if (picked.includes(orig)) return;
    const expected = correctOrder[picked.length];
    if (orig === expected) {
      const next = picked.concat(orig);
      setPicked(next);
      if (next.length === 6) {
        setFeedback('🏆 Perfect order! Detect → Report → Contain (isolate) → Eradicate → Recover → Review. That sequence is exam gold.');
        addXP(40, 'Incident ordered perfectly');
      } else {
        setFeedback('✅ Correct — that is step ' + next.length + ' of 6.');
      }
    } else {
      setFeedback('❌ Not that one yet. Think: what must happen before "' + orderItems[orig] + '"? Hint — the next step is about ' + HINTS[picked.length] + '.');
    }
  }

  function reset() {
    setPicked([]);
    setDisplay(freshDisplay());
    setFeedback('');
  }

  return (
    <article className="game light" aria-label="Order the response stages">
      <div className="score-row"><span className="pill">GAME 3 • INCIDENT ORDER</span><span className="pill">Placed: <b>{picked.length}</b> / 6</span></div>
      <h3 style={{ marginTop: 10 }}>Put the response in order</h3>
      <p className="sub">A school network has just been hit. Tap the actions in the order they should happen, 1 → 6.</p>
      <div className="order-list">
        {display.map((item) => {
          const idx = picked.indexOf(item.orig);
          return (
            <button key={item.orig} className={'order-item' + (idx > -1 ? ' picked' : '')} onClick={() => pick(item.orig)}>
              <span className="order-num">{idx > -1 ? idx + 1 : '?'}</span><span>{item.t}</span>
            </button>
          );
        })}
      </div>
      <div className={'feedback' + (feedback ? ' show' : '')} style={{ background: 'var(--surface2)', color: 'var(--ink)' }}>{feedback}</div>
      <div className="row"><button className="btn btn-ghost" onClick={reset}>↺ Reset game</button></div>
    </article>
  );
}
