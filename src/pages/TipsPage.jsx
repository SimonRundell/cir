/**
 * Exam Tips page: command-word decoder, exam technique tips, a 7-day revision sprint
 * and a night-before checklist.
 * @returns {JSX.Element}
 */
export default function TipsPage() {
  return (
    <main className="wrap">
      <section id="tips">
        <div className="section-head"><div className="label">// Exam Tips</div><h2>How to turn knowledge into marks</h2></div>
        <div className="tips">
          <div className="tip"><h3>🧭 Decode the command word</h3><ul><li><strong>Identify / State</strong> — short point, no explanation.</li><li><strong>Describe</strong> — what it is + key features.</li><li><strong>Explain</strong> — point + <em>because / so that…</em></li><li><strong>Discuss / Evaluate</strong> — both sides, then a justified conclusion.</li></ul></div>
          <div className="tip"><h3>✍️ Use the scenario — always</h3><p>Examiners award marks for applying knowledge to the case study in front of you. Name the organisation, its data, its users. Generic answers plateau at mid-band marks.</p></div>
          <div className="tip"><h3>🔗 Point → Explain → Link</h3><p>Make a point, explain how it works, link it to impact on the scenario. Three linked sentences beat a long list of one-word answers on longer questions.</p></div>
          <div className="tip"><h3>⏱️ Manage your time</h3><p>Roughly one minute per mark is a safe guide. Stuck? Move on and return — an unanswered 8-marker costs far more than a tricky 2-marker.</p></div>
          <div className="tip"><h3>🔁 Revise actively</h3><p>20 minutes of quiz + flashcards beats 2 hours of highlighting. Space it out: today, tomorrow, in 3 days, in a week. Teach a term to someone else — if you can explain it, you know it.</p></div>
          <div className="tip"><h3>🚫 Mistakes that cost marks</h3><ul><li>Confusing virus / worm / trojan.</li><li>Saying “hackers” with no type or motive.</li><li>One defence with no layering.</li><li>Forgetting the law &amp; reporting (ICO 72 hrs).</li></ul></div>
        </div>

        <div style={{ height: 16 }} />
        <div className="plan">
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>Your 7-day revision sprint</h3>
            <ol>
              <li><strong>Day 1–2:</strong> Read Threats &amp; Defences notes, do the flashcards.</li>
              <li><strong>Day 3:</strong> Learn the 6 response stages until you can write them from memory.</li>
              <li><strong>Day 4:</strong> Law &amp; forensics notes + quiz until you score 8/10+.</li>
              <li><strong>Day 5:</strong> Scenario game + write two timed long answers.</li>
              <li><strong>Day 6:</strong> Glossary sweep — look up every term you can't explain.</li>
              <li><strong>Day 7:</strong> Light review only. Sleep well — memory consolidates overnight.</li>
            </ol>
          </div>
          <div>
            <h3 style={{ marginBottom: 10 }}>Night-before checklist</h3>
            <ul className="checklist">
              <li>☐ I can list 6 malware types with differences</li>
              <li>☐ I can order the 6 response stages</li>
              <li>☐ I can explain CIA + give an example of each</li>
              <li>☐ I know CMA 1990 &amp; the 72-hour ICO rule</li>
              <li>☐ I can match 5 defences to the threats they stop</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
