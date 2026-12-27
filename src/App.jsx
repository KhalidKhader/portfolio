import { useState } from 'react';
import * as d from './data.js';
import portrait from './assets/portrait.webp';
import teaching from './assets/teaching.webp';
import { Timeline, Skills, Community, useActiveSection } from './Interactive.jsx';
import studio from './assets/studio.webp';
import ContactForm from './ContactForm.jsx';

const nav = [['experience', 'Experience'], ['research', 'Research'], ['projects', 'Projects'], ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact']];

const navIds = nav.map(([id]) => id);

const Ext = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
);

const Section = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-h`}>
    <div className="wrap split">
      <h2 id={`${id}-h`}>{title}</h2>
      <div>{children}</div>
    </div>
  </section>
);

function CopyCitation() {
  const [state, setState] = useState('Copy BibTeX');
  const copy = async () => {
    try { await navigator.clipboard.writeText(d.paper.bibtex); setState('BibTeX copied'); }
    catch { setState('Copy blocked by browser'); }
  };
  return <button type="button" className="btn" onClick={copy}>{state}</button>;
}

export default function App() {
  const p = d.profile;
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navIds);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <div className="wrap bar-in">
          <a href="#top" className="brand">{p.name}</a>
          <button type="button" className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="hero" id="top">
          <div className="wrap hero-in">
            <div>
              <h1>{p.name}</h1>
              <p className="headline">{p.title}</p>
              <p className="lead">{p.summary}</p>
              <div className="actions">
                <Ext className="btn primary" href={p.calendly}>Book a meeting</Ext>
                <Ext className="plain" href={p.linkedin}>LinkedIn</Ext>
                <Ext className="plain" href={p.github}>GitHub</Ext>
              </div>
            </div>
            <img className="portrait" src={portrait} alt="Portrait of Khalid Khader" width="800" height="800" />
          </div>
          <ul className="wrap now" aria-label="Current roles">
            {d.now.map((n) => <li key={n.org}><strong>{n.role}</strong><span>{n.org}, {n.since}</span></li>)}
          </ul>
        </div>

        <div className="band">
          <div className="wrap band-in">
            <div>
              <h2>AI that people can rely on</h2>
              <p>In healthcare, a fluent answer is not enough. I work on retrieval, knowledge graphs and evaluation so that language models stay grounded in trusted sources.</p>
              <p>Microsoft Certified Azure AI Engineer and published researcher on Arabic LLMs.</p>
            </div>
            <img src={studio} alt="Studio portrait of Khalid Khader with arms crossed" loading="lazy" />
          </div>
        </div>

        <Section id="experience" title="Experience">
          <Timeline />
        </Section>

        <Section id="research" title="Research">
          <article className="paper">
            <h3><Ext href={d.paper.url}>{d.paper.title}</Ext></h3>
            <p className="org">{d.paper.authors}</p>
            <p className="org">{d.paper.venue}</p>
            <p>{d.paper.summary}</p>
            <div className="actions">
              <Ext className="btn primary" href={d.paper.url}>Read on IEEE Xplore</Ext>
              <CopyCitation />
              <Ext className="plain" href={`https://doi.org/${d.paper.doi}`}>DOI {d.paper.doi}</Ext>
            </div>
          </article>
        </Section>

        <Section id="projects" title="Selected projects">
          <ul className="rows">
            {d.projects.map((x) => (
              <li key={x.name}>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
                {x.links && <p className="links">{x.links.map(([l, h]) => <Ext key={h} href={h} aria-label={`${l}: ${x.name}`}>{l}</Ext>)}</p>}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <Skills />
        </Section>

        <Section id="education" title="Education and certifications">
          <ul className="rows">
            {d.education.map(([when, deg, text]) => (
              <li key={deg}><p className="when">{when}</p><h3>{deg}</h3><p>{text}</p></li>
            ))}
          </ul>
          <h3 className="sub">Certifications and training</h3>
          <ul className="certs">
            {d.certifications.map(([n, y]) => <li key={n}><span>{n}</span><span>{y}</span></li>)}
          </ul>
          <p>Languages: Arabic (native) and English (fluent).</p>
        </Section>

        <Section id="community" title="Teaching, mentoring and consulting">
          <Community photo={teaching} />
        </Section>

        <div className="contact" id="contact">
          <div className="wrap contact-in">
            <div>
              <h2>Contact</h2>
              <p>Write about healthcare AI, architecture consulting, research or teaching.</p>
              <ul>
                <li><a href={`mailto:${p.email}`}>{p.email}</a></li>
                <li><Ext href={`https://wa.me/${p.phone.replace(/\D/g, '')}`}>{p.phone} (WhatsApp)</Ext></li>
                <li><Ext href={p.linkedin}>LinkedIn</Ext></li>
                <li><Ext href={p.calendly}>Book a meeting on Calendly</Ext></li>
                <li>{p.location}</li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </div>
      </main>
      <footer className="wrap">{p.name}. Last updated {p.updated}.</footer>
    </>
  );
}
