import { useEffect, useRef, useState } from 'react';
import { typingLines } from '../data/typingLines.js';

/**
 * Hero "terminal" effect: types out each line of typingLines character by character, then
 * moves to the next line after a pause, looping forever. Shows the first line statically
 * (no animation) when the user prefers reduced motion.
 * @returns {JSX.Element}
 */
export default function TypingTerminal() {
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  const [text, setText] = useState(prefersReducedMotion ? typingLines[0] : '');
  const stateRef = useRef({ line: 0, char: 0, timer: null });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const state = stateRef.current;
    function typeLoop() {
      const line = typingLines[state.line];
      if (state.char <= line.length) {
        setText(line.slice(0, state.char));
        state.char++;
        state.timer = setTimeout(typeLoop, 34);
      } else {
        state.timer = setTimeout(() => {
          state.char = 0;
          state.line = (state.line + 1) % typingLines.length;
          typeLoop();
        }, 2200);
      }
    }
    typeLoop();
    return () => clearTimeout(state.timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="terminal" aria-label="Live terminal demo">
      <div className="terminal-head">
        <span className="dot" style={{ background: '#e94f37' }} />
        <span className="dot" style={{ background: '#f5a623' }} />
        <span className="dot" style={{ background: '#1a9e6b' }} />
        {' '}incident_response — simulated scenario
      </div>
      <div className="mono typing"><span>{text}</span><span className="cursor" /></div>
    </div>
  );
}
