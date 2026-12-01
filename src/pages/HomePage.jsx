import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext.jsx';
import TypingTerminal from '../components/TypingTerminal.jsx';
import Roadmap from '../components/Roadmap.jsx';
import NextRewards from '../components/NextRewards.jsx';
import MissionList from '../components/MissionList.jsx';
import PhishingSpotter from '../components/PhishingSpotter.jsx';

/**
 * Jumps to the Learn page with a given notes tab pre-selected, or to the Response page
 * for the "C — Incident Response" aim (which lives on its own page).
 * @param {string} id - One of 'threats' | 'defences' | 'response' | 'forensics'.
 * @param {ReturnType<typeof useNavigate>} navigate
 */
function aimGo(id, navigate) {
  if (id === 'response') { navigate('/response'); return; }
  navigate('/learn', { state: { tab: id } });
}

/**
 * Home page: hero, the "Journey" progress panel (name capture/return, roadmap, missions),
 * the learning-aims grid, the phishing-spotter mini challenge, path picker and the
 * Exam Practice teaser.
 * @returns {JSX.Element}
 */
export default function HomePage() {
  const { progress, xp, wasReturningUser, levelUpMessage, currentLevelDef, nextLevelDef, saveLearnerName, saveEditedName, resetProgress } = useProgress();
  const navigate = useNavigate();
  const [nameInput, setNameInput] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [nameEditValue, setNameEditValue] = useState('');
  const [resetArmed, setResetArmed] = useState(false);
  const [threatPct, setThreatPct] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setThreatPct(82), 150);
    return () => clearTimeout(t);
  }, []);

  const def = currentLevelDef();
  const nxt = nextLevelDef();
  const span = nxt ? nxt.need - def.need : 1;
  const done = xp - def.need;
  const pct = nxt ? Math.max(0, Math.min(100, Math.round((done / span) * 100))) : 100;
  const hasName = !!(progress.name && progress.name.trim());

  function handleSaveName() {
    if (saveLearnerName(nameInput)) setNameInput('');
  }
  function handleSaveEditedName() {
    if (saveEditedName(nameEditValue)) { setEditingName(false); setNameEditValue(''); }
  }
  function handleReset() {
    if (!resetArmed) {
      setResetArmed(true);
      setTimeout(() => setResetArmed(false), 4000);
      return;
    }
    resetProgress();
    setResetArmed(false);
    setNameInput('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <div className="hero">
        <div className="hero-inner">
          <div>
            <span className="kicker">● BTEC Level 3 • Age 16+ • Externally Assessed</span>
            <div style={{ marginTop: 14 }}><span className="pulse" /> <strong className="mono" style={{ color: '#ffb4a8', fontSize: '.88rem', letterSpacing: '.06em' }}>SIMULATED INCIDENT — YOUR MOVE</strong></div>
            <h1>Cyber Security &amp;<br /><span>Incident Management</span></h1>
            <p className="lead"><strong style={{ color: '#fff' }}>Monday, 9:04am. The whole network goes down. Files are locked. A ransom note is on every screen.</strong><br />What do you do in the next 60 seconds? For BTEC Unit 11, that answer is worth marks — and this site will make sure you know it. Learn it, play it, pass it.</p>
            <div className="hero-ctas">
              <button className="btn btn-teal" onClick={() => navigate('/learn')}>Start your mission</button>
              <button className="btn btn-outline" onClick={() => navigate('/play')}>Jump into the games</button>
            </div>
            <TypingTerminal />
            <div className="stats">
              <div className="stat"><b>4</b><span>Learning aims A–D</span></div>
              <div className="stat"><b>6</b><span>Response stages</span></div>
              <div className="stat"><b>40+</b><span>Key terms to master</span></div>
              <div className="stat"><b>6</b><span>Games to play</span></div>
            </div>
          </div>
          <div className="hero-img"><img src="/hero.webp" alt="Analyst reviewing a live incident response dashboard" /></div>
        </div>
      </div>

      <main className="wrap">
        <section style={{ paddingTop: 22 }} aria-label="Your level and progress">
          <div className="journey">
            <div className="label">// Your Journey — It Remembers You</div>
            <div className="journey-top">
              <div>
                <h2>{hasName ? (wasReturningUser ? `Welcome back, ${progress.name} 👋` : `Welcome, ${progress.name} 👋`) : 'Welcome — let’s save your progress'}</h2>
                {hasName ? (
                  <p>
                    {wasReturningUser
                      ? `Good to see you again — we remembered you. You are on Visit ${progress.visits}, at Level ${def.level} (${def.title}) with ${xp} XP. Your test, quiz and mission below are already set to your level — they get bigger every time you level up.`
                      : 'You are saved on this device now. Every time you come back you will start at this level — earn XP in the games and exam practice to level up and unlock more questions and revision.'}
                  </p>
                ) : (
                  <p>Add your first name below and this device will remember you. When you come back, you’ll pick up at the same Level and XP — no starting again from Level 1. There are now <strong>12 levels to climb</strong>, and after that the levels <strong>never run out</strong> — Legend ranks keep going for as long as you keep earning XP, so there is always a next level in sight. Each level unlocks a bigger test, a longer quiz, more flashcards, harder challenges and a longer revision mission.</p>
                )}
                {!hasName ? (
                  <div>
                    <div className="name-row">
                      <label htmlFor="learnerNameInput" className="hidden">Your first name</label>
                      <input className="name-input" id="learnerNameInput" type="text" maxLength={24} placeholder="Your first name — e.g. Alex" autoComplete="given-name" value={nameInput} onChange={(e) => setNameInput(e.target.value)} />
                      <button className="btn btn-teal" onClick={handleSaveName}>Remember me →</button>
                    </div>
                    <p style={{ fontSize: '.84rem', marginTop: 8 }}>Saves on this device &amp; browser only — use the same phone / computer / browser to continue your levels. Clearing browser data resets it.</p>
                  </div>
                ) : (
                  <div>
                    <p style={{ marginTop: 10 }}><strong style={{ color: 'var(--ink)' }}>Level {def.level} unlocks: {def.unlock}.</strong></p>
                    <div className="row">
                      <button className="btn btn-teal" onClick={() => navigate('/practice')}>Continue — today’s test →</button>
                      <button className="btn btn-ghost" onClick={() => navigate('/play')}>Continue in Games →</button>
                      <button className="btn btn-ghost" onClick={() => setEditingName((v) => !v)}>Change name</button>
                    </div>
                    {editingName && (
                      <div>
                        <div className="name-row">
                          <label htmlFor="learnerNameEdit" className="hidden">New first name</label>
                          <input className="name-input" id="learnerNameEdit" type="text" maxLength={24} placeholder="New first name" value={nameEditValue} onChange={(e) => setNameEditValue(e.target.value)} />
                          <button className="btn btn-teal" onClick={handleSaveEditedName}>Save name</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {levelUpMessage && <div className="level-up-banner show" role="status">{levelUpMessage}</div>}
              </div>
              <div className="level-hero" aria-label="Current level">
                <span style={{ fontSize: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase', color: '#a9c6d1', fontWeight: 700 }}>Your current level</span>
                <span className="big-level">Level <span>{def.level}</span></span>
                <span className="lvl-title">{def.title}</span>
                <div className="journey-bar"><i style={{ width: pct + '%' }} /></div>
                <p style={{ color: '#c7dde5', fontSize: '.9rem', margin: 0 }}>{nxt ? `Earn ${nxt.need - xp} more XP to reach Level ${nxt.level} — ${nxt.title}. Unlocks: ${nxt.unlock}.` : 'Keep earning XP — a new Legend rank is always ahead of you.'}</p>
                <p style={{ color: '#7ef0dd', fontSize: '.82rem', margin: '8px 0 0', fontWeight: 700 }}>12 levels to climb + endless Legend ranks after Level 12 — there is always a next level.</p>
                <div className="journey-stats">
                  <div className="jstat"><b>{xp}</b><span>Total XP</span></div>
                  <div className="jstat"><b>{progress.visits}</b><span>Visits saved</span></div>
                  <div className="jstat"><b>{progress.bestScore === null || progress.bestScore === undefined ? '—' : progress.bestScore + '%'}</b><span>Best Score Check</span></div>
                </div>
              </div>
            </div>

            <h3 style={{ marginTop: 20, fontSize: '1.1rem' }}>How levelling up works — 12 levels, then endless Legend ranks</h3>
            <p style={{ fontSize: '.94rem' }}>You earn XP in every game, flashcard, written answer and Score Check. As your XP grows, your level grows with it — and so does your workload, just like a real exam build-up. Work through <strong>Levels 1–12</strong> from Cyber Recruit to Cyber Master, then keep going: every <strong>850 XP</strong> after Level 12 earns a new <strong>Cyber Legend rank (Level 13, 14, 15…)</strong>. The ladder never ends, so you can always see your progress and always have a next level to chase:</p>
            <Roadmap currentLevel={def.level} />
            <div className="always-next" role="status">
              <span aria-hidden="true" style={{ fontSize: '1.4rem' }}>🏆</span>
              <div>
                <strong>Level {def.level} of 12 — plus endless Legend ranks ahead</strong><br />
                <span>{nxt ? `You are ${pct}% of the way through Level ${def.level}. Earn ${nxt.need - xp} more XP to reach Level ${nxt.level} — ${nxt.title}: ${nxt.unlock}. After Level 12, Legend ranks (13, 14, 15…) keep coming every 850 XP — the levels never run out.` : 'Keep earning XP — a new Legend rank is always ahead of you.'}</span>
              </div>
            </div>

            <h3 style={{ marginTop: 20, fontSize: '1.1rem' }}>Coming up next — what your next 3 levels unlock</h3>
            <p style={{ fontSize: '.94rem' }}>See exactly what you are working towards. Finish a level and this preview rolls forward — there is always another reward ahead:</p>
            <NextRewards currentLevel={def.level} xp={xp} />

            <h3 style={{ marginTop: 20, fontSize: '1.1rem' }}>Today’s revision mission — <span>{def.missions} tasks at Level {def.level}</span></h3>
            <p style={{ fontSize: '.94rem' }}>Your mission gets longer at every level. Tap <strong>Done</strong> when you’ve finished a task to earn XP. Missions reset each day, but your Level and XP stay saved.</p>
            <MissionList missionsCount={def.missions} />

            <div className="row" style={{ marginTop: 16 }}>
              <button className="btn btn-ghost" onClick={handleReset}>{resetArmed ? 'Tap again to confirm — this clears XP, level & name' : 'Reset my progress'}</button>
              <span style={{ color: 'var(--muted)', fontSize: '.88rem', alignSelf: 'center' }}>{progress.name ? `Saved for ${progress.name} • Visit ${progress.visits} • Last saved ${progress.lastVisit}` : ''}</span>
            </div>
          </div>
        </section>

        <section id="aims">
          <div className="section-head"><div className="label">// The Unit at a Glance</div><h2>What Unit 11 actually covers</h2><p>Tap a learning aim to jump straight to its notes. Examiners love linking aims together — e.g. a threat (A), the defence that stops it (B), and what you do when it gets through anyway (C &amp; D).</p></div>
          <div className="aims">
            <button className="aim" onClick={() => aimGo('threats', navigate)}><span className="letter" style={{ background: '#0077b6' }}>A</span><h3>Threats &amp; Vulnerabilities</h3><p>How attacks work, who carries them out, and why systems are vulnerable.</p></button>
            <button className="aim" onClick={() => aimGo('defences', navigate)}><span className="letter" style={{ background: '#007f76' }}>B</span><h3>Protection Measures</h3><p>Technical, physical and organisational defences that prevent incidents.</p></button>
            <button className="aim" onClick={() => aimGo('response', navigate)}><span className="letter" style={{ background: '#d97706' }}>C</span><h3>Incident Response</h3><p>Planning for, detecting and managing a live cyber incident.</p></button>
            <button className="aim" onClick={() => aimGo('forensics', navigate)}><span className="letter" style={{ background: '#b42318' }}>D</span><h3>Review &amp; Investigation</h3><p>Forensics, evidence, the law, and learning lessons after an incident.</p></button>
          </div>
        </section>

        <section style={{ paddingTop: 10 }}>
          <div className="mission">
            <div>
              <div className="label" style={{ color: '#b42318' }}>// Your Mission Briefing</div>
              <h2>Attackers don't wait for your exam. Neither should your revision.</h2>
              <p style={{ color: 'var(--muted)', margin: '0 0 14px' }}>Every topic here is built around real incidents: spot the phishing email, contain the outbreak, restore the network, protect the evidence. Master those moves and exam scenarios stop feeling like guesswork — they feel familiar.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-teal" onClick={() => navigate('/response')}>Learn the 6-stage response</button>
                <button className="btn btn-ghost" onClick={() => navigate('/tips')}>See how marks are won →</button>
              </div>
            </div>
            <div className="threat-meter">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <strong style={{ fontFamily: '"Avenir Next","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif' }}>Today's threat level</strong>
                <strong style={{ color: '#b42318' }}>HIGH</strong>
              </div>
              <div className="meter" style={{ margin: '10px 0' }}><i style={{ width: threatPct + '%' }} /></div>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '.92rem' }}>Phishing, ransomware and unpatched systems are the top risks in exam scenarios. All three are covered first on the Learn page — start there.</p>
            </div>
          </div>

          <div style={{ height: 22 }} />
          <div className="section-head"><h2>Can you spot the phishing email?</h2><p>Try the homepage challenge — tap the <strong>3 suspicious things</strong> in this email. Find all 3 to earn XP, then play the full games on the Games page.</p></div>
          <PhishingSpotter />

          <div style={{ height: 26 }} />
          <div className="section-head"><h2>Choose your path</h2><p>Each page does one job. Pick where you are right now:</p></div>
          <div className="paths">
            <button className="path" onClick={() => navigate('/learn')}><span className="ico" aria-hidden="true">📚</span><h3>I need to learn it</h3><p>Readable notes on threats, malware, defences, law and forensics.</p><span className="go">Go to Learn →</span></button>
            <button className="path" onClick={() => navigate('/response')}><span className="ico" aria-hidden="true">🚨</span><h3>I need the response model</h3><p>The 6 stages, in order, explained — the heart of Unit 11.</p><span className="go">Go to Response →</span></button>
            <button className="path" onClick={() => navigate('/play')}><span className="ico" aria-hidden="true">🎮</span><h3>I learn by playing</h3><p>Quiz, flashcards, ordering challenge and real scenarios. Earn XP.</p><span className="go">Go to Games →</span></button>
            <button className="path" onClick={() => navigate('/tips')}><span className="ico" aria-hidden="true">🏆</span><h3>My exam is coming</h3><p>Command words, timing, common traps and a 7-day sprint plan.</p><span className="go">Go to Exam Tips →</span></button>
          </div>
          <div style={{ height: 18 }} />
          <div className="exam-link" style={{ textAlign: 'center' }}><strong>New here?</strong> Best route: start on Learn, then test yourself on Games. <button className="btn btn-teal" style={{ marginLeft: 8 }} onClick={() => navigate('/learn')}>Start on the Learn page →</button></div>
          <div style={{ height: 14 }} />
          <div className="mission" style={{ background: '#eef6ff', borderColor: '#a9c6e8' }}>
            <div>
              <div className="label" style={{ color: '#1d4ed8' }}>// New — Exam Practice</div>
              <h2>Ready to write real exam answers?</h2>
              <p style={{ color: 'var(--muted)', margin: '0 0 14px' }}>The new Exam Practice page gives you scenario questions just like the real paper — with marks, command words and time guides. Write your answer, reveal the marking points, and mark yourself honestly.</p>
              <button className="btn btn-teal" onClick={() => navigate('/practice')}>Practise exam questions →</button>
            </div>
            <div className="threat-meter">
              <strong style={{ fontFamily: '"Avenir Next","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif' }}>What you get</strong>
              <ul style={{ margin: '10px 0 0', paddingLeft: 18, color: 'var(--muted)' }}>
                <li><strong>100 auto-marked questions — you pick how many</strong> — choose 10, 20, 30, 50 or the full 100 at any level. Get told right / wrong instantly, and see your full score + review at the end</li>
                <li>14 written questions covering Aims A–D, including risk assessment</li>
                <li>2, 4, 6 and 8-mark questions</li>
                <li>Model answers &amp; marking points for every written question</li>
                <li>A timed mock-paper challenge</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
