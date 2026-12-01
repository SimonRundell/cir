import { useState } from 'react';
import { scenarios } from '../../data/scenarios.js';
import { useProgress } from '../../context/ProgressContext.jsx';

/**
 * Game 4 — scenario challenge: pick the best first response to a real exam-style scenario.
 * @returns {JSX.Element}
 */
export default function ScenarioGame() {
  const { addXP } = useProgress();
  const [pos, setPos] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(-1);
  const [feedback, setFeedback] = useState('');

  const s = scenarios[pos];

  function answer(i) {
    if (answered) return;
    setAnswered(true);
    setSelected(i);
    if (i === s.a) { setStreak((v) => v + 1); addXP(15, 'Good call'); } else { setStreak(0); }
    setFeedback((i === s.a ? '✅ <strong>Best response.</strong> ' : '❌ <strong>Better option available.</strong> ') + s.e);
  }

  function next() {
    setPos((pos + 1) % scenarios.length);
    setAnswered(false);
    setSelected(-1);
    setFeedback('');
  }

  return (
    <article className="game" aria-label="Scenario challenge">
      <div className="score-row"><span className="pill">GAME 4 • SCENARIO CHALLENGE</span><span className="pill">Streak: <b>{streak}</b> 🔥</span></div>
      <h3 style={{ marginTop: 10 }}>What would YOU do?</h3>
      <p className="sub">Real exam-style scenarios. Pick the best first response.</p>
      <p className="qtext">{s.t}</p>
      <div className="opts">
        {s.o.map((opt, i) => {
          let cls = 'opt';
          if (answered) {
            if (i === s.a) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          }
          return <button key={i} className={cls} onClick={() => answer(i)}>{opt}</button>;
        })}
      </div>
      <div className={'feedback' + (feedback ? ' show' : '')} dangerouslySetInnerHTML={{ __html: feedback }} />
      <div className="row"><button className="btn btn-amber" onClick={next}>Next scenario →</button></div>
    </article>
  );
}
