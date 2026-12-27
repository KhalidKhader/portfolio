import { useEffect, useState } from 'react';
import { experience, skills, community } from './data.js';

export function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const update = () => {
      let current = '';
      for (const id of ids) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= 160) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [ids]);
  return active;
}

const key = (x) => x.org + x.when;

export function Timeline() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(() => new Set(experience.slice(0, 2).map(key)));
  const shown = experience.filter((x) => filter === 'All' || x.tags.includes(filter));
  const allOpen = shown.every((x) => open.has(key(x)));

  const toggle = (k) => {
    const next = new Set(open);
    next.has(k) ? next.delete(k) : next.add(k);
    setOpen(next);
  };
  const toggleAll = () => {
    const next = new Set(open);
    shown.forEach((x) => (allOpen ? next.delete(key(x)) : next.add(key(x))));
    setOpen(next);
  };

  return (
    <>
      <div className="controls">
        <div className="chips" role="group" aria-label="Filter experience">
          {['All', 'Engineering', 'Leadership', 'Teaching'].map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <button type="button" className="text-btn" onClick={toggleAll}>{allOpen ? 'Collapse all' : 'Expand all'}</button>
      </div>
      <ol className="timeline">
        {shown.map((x) => {
          const isOpen = open.has(key(x));
          return (
            <li key={key(x)} className={isOpen ? 'is-open' : ''}>
              <p className="when">{x.when}</p>
              <h3>
                <button type="button" aria-expanded={isOpen} onClick={() => toggle(key(x))}>
                  {x.role}<span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              <p className="org">{x.org}, {x.place}</p>
              {isOpen && <ul>{x.points.map((t) => <li key={t}>{t}</li>)}</ul>}
            </li>
          );
        })}
      </ol>
    </>
  );
}

// Split on commas, but keep bracketed lists such as "AWS (EC2, S3)" together.
const split = (text) => text.split(/,\s*(?![^()]*\))/);

export function Skills() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const groups = skills.map(([name, text]) => [name, split(text).filter((s) => s.toLowerCase().includes(q))]).filter(([, list]) => list.length);
  const count = groups.reduce((n, [, list]) => n + list.length, 0);

  return (
    <>
      <label className="search">Search skills
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try Python, RAG or AWS" />
      </label>
      <p className="count" role="status">{q ? (count ? `${count} matching` : 'No matching skills. Try a shorter word.') : ''}</p>
      <dl className="table">
        {groups.map(([name, list]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd><ul className="tags">{list.map((s) => <li key={s} className={q ? 'hit' : ''}>{s}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function Community({ photo }) {
  const [tab, setTab] = useState('Teaching');
  return (
    <div className="community">
      <img src={photo} alt="Khalid Khader beside an interactive whiteboard in a classroom" loading="lazy" />
      <div>
        <div className="chips" role="group" aria-label="Choose an activity">
          {Object.keys(community).map((t) => (
            <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <ul className="rows" aria-live="polite">
          {community[tab].map(([when, text]) => <li key={text}><p className="when">{when}</p><p>{text}</p></li>)}
        </ul>
      </div>
    </div>
  );
}
