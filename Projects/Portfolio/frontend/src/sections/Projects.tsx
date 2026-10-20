import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { portfolio } from '../data/portfolio';

export function Projects() {
  return <section id="work" className="section work-section">
    <div className="container">
      <SectionHeading number="04" label="SELECTED WORK" title={<>Complex systems.<br /><span className="muted-heading">Considered testing.</span></>}>
        A closer look at the enterprise applications I’ve helped put to the test.
      </SectionHeading>
      <div className="projects-grid">{portfolio.projects.map(project =>
        <article className="project-card project-text-card" key={project.slug} aria-labelledby={`project-${project.slug}`}>
          <div className="project-info"><p className="eyebrow"><span>{project.number}</span>{project.category}</p>
            <h3 id={`project-${project.slug}`}>{project.title}</h3>
            <p className="project-dates">{project.dates} · Employer project</p>
            <p className="project-description">{project.description}</p>
            <ul className="tags">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
            <div className="project-facts">{[
              ['The context', project.problem], ['My contribution', project.contribution],
              ['How I verified it', project.verification], ['The outcome', project.outcome],
            ].map(([label, description]) => <div className="project-fact" key={label}><h4>{label}</h4><p>{description}</p></div>)}</div>
            <div className="project-bottom"><div><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
              <span className="project-kind">Enterprise quality assurance</span>
            </div>
            {(project.github || project.demo) && <div className="hero-actions">
              {project.github && <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight size={16} /></a>}
              {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={16} /></a>}
            </div>}
          </div>
        </article>)}</div>
      <p className="project-disclosure">Project names are generalized to respect client confidentiality.</p>
    </div>
  </section>;
}
