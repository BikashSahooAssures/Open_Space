import { SectionHeading } from '../components/SectionHeading';
import { portfolio } from '../data/portfolio';
import { tools } from '../data/tools';

// Merge all tools and practices, normalizing aliases to avoid duplicate capsules.
const aliases: Record<string, string> = { 'Selenium WebDriver': 'Selenium', 'Playwright (Python)': 'Playwright' };
const toolkit = [...new Set([
  ...tools.map(tool => tool.name), ...portfolio.skills.flatMap(skill => skill.items),
  'Playwright (Python)', 'Behave BDD', 'GitLab CI pipeline integration',
].map(name => aliases[name] || name))];

export function Expertise() {
  return <section id="expertise" className="section expertise-section">
    <div className="container">
      <SectionHeading number="02" label="MY TOOLKIT" title={<>The right tools.<br /><span className="muted-heading">The whole picture.</span></>}>
        Tools, frameworks and testing practices — brought together in one place.
      </SectionHeading>
      <ul className="toolkit-capsules" aria-label="Tools, frameworks and testing practices">
        {toolkit.map(name => <li key={name}><span aria-hidden="true" />{name}</li>)}
      </ul>
    </div>
  </section>;
}
