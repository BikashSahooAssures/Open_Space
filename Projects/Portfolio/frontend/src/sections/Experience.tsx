import { Check, Trophy } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { portfolio } from '../data/portfolio';

export function Experience() {
  return <section id="experience" className="section container">
    <SectionHeading number="03" label="WHERE I'VE MADE AN IMPACT" title={<>Built through <span className="muted-heading">real-world work.</span></>} />
    {portfolio.experienceItems.map(item => <article className="experience-layout" key={item.company}>
      <div className="experience-date"><span className="status-dot" /><p>{item.dates}</p><small>{item.location}</small></div>
      <div className="experience-body"><p className="eyebrow">{item.company}</p><h3>{item.title}</h3><p>{item.summary}</p>
        <ul className="experience-points">{item.highlights.map(point => <li key={point}><Check size={16} aria-hidden="true" /><span>{point}</span></li>)}</ul>
        <details className="experience-details"><summary>Explore performance & security work</summary><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></details>
        <div className="award"><Trophy size={24} strokeWidth={1.5} /><div><strong>{portfolio.award.title}</strong><p>{portfolio.award.year} · {portfolio.award.description}</p></div></div>
      </div>
    </article>)}
  </section>;
}
