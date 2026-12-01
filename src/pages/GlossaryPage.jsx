import { useState } from 'react';
import { glossary } from '../data/glossary.js';

/**
 * Glossary page: searchable list of key terms (matches against both the term and its
 * definition, case-insensitive), mirroring the original filterGlossary().
 * @returns {JSX.Element}
 */
export default function GlossaryPage() {
  const [query, setQuery] = useState('');
  const q = query.toLowerCase();
  const filtered = glossary.filter((g) => (g[0] + ' ' + g[1]).toLowerCase().indexOf(q) > -1);

  return (
    <main className="wrap">
      <section id="glossary">
        <div className="section-head"><div className="label">// Quick Reference</div><h2>Glossary — search any term</h2></div>
        <input
          className="search"
          type="search"
          placeholder="🔎 Search terms… try ‘ransomware’, ‘firewall’, ‘forensics’"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search glossary terms"
        />
        <div className="glossary">
          {filtered.map((g) => (
            <div className="term" key={g[0]}><b>{g[0]}</b><p>{g[1]}</p></div>
          ))}
        </div>
        {filtered.length === 0 && <p style={{ color: 'var(--muted)' }}>No term matches that search — try a shorter word.</p>}
      </section>
    </main>
  );
}
