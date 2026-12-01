import QuizGame from './games/QuizGame.jsx';
import Flashcards from './games/Flashcards.jsx';
import OrderGame from './games/OrderGame.jsx';
import ScenarioGame from './games/ScenarioGame.jsx';
import RiskAssessorGame from './games/RiskAssessorGame.jsx';
import ExplainThreatGame from './games/ExplainThreatGame.jsx';

/**
 * Games page: the risk-assessment "learn first" explainer plus all 6 revision games.
 * @returns {JSX.Element}
 */
export default function PlayPage() {
  return (
    <main className="wrap">
      <section id="play">
        <div className="section-head"><div className="label">// Games — Active Revision</div><h2>Play to revise 🎮</h2><p>Earn XP across all six games — including the new Risk Assessor and Explain the Threat games below. Getting a question wrong and reading the explanation teaches you more than getting it right by guessing — so don't fear mistakes here.</p></div>

        <div className="risk-learn" aria-label="Learn what a risk assessment is">
          <div className="label">// Learn First — Risk Assessment</div>
          <h3 style={{ fontSize: '1.35rem', marginBottom: 8 }}>What a risk assessment should be — and do</h3>
          <p style={{ color: 'var(--muted)', margin: 0 }}>A <strong style={{ color: 'var(--ink)' }}>risk assessment</strong> is a structured way of deciding <em>what could go wrong, how likely it is, how bad it would be, and what to do about it — before it happens</em>. Organisations do it to protect assets (data, systems, people, money, reputation) and to spend time and money on the biggest risks first, not the scariest-sounding ones. In the exam, a good risk assessment answer always names the asset, the threat, the vulnerability, likelihood, impact, the overall risk, and a control that actually stops or reduces that specific threat.</p>
          <div className="risk-steps">
            <div className="risk-step"><span className="n">STEP 1</span><b>Identify the assets</b><span>What are we protecting? Student records, exam data, finance systems, the network, staff logins.</span></div>
            <div className="risk-step"><span className="n">STEP 2</span><b>Identify threats &amp; vulnerabilities</b><span>What could attack it (phishing, ransomware, insider) and what weakness lets it in (weak passwords, no training, unpatched software)?</span></div>
            <div className="risk-step"><span className="n">STEP 3</span><b>Judge likelihood</b><span>How likely is it to happen here, now? Use evidence — has it happened before? Are attacks common? Is the weakness easy to exploit?</span></div>
            <div className="risk-step"><span className="n">STEP 4</span><b>Judge impact</b><span>If it happened, how bad? Loss of confidentiality, integrity or availability, plus cost, downtime, fines and reputation.</span></div>
            <div className="risk-step"><span className="n">STEP 5</span><b>Work out the overall risk</b><span>Combine likelihood × impact using the matrix below. High likelihood + high impact = act now. Low + low = monitor.</span></div>
            <div className="risk-step"><span className="n">STEP 6</span><b>Choose controls, then review</b><span>Pick a control that stops or reduces <em>that</em> threat, check what risk is left (residual risk), and review after changes or incidents.</span></div>
          </div>
          <div className="formula">RISK &nbsp;=&nbsp; <strong>LIKELIHOOD × IMPACT</strong> &nbsp;•&nbsp; a threat only becomes a serious risk when a vulnerability lets it reach a valuable asset</div>
          <table className="matrix" aria-label="Risk matrix: likelihood by impact">
            <tbody>
              <tr><th></th><th>Impact: Low</th><th>Impact: Medium</th><th>Impact: High</th></tr>
              <tr><th>Likelihood: High</th><td className="med">MEDIUM (3)</td><td className="high">HIGH (6)</td><td className="crit">CRITICAL (9)</td></tr>
              <tr><th>Likelihood: Medium</th><td className="low">LOW (2)</td><td className="med">MEDIUM (4)</td><td className="high">HIGH (6)</td></tr>
              <tr><th>Likelihood: Low</th><td className="low">LOW (1)</td><td className="low">LOW (2)</td><td className="med">MEDIUM (3)</td></tr>
            </tbody>
          </table>
          <div className="sentence-box"><strong>✍️ Explain any threat like this in the exam:</strong><br />“The asset is <em>[data/system]</em>. The threat is <em>[name it]</em> — it works by <em>[how it works]</em>, exploiting <em>[vulnerability]</em>. Likelihood is <em>[low/medium/high]</em> because <em>[evidence]</em>. Impact is <em>[low/medium/high]</em> because it would damage <em>[confidentiality / integrity / availability + cost or reputation]</em>. So the overall risk is <em>[level]</em>. To stop or reduce it, the organisation should <em>[specific control]</em>, because this <em>[blocks / prevents / detects it in this specific way]</em>, leaving a lower residual risk.”</div>
        </div>

        <div className="games-grid">
          <QuizGame />
          <Flashcards />
          <OrderGame />
          <ScenarioGame />
        </div>

        <div style={{ height: 16 }} />
        <div className="games-grid">
          <RiskAssessorGame />
        </div>

        <div style={{ height: 16 }} />
        <ExplainThreatGame />
      </section>
    </main>
  );
}
