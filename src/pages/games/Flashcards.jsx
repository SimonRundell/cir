import { useState } from 'react';
import { cards as initialCards } from '../../data/flashcards.js';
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
 * Game 2 — Flashcards. Deck size is gated by the learner's current level.
 * @returns {JSX.Element}
 */
export default function Flashcards() {
  const { addXP, currentLevelDef } = useProgress();
  const [deck, setDeck] = useState(initialCards);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(() => new Set());

  const limit = Math.min(currentLevelDef().flash, deck.length);
  const safePos = pos >= limit ? 0 : pos;
  const [front, back] = deck[safePos];

  function moveCard(d) {
    setPos((safePos + d + limit) % limit);
    setFlipped(false);
  }
  function flipCard() { setFlipped((f) => !f); }
  function shuffleCards() {
    const unlocked = shuffleArr(deck.slice(0, limit));
    setDeck(unlocked.concat(deck.slice(limit)));
    setPos(0);
    setFlipped(false);
  }
  function markKnown() {
    if (!known.has(safePos)) {
      const next = new Set(known);
      next.add(safePos);
      setKnown(next);
      addXP(10, 'Card mastered');
    }
    moveCard(1);
  }

  return (
    <article className="game light" aria-label="Flashcards">
      <div className="score-row"><span className="pill">GAME 2 • FLASHCARDS</span><span className="pill">Card <b>{safePos + 1}</b> / <span>{limit}</span> • Known: <b>{known.size}</b></span></div>
      <p className="sub">Tap the card to flip it. Say the definition out loud <em>before</em> you flip — that's the revision trick.</p>
      <p className="sub">Level {currentLevelDef().level} deck: first {currentLevelDef().flash} cards. {currentLevelDef().flash >= 16 ? 'Full deck unlocked — your level still keeps rising with every XP you earn.' : 'Level up to unlock more cards.'}</p>
      <div
        className={'flash' + (flipped ? ' flipped' : '')}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? `Definition of ${front}: ${back}. Tap to show the term again.` : `Flashcard showing the term ${front}. Tap to reveal the definition.`}
        onClick={flipCard}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(); } }}
      >
        <div className="flash-inner">
          <div className="face front"><span className="mono" style={{ color: '#7ef0dd', fontSize: '.8rem' }}>TERM — tap to reveal</span><b>{front}</b></div>
          <div className="face back"><b style={{ fontSize: '1rem' }}>Definition</b><p>{back}</p></div>
        </div>
      </div>
      <div className="row">
        <button className="btn btn-ghost" onClick={() => moveCard(-1)}>← Prev</button>
        <button className="btn" style={{ background: 'var(--green)', color: '#fff' }} onClick={markKnown}>✓ I knew it (+10 XP)</button>
        <button className="btn btn-ghost" onClick={() => moveCard(1)}>Next →</button>
      </div>
      <div className="row"><button className="btn btn-outline" style={{ color: 'var(--ink)', borderColor: 'var(--line)' }} onClick={shuffleCards}>🔀 Shuffle deck</button></div>
    </article>
  );
}
