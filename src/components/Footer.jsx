/**
 * Site footer: project credit and the Creative Commons BY-NC-SA 4.0 licence notice.
 * @returns {JSX.Element}
 */
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <strong style={{ color: '#fff', fontFamily: '"Avenir Next","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif' }}>Unit 11 Cyber Lab</strong><br />
          BTEC Level 3 Information Technology — Cyber Security &amp; Incident Management. For revision practice; always check your Pearson specification and teacher's materials for the exact assessment details.
          <p style={{ marginTop: 10, fontSize: '.82rem', lineHeight: 1.5 }}>
            Released under{' '}
            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener noreferrer" style={{ color: '#7ef0dd' }}>
              Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)
            </a>
            . You may share and adapt this work with credit, for non-commercial use only, and any adaptation must carry the same licence.
          </p>
          <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener noreferrer" style={{ display: 'inline-block', marginTop: 6 }}>
            <img
              src="https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png"
              alt="Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International licence badge"
              width="88"
              height="31"
              loading="lazy"
            />
          </a>
        </div>
        <div className="mono" style={{ fontSize: '.85rem' }}>STAY SAFE • STAY CURIOUS • BACK IT UP</div>
      </div>
    </footer>
  );
}
