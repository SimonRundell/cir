import { useState } from 'react';
import { raBank } from '../../data/riskAssessor.js';
import { useProgress } from '../../context/ProgressContext.jsx';

/**
 * Converts a likelihood*impact score (1-9) into its risk-matrix label and colour.
 * @param {number} score
 * @returns {[string, string]}
 */
function riskLevel(score) {
  return score >= 9 ? ['CRITICAL', '#e94f37'] : score >= 6 ? ['HIGH', '#e67e22'] : score >= 3 ? ['MEDIUM', '#b8860b'] : ['LOW', '#1a9e6b'];
}

const WORD = ['', 'low', 'medium', 'high'];

/**
 * Game 5 — Risk Assessor: rate likelihood and impact for a scenario, then pick the control
 * that actually stops the threat.
 * @returns {JSX.Element}
 */
export default function RiskAssessorGame() {
  const { addXP } = useProgress();
  const [pos, setPos] = useState(0);
  const [score, setScore] = useState(0);
  const [selL, setSelL] = useState(0);
  const [selI, setSelI] = useState(0);
  const [rated, setRated] = useState(false);
  const [controlled, setControlled] = useState(false);
  const [selectedControl, setSelectedControl] = useState(-1);
  const [feedback, setFeedback] = useState('');
  const [controlFeedback, setControlFeedback] = useState('');

  const c = raBank[pos];

  function setRate(kind, val) {
    if (rated) return;
    if (kind === 'L') setSelL(val); else setSelI(val);
  }

  function checkRisk() {
    if (rated) return;
    if (!selL || !selI) { setFeedback('Pick BOTH a likelihood and an impact first — a risk assessment needs both judgements, with reasons.'); return; }
    setRated(true);
    const myScore = selL * selI, trueScore = c.L * c.I;
    const myLvl = riskLevel(myScore), trueLvl = riskLevel(trueScore);
    const likeOk = selL === c.L, impOk = selI === c.I;
    if (likeOk && impOk) { setScore((s) => s + 2); addXP(15, 'Risk rated correctly'); }
    else if (myLvl[0] === trueLvl[0]) { setScore((s) => s + 1); addXP(5, 'Right risk level'); }
    setFeedback(
      `<strong>Your rating: ${selL} × ${selI} = ${myScore} (${myLvl[0]})</strong> &nbsp;•&nbsp; <strong>Assessor rating: ${c.L} × ${c.I} = ${trueScore} (${trueLvl[0]})</strong><br>` +
      (likeOk ? '✅ Likelihood right. ' : 'Likelihood: the assessor chose ' + c.L + '. ') + c.Lwhy + '<br>' +
      (impOk ? '✅ Impact right. ' : 'Impact: the assessor chose ' + c.I + '. ') + c.Iwhy + '<br>' +
      `<em>Exam sentence:</em> “Likelihood is ${WORD[c.L]} and impact is ${WORD[c.I]}, so the overall risk is <strong>${trueLvl[0]}</strong> — this must be dealt with ${trueScore >= 6 ? 'immediately.' : trueScore >= 3 ? 'soon, with a planned control.' : 'proportionately: plan, monitor and review.'}” Now choose the control that stops it.`
    );
  }

  function answerControl(i) {
    if (controlled) return;
    setControlled(true);
    setSelectedControl(i);
    if (i === c.ca) {
      setScore((s) => s + 2);
      addXP(15, 'Threat stopped');
      setControlFeedback('✅ <strong>Best control.</strong> ' + c.ce + '<br><strong>Residual risk:</strong> lower, but not zero — review it regularly and after any incident. That last sentence is what turns a good exam answer into a full-marks one.');
    } else {
      setControlFeedback('❌ <strong>That control does not stop this threat.</strong> ' + c.ce + '<br>Match the control to the threat: ask “does this block, prevent or detect <em>this specific attack</em>?”');
    }
  }

  function renderNext() {
    setPos((pos + 1) % raBank.length);
    resetCase();
  }
  function resetCase() {
    setSelL(0); setSelI(0); setRated(false); setControlled(false); setSelectedControl(-1);
    setFeedback(''); setControlFeedback('');
  }
  function restart() {
    setPos(0); setScore(0); resetCase();
  }

  return (
    <article className="game" aria-label="Risk assessment game" style={{ gridColumn: '1/-1' }}>
      <div className="score-row"><span className="pill">GAME 5 • RISK ASSESSOR 🧭</span><span className="pill">Case <b>{pos + 1}</b> / 6 • Score <b>{score}</b></span></div>
      <h3 style={{ marginTop: 10 }}>Assess the risk — then stop it</h3>
      <p className="sub">Work like a real risk assessor: break the case into asset, threat and vulnerability, rate likelihood and impact, get the overall risk from the matrix, then choose the control that actually stops it.</p>
      <div className="progress"><i style={{ width: (pos / raBank.length) * 100 + '%' }} /></div>
      <p className="qtext">{c.title}: {c.scenario}</p>
      <div className="ra-breakdown">
        <div><b>Asset — what is at risk?</b><span>{c.asset}</span></div>
        <div><b>Threat — what could attack it?</b><span>{c.threat}</span></div>
        <div><b>Vulnerability — what lets it in?</b><span>{c.vuln}</span></div>
      </div>
      <div className="rate-row">
        <div className="rate-group"><h4>1. Likelihood — how likely is this here?</h4><div className="rate-btns">
          {[1, 2, 3].map((v) => (
            <button key={v} className={'rate-btn' + (selL === v ? ' sel' : '')} onClick={() => setRate('L', v)}>{v === 1 ? 'Low (1)' : v === 2 ? 'Medium (2)' : 'High (3)'}</button>
          ))}
        </div></div>
        <div className="rate-group"><h4>2. Impact — how bad if it happens?</h4><div className="rate-btns">
          {[1, 2, 3].map((v) => (
            <button key={v} className={'rate-btn' + (selI === v ? ' sel' : '')} onClick={() => setRate('I', v)}>{v === 1 ? 'Low (1)' : v === 2 ? 'Medium (2)' : 'High (3)'}</button>
          ))}
        </div></div>
      </div>
      <div className="row"><button className="btn btn-teal" onClick={checkRisk}>{rated ? 'Risk rated ✓ — now pick a control below' : 'Calculate my risk rating →'}</button></div>
      <div className={'feedback' + (feedback ? ' show' : '')} dangerouslySetInnerHTML={{ __html: feedback }} />
      {rated && (
        <div>
          <p className="qtext" style={{ fontSize: '1rem' }}>3. Now stop it — which control best reduces THIS risk?</p>
          <div className="opts">
            {c.controls.map((opt, i) => {
              let cls = 'opt';
              if (controlled) {
                if (i === c.ca) cls += ' correct';
                else if (i === selectedControl) cls += ' wrong';
              }
              return <button key={i} className={cls} onClick={() => answerControl(i)}>{opt}</button>;
            })}
          </div>
          <div className={'feedback' + (controlFeedback ? ' show' : '')} dangerouslySetInnerHTML={{ __html: controlFeedback }} />
        </div>
      )}
      <div className="row"><button className="btn btn-amber" onClick={renderNext}>Next case →</button><button className="btn btn-outline" onClick={restart}>↺ Restart cases</button></div>
    </article>
  );
}
