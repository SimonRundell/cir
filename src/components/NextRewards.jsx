import { defForLevelNumber } from '../data/levels.js';

/**
 * Previews the next three levels and what each unlocks.
 * @param {{currentLevel: number, xp: number}} props
 * @returns {JSX.Element}
 */
export default function NextRewards({ currentLevel, xp }) {
  const cards = [1, 2, 3].map((k) => defForLevelNumber(currentLevel + k));
  return (
    <div className="next-rewards">
      {cards.map((L) => (
        <div className="next-card" key={L.level}>
          <div className="nr-top"><h4>Next: Level {L.level} — {L.title}</h4><span className="nr-xp">{L.need - xp} XP to go</span></div>
          <p>{L.unlock}</p>
          <p style={{ marginTop: 6 }}><strong>Unlocks at {L.need} XP</strong></p>
        </div>
      ))}
    </div>
  );
}
