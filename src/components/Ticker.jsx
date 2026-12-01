/**
 * The scrolling red "breaking news" ticker shown under the top bar.
 * @returns {JSX.Element}
 */
export default function Ticker() {
  const text = 'SIMULATED SCENARIO: RANSOMWARE DETECTED ON A SCHOOL NETWORK  •  PHISHING EMAILS RISING  •  WOULD YOU KNOW WHAT TO DO FIRST?  •  LEARN IT. PLAY IT. PASS IT.  •  ';
  return (
    <div className="ticker" aria-hidden="true">
      <span className="ticker-track">{text}{text}</span>
    </div>
  );
}
