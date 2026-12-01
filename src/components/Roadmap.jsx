import { LEVELS, legendDef } from '../data/levels.js';

/**
 * Renders the 12-level roadmap grid plus the endless "Cyber Legend" card, highlighting
 * the learner's current level.
 * @param {{currentLevel: number}} props
 * @returns {JSX.Element}
 */
export default function Roadmap({ currentLevel }) {
  const lg = legendDef(13);
  const isLegend = currentLevel >= 13;
  return (
    <div className="roadmap">
      {LEVELS.map((L) => {
        const cls = L.level === currentLevel ? 'current' : L.level < currentLevel ? 'done' : 'locked';
        const badge = L.level === currentLevel ? 'You are here' : L.level < currentLevel ? '✓ Done' : '🔒 ' + L.need + ' XP';
        return (
          <div className={'lvl-card ' + cls} key={L.level}>
            <div className="lvl-top"><h3>Level {L.level} — {L.title}</h3><span className="lvl-badge">{badge}</span></div>
            <p>{L.unlock}</p>
            <p style={{ marginTop: 6 }}><strong>Starts at {L.need} XP</strong></p>
          </div>
        );
      })}
      <div className={'lvl-card legend ' + (isLegend ? 'current' : currentLevel > 12 ? 'done' : 'locked')}>
        <div className="lvl-top"><h3>Level 13+ — Cyber Legend</h3><span className="lvl-badge">{isLegend ? ('You are here — Level ' + currentLevel) : ('🔒 ' + lg.need + ' XP')}</span></div>
        <p>Levels never run out. After Cyber Master, every 850 XP earns a new Legend rank — Level 13, 14, 15 and beyond — with the full test, full 12-task mission and beat-your-best distinction drills. There is always a next level to chase.</p>
        <p style={{ marginTop: 6 }}><strong>Starts at {lg.need} XP, then +850 XP per rank</strong></p>
      </div>
    </div>
  );
}
