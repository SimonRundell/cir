import ScoreCheck from './practice/ScoreCheck.jsx';
import WrittenPractice from './practice/WrittenPractice.jsx';

/**
 * Exam Practice page: the 100-question auto-marked Score Check plus written exam practice.
 * @returns {JSX.Element}
 */
export default function PracticePage() {
  return (
    <main className="wrap">
      <section id="practice">
        <div className="section-head"><div className="label">// Exam Practice — Write, Check, Improve</div><h2>Practise Unit 11 exam questions</h2><p>Two ways to practise: <strong>1) Score Check</strong> — 100 auto-marked questions where <strong>you pick how many you want</strong>: 10, 20, 30, 50 or the full 100, at any level. The site tells you instantly if you are right or wrong, and you get a full right / wrong review and overall score at the end. <strong>2) Written practice</strong> — read the scenario, spot the command word, write Point → Explain → Link, then press <strong>Check my answer</strong>: the site reads what you wrote in the box and shows you in red exactly which marking points you missed or got wrong (not just the correct answer), before you compare with the model.</p></div>

        <ScoreCheck />
        <WrittenPractice />
      </section>
    </main>
  );
}
