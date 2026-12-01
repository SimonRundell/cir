import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/', label: 'Home' },
  { to: '/learn', label: 'Learn' },
  { to: '/response', label: 'Response' },
  { to: '/play', label: 'Games' },
  { to: '/practice', label: 'Exam Practice' },
  { to: '/tips', label: 'Exam Tips' },
  { to: '/glossary', label: 'Glossary' },
];

/**
 * Sticky secondary tab row used for page-to-page navigation on mobile and desktop.
 * @returns {JSX.Element}
 */
export default function PageTabBar() {
  return (
    <div className="page-tabbar">
      <div className="page-tabbar-inner" role="tablist" aria-label="Pages">
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.to === '/'} className={({ isActive }) => 'ptab' + (isActive ? ' active' : '')}>
            {t.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
