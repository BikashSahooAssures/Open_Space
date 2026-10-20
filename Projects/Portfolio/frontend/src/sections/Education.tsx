import { GraduationCap, BookOpen } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { portfolio } from '../data/portfolio';

export function Education() {
  const { education, training } = portfolio;
  return <section id="education" className="section container education-section">
    <SectionHeading number="06" label="ALWAYS LEARNING" title={<>A foundation.<br /><span className="muted-heading">And a forward focus.</span></>} />
    <div className="education-items">
      <article><GraduationCap size={24} /><div><p className="eyebrow">{education.year} · {education.grade}</p><h3>{education.degree}</h3><p>{education.institution}, {education.location}</p></div></article>
      <article><BookOpen size={23} /><div><p className="eyebrow">PROFESSIONAL TRAINING</p><h3>{training.title}</h3><p>{training.institution}</p><p className="training-detail">{training.description}</p></div></article>
    </div>
  </section>;
}
