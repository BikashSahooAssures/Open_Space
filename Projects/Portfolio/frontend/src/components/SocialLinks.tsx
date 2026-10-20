import { Code2, BriefcaseBusiness, ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function SocialLinks() {
  return <div className="social-links">
    {portfolio.contact.linkedin && <a href={portfolio.contact.linkedin} target="_blank" rel="noopener noreferrer">
      <BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
    </a>}
    {portfolio.contact.github && <a href={portfolio.contact.github} target="_blank" rel="noopener noreferrer">
      <Code2 size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
    </a>}
  </div>;
}
