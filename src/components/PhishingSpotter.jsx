import { useState } from 'react';
import { useProgress } from '../context/ProgressContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const FIELDS = [
  { clue: true, node: <><strong>From:</strong> IT Support &lt;it-support@sch00l-login-verify.com&gt;</> },
  { clue: false, node: <><strong>Subject:</strong> Your mailbox is almost full</> },
  { clue: true, node: 'URGENT: Verify your password in the next 10 minutes or your account will be DELETED.' },
  { clue: true, node: <>Click here: <span style={{ textDecoration: 'underline', color: 'var(--accent)' }}>www.school-portal-login.xyz/verify-now</span></> },
  { clue: false, node: 'Sent: Monday 09:04' },
];

/**
 * Homepage mini-challenge: find the 3 phishing red flags in a mock email.
 * @returns {JSX.Element}
 */
export default function PhishingSpotter() {
  const { addXP } = useProgress();
  const toast = useToast();
  const [found, setFound] = useState(() => new Set());
  const [feedback, setFeedback] = useState('');

  function spot(i) {
    if (found.has(i)) return;
    const next = new Set(found);
    next.add(i);
    setFound(next);
    const c = next.size;
    if (c >= 3) {
      setFeedback('All 3 red flags found! Dodgy sender domain, pressure and urgency, and a fake-looking link. That is exactly how phishing works in exam scenarios.');
      addXP(30, 'Phishing spotted');
    } else {
      setFeedback('Red flag found! Found: ' + c + ' / 3 - keep looking.');
      addXP(5);
    }
  }

  function notClue() {
    toast('That bit looks normal - look for the sender, the urgency, and the link.');
  }

  return (
    <div className="email-mock" aria-label="Spot the phishing email challenge">
      {FIELDS.map((f, i) => (
        <button
          key={i}
          className={'field' + (f.clue && found.has(i) ? ' found' : '')}
          onClick={() => (f.clue ? spot(i) : notClue())}
        >
          {f.node}
        </button>
      ))}
      <p style={{ margin: '12px 0 0', fontWeight: 700 }}>Found: <span>{found.size}</span> / 3 red flags</p>
      {feedback && <p style={{ margin: '6px 0 0' }}>{feedback}</p>}
    </div>
  );
}
