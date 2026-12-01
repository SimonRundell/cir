import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const TABS = [
  { id: 'threats', label: '⚠️ Threats & Malware' },
  { id: 'defences', label: '🔒 Defences' },
  { id: 'response', label: '🚨 Incident Response' },
  { id: 'forensics', label: '🔍 Law, Impact & Forensics' },
];

/**
 * Learn page: tabbed study notes covering Aims A-D (threats, defences, incident response
 * and forensics/law), deep-linkable from the Home page's aim buttons via navigation state.
 * @returns {JSX.Element}
 */
export default function LearnPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [tab, setTab] = useState(location.state?.tab || 'threats');

  useEffect(() => {
    if (location.state?.tab) {
      setTab(location.state.tab);
      navigate(location.pathname, { replace: true, state: {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  return (
    <main className="wrap">
      <section id="learn">
        <div className="section-head"><div className="label">// Study Notes — Read Through</div><h2>Learn the material</h2><p>Short, exam-focused notes. Read one topic, then test yourself in the games below before moving on — that's active revision, and it sticks far better than re-reading.</p></div>

        <div className="tabs" role="tablist" aria-label="Topics">
          {TABS.map((t) => (
            <button key={t.id} className="tab" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>

        {tab === 'threats' && (
          <div className="panel">
            <h3>A — Cyber threats, attackers &amp; vulnerabilities</h3>
            <p>A <strong>threat</strong> is something that could harm a system. A <strong>vulnerability</strong> is a weakness it exploits. Risk = Threat × Vulnerability × Impact.</p>
            <div className="panel-grid">
              <div className="mini"><h4>🦠 Malware — know the differences</h4><ul>
                <li><strong>Virus</strong> — attaches to a file, needs a human to spread it.</li>
                <li><strong>Worm</strong> — spreads by itself across networks, no host file needed.</li>
                <li><strong>Trojan</strong> — looks legitimate, hides malicious code inside.</li>
                <li><strong>Ransomware</strong> — encrypts files and demands payment.</li>
                <li><strong>Spyware / Keylogger</strong> — secretly monitors and records activity / keystrokes.</li>
                <li><strong>Rootkit</strong> — hides malware deep in the system, hard to detect.</li></ul></div>
              <div className="mini"><h4>🎣 Social engineering — attacking people</h4><ul>
                <li><strong>Phishing</strong> — fake emails/messages to steal credentials.</li>
                <li><strong>Spear phishing</strong> — targeted, personalised phishing.</li>
                <li><strong>Vishing / Smishing</strong> — by voice call / by SMS.</li>
                <li><strong>Baiting</strong> — infected USB or tempting download left to be found.</li>
                <li><strong>Pretexting &amp; shoulder surfing</strong> — inventing a story, or watching a screen/PIN.</li></ul></div>
              <div className="mini"><h4>💥 Network &amp; system attacks</h4><ul>
                <li><strong>DDoS</strong> — floods a service (often via a botnet) until it falls over.</li>
                <li><strong>Man-in-the-Middle</strong> — intercepts communication between two parties.</li>
                <li><strong>SQL injection</strong> — malicious code in input fields attacks the database.</li>
                <li><strong>Brute force</strong> — tries every password combination.</li>
                <li><strong>Zero-day</strong> — exploits a flaw before a patch exists.</li></ul></div>
              <div className="mini"><h4>👤 Attackers &amp; vulnerabilities</h4><ul>
                <li><strong>White hat</strong> — ethical, authorised. <strong>Black hat</strong> — criminal. <strong>Grey hat</strong> — in between.</li>
                <li>Also: hacktivists, state-sponsored actors, insiders (disgruntled staff).</li>
                <li>Vulnerabilities: unpatched software, weak passwords, misconfiguration, outdated systems, untrained staff.</li></ul></div>
            </div>
            <div className="panel-grid"><div className="mini" style={{ gridColumn: '1/-1' }}><h4>🧭 Risk assessment — what it should include</h4><ul>
                <li><strong>Asset</strong> — what you are protecting (data, systems, people, reputation).</li>
                <li><strong>Threat + vulnerability</strong> — what could attack it, and the weakness it exploits.</li>
                <li><strong>Likelihood × Impact = Risk</strong> — judge both, don't guess: use evidence (past incidents, how common the attack is, how easy the weakness is to exploit; and CIA damage, cost, downtime, fines).</li>
                <li><strong>Control + residual risk</strong> — choose a defence matched to that threat, then state the risk that remains and review it regularly.</li></ul>
              <p style={{ margin: '8px 0 0' }}>Practise this for real in <strong>Game 5: Risk Assessor</strong> and <strong>Game 6: Explain the Threat</strong> on the Games page.</p></div></div>
            <div className="exam-link"><strong>Exam link:</strong> Don't just name a threat — explain <em>how it works</em> and <em>what it damages</em> (confidentiality, integrity or availability). That turns a 2-mark answer into a 4-mark answer.</div>
          </div>
        )}

        {tab === 'defences' && (
          <div className="panel">
            <h3>B — How organisations protect themselves</h3>
            <p>Examiners want <strong>layered security</strong> — no single defence is enough. Always match the defence to the threat it stops.</p>
            <div className="panel-grid">
              <div className="mini"><h4>🧱 Technical defences</h4><ul>
                <li><strong>Firewall</strong> — filters traffic by rules between networks.</li>
                <li><strong>Anti-malware</strong> — detects/quarantines malicious software.</li>
                <li><strong>IDS / IPS</strong> — Intrusion Detection alerts; Prevention blocks.</li>
                <li><strong>Encryption</strong> — scrambles data in transit and at rest.</li>
                <li><strong>VPN, proxy servers, DMZ</strong> — secure remote access and separation.</li>
                <li><strong>Patch management</strong> — fixes known vulnerabilities fast.</li></ul></div>
              <div className="mini"><h4>🔑 Access &amp; identity</h4><ul>
                <li><strong>Strong passwords + MFA</strong> — something you know + have/are.</li>
                <li><strong>Biometrics</strong> — fingerprint, face, iris.</li>
                <li><strong>User access levels</strong> — least privilege: only what the job needs.</li>
                <li><strong>Automatic locking, timeouts</strong> on unattended devices.</li></ul></div>
              <div className="mini"><h4>🏢 Physical &amp; organisational</h4><ul>
                <li>Locks, CCTV, swipe cards, secure server rooms, visitor logs.</li>
                <li>Policies: acceptable use, password, backup &amp; disaster recovery.</li>
                <li>Staff training — the best defence against phishing.</li>
                <li>Regular backups (3-2-1 rule) and penetration testing.</li></ul></div>
              <div className="mini"><h4>🎯 The CIA triad — learn this</h4><ul>
                <li><strong>Confidentiality</strong> — only authorised people see data.</li>
                <li><strong>Integrity</strong> — data is accurate and unchanged.</li>
                <li><strong>Availability</strong> — systems are there when needed.</li>
                <li>Use it to analyse almost any scenario question.</li></ul></div>
            </div>
            <div className="callout"><strong>⚡ Common trap:</strong> “Install antivirus” on its own scores poorly. Write <em>which</em> threat it counters, <em>how</em>, and add a second layer — e.g. anti-malware + staff training + email filtering for phishing.</div>
          </div>
        )}

        {tab === 'response' && (
          <div className="panel">
            <h3>C — Incident management &amp; response</h3>
            <p>An <strong>incident</strong> is an unplanned event that disrupts service or compromises security. Organisations prepare an <strong>Incident Response Plan (IRP)</strong> <em>before</em> anything happens — with roles, contacts, escalation routes and communication plans.</p>
            <div className="panel-grid">
              <div className="mini"><h4>📋 Inside a good IRP</h4><ul><li>Named response team &amp; responsibilities</li><li>How incidents are reported &amp; classified by severity</li><li>Containment and recovery procedures</li><li>Who to notify: management, ICO (72 hours for personal data breaches under UK GDPR), police/Action Fraud, affected users</li><li>Backup &amp; business continuity arrangements</li></ul></div>
              <div className="mini"><h4>⚖️ Severity matters</h4><ul><li>A single infected laptop ≠ a ransomware attack on the whole network.</li><li>Classify by impact on CIA, number of users, data sensitivity and downtime.</li><li>Higher severity = faster escalation, senior involvement, external help.</li></ul></div>
            </div>
            <div className="exam-link"><strong>Exam link:</strong> Scenario questions often ask “what should the organisation do <em>first</em>?” The answer is rarely “fix it” — it's usually <strong>contain it</strong> (isolate the device/system) so it can't spread, while preserving evidence.</div>
          </div>
        )}

        {tab === 'forensics' && (
          <div className="panel">
            <h3>D — Investigation, forensics, law &amp; impact</h3>
            <div className="panel-grid">
              <div className="mini"><h4>🔍 Digital forensics</h4><ul><li>Preserve evidence first — image disks, don't work on originals.</li><li><strong>Chain of custody</strong> — document who handled evidence, when.</li><li>Write blockers, hashing (to prove files haven't changed), log analysis.</li><li>If evidence is contaminated, it may be unusable in court.</li></ul></div>
              <div className="mini"><h4>⚖️ Key UK laws</h4><ul><li><strong>Computer Misuse Act 1990</strong> — unauthorised access, access with intent, unauthorised modification.</li><li><strong>UK GDPR / Data Protection Act 2018</strong> — protect personal data; report breaches to ICO within 72 hours.</li><li><strong>Copyright, Designs and Patents Act</strong> and Fraud Act may also apply in scenarios.</li></ul></div>
              <div className="mini"><h4>💷 Impact of an incident</h4><ul><li><strong>Financial</strong> — recovery costs, fines, compensation, lost sales.</li><li><strong>Reputational</strong> — loss of trust and customers.</li><li><strong>Operational</strong> — downtime, lost productivity.</li><li><strong>Legal</strong> — prosecution, regulatory action.</li><li><strong>On individuals</strong> — identity theft, fraud, distress.</li></ul></div>
              <div className="mini"><h4>📈 After the incident</h4><ul><li>Post-incident review: what happened, what worked, what failed?</li><li>Update the IRP, patch the vulnerability, retrain staff.</li><li>Share lessons — an incident you don't learn from will repeat.</li></ul></div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
