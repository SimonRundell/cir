import { useState } from 'react';
import { stages } from '../data/stages.js';

/**
 * Response page: the 6-stage incident response timeline, click a stage to reveal its detail.
 * @returns {JSX.Element}
 */
export default function ResponsePage() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <main className="wrap">
      <section id="response">
        <div className="section-head"><div className="label">// Core Model — Tap Each Stage</div><h2>The 6 stages of incident response</h2><p>This sequence appears again and again in the assessment. Tap each stage — then put them in order yourself in Game 3 below.</p></div>
        <div className="timeline">
          {stages.map((st, i) => (
            <button key={st.n} className={'stage' + (i === active ? ' active' : '')} onClick={() => setActive(i)}>
              <span className="num">{st.n}</span><h3>{st.t}</h3><p>{st.s}</p>
            </button>
          ))}
        </div>
        <div className="panel stage-detail">
          <h3>{stage.n} — {stage.t}</h3>
          <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>{stage.d}</p>
        </div>
      </section>
    </main>
  );
}
