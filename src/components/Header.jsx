import { NavLink } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/learn', label: 'Learn' },
  { to: '/response', label: 'Response' },
  { to: '/play', label: 'Games' },
  { to: '/practice', label: 'Exam Practice' },
  { to: '/tips', label: 'Exam Tips' },
  { to: '/glossary', label: 'Glossary' },
];

/**
 * Sticky top bar: logo, main nav links and the live XP / level pill.
 * @returns {JSX.Element}
 */
export default function Header() {
  const { progress, xp, currentLevelDef, nextLevelDef } = useProgress();
  const def = currentLevelDef();
  const nxt = nextLevelDef();
  const span = nxt ? nxt.need - def.need : 1;
  const done = xp - def.need;
  const pct = nxt ? Math.max(0, Math.min(100, Math.round((done / span) * 100))) : 100;
  const nextText = nxt ? (nxt.need - xp) + ' XP to Level ' + nxt.level : 'Legend rank — keep climbing 🏆';

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="logo"><span className="logo-badge" aria-hidden="true">🛡️</span> UNIT 11 <span style={{ color: '#7ef0dd' }}>CYBER LAB</span></div>
        <nav className="nav" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="xp-pill xp-pill-wrap" aria-label="Your saved progress">
          <span>⭐ <span>{progress.name ? progress.name : 'Learner'}</span> &nbsp;•&nbsp; XP: <b>{xp}</b> &nbsp;•&nbsp; Level <b>{def.level}</b> — <b style={{ color: '#7ef0dd' }}>{def.title}</b></span>
          <span className="xp-bar" aria-hidden="true"><i style={{ width: pct + '%' }} /></span>
          <span className="xp-next">{nextText}</span>
        </div>
      </div>
    </header>
  );
}
