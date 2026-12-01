import { useState } from 'react';
import { quizBank } from '../../data/quizBank.js';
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

/**
 * Game 1 — Quick-fire multiple choice quiz. Length is gated by the learner's current level.
 * @returns {JSX.Element}
 */
export default function QuizGame() {
  const { addXP, currentLevelDef } = useProgress();
  const [order, setOrder] = useState([]);
  const [pos, setPos] = useState(-1);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(-1);
  const [feedback, setFeedback] = useState('');
  const [btnLabel, setBtnLabel] = useState('▶ Start quiz');
  const [text, setText] = useState('Press start — your quiz length grows with your level (6 questions at Level 1, up to 14).');

  const quizLen = currentLevelDef().quizQ;
  const total = pos === -1 ? quizLen : order.length;

  function startOrAdvance() {
    if (pos === -1 || pos >= order.length) {
      const qOrder = shuffleArr(quizBank).slice(0, quizLen);
      setOrder(qOrder);
      setPos(0);
      setScore(0);
      setAnswered(false);
      setSelected(-1);
      setFeedback('');
      setText('Q1. ' + qOrder[0].q);
      setBtnLabel('Answer a question first…');
      return;
    }
    if (!answered) return;
    const nextPos = pos + 1;
    if (nextPos >= order.length) {
      const qpct = order.length ? score / order.length : 0;
      setText('Quiz complete! You scored ' + score + ' / ' + order.length + ' at Level ' + currentLevelDef().level + '.');
      setFeedback(qpct >= 0.8 ? '🏆 Exam-ready on this round! Try the scenario game next — or level up for a longer quiz.' : qpct >= 0.5 ? 'Good progress — re-read the explanations for the ones you missed and try again.' : 'Keep going — revisit the notes above, then retake. Every attempt builds recall.');
      setBtnLabel('↺ Play again');
      setPos(-1);
      if (qpct >= 0.8) addXP(50, 'Quiz smashed');
      return;
    }
    setPos(nextPos);
    setAnswered(false);
    setSelected(-1);
    setFeedback('');
    setText('Q' + (nextPos + 1) + '. ' + order[nextPos].q);
    setBtnLabel('Answer a question first…');
  }

  function answer(i) {
    if (answered) return;
    const item = order[pos];
    setAnswered(true);
    setSelected(i);
    if (i === item.a) { setScore((s) => s + 1); addXP(10); }
    setFeedback((i === item.a ? '✅ <strong>Correct!</strong> ' : '❌ <strong>Not quite.</strong> ') + item.e);
    setBtnLabel(pos === order.length - 1 ? 'See my result →' : 'Next question →');
  }

  const inQuestion = pos !== -1 && pos < order.length;
  const progressPct = inQuestion ? (pos / Math.max(1, order.length)) * 100 : (pos === -1 && order.length ? 100 : 0);
  const item = inQuestion ? order[pos] : null;

  return (
    <article className="game" aria-label="Quiz game">
      <div className="score-row"><span className="pill">GAME 1 • QUICK-FIRE QUIZ</span><span className="pill">Score <b>{score}</b> / <span>{total}</span></span></div>
      <p className="sub" style={{ marginTop: 8 }}>Level {currentLevelDef().level} quiz: {quizLen} questions. {quizLen < 14 ? 'Level up to unlock a longer quiz.' : 'Full quiz unlocked — keep climbing for expert & distinction challenges.'}</p>
      <div className="progress"><i style={{ width: progressPct + '%' }} /></div>
      <div>
        <p className="qtext">{text}</p>
        <div className="opts">
          {item && item.o.map((opt, i) => {
            let cls = 'opt';
            if (answered) {
              if (i === item.a) cls += ' correct';
              else if (i === selected) cls += ' wrong';
            }
            return <button key={i} className={cls} onClick={() => answer(i)}>{opt}</button>;
          })}
        </div>
        <div className={'feedback' + (feedback ? ' show' : '')} dangerouslySetInnerHTML={{ __html: feedback }} />
        <div className="row"><button className="btn btn-teal" onClick={startOrAdvance}>{btnLabel}</button></div>
      </div>
    </article>
  );
}
