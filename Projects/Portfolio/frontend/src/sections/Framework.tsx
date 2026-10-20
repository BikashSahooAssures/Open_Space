import { useState } from 'react';
import { ArrowRight, Braces, ChevronRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { portfolio } from '../data/portfolio';
import { frameworkStructure } from '../data/frameworkStructure';

export function Framework() {
  const [active, setActive] = useState(0);
  return <section id="framework" className="section container">
    <div className="framework-heading"><SectionHeading number="05" label="UNDER THE HOOD" title={<>Automation built<br /><span className="muted-heading">to be maintained.</span></>} />
      <p>A closer look at my Selenium–Python framework approach: clear test intent, reusable page interactions, and results that help teams investigate.</p></div>
    <div className="framework-shell">
      <div className="framework-topline"><span><Braces size={17} /> FRAMEWORK WALKTHROUGH</span><span>PYTHON / PYTEST / POM</span></div>
      <div className="framework-steps" aria-label="Explore framework components">
        {portfolio.framework.map((step, index) => <div className="framework-step-wrap" key={step.title}>
          <button className={`framework-step ${active === index ? 'selected' : ''}`} aria-pressed={active === index}
            aria-controls="framework-description" onClick={() => setActive(index)}>
            <span>0{index + 1}</span><strong>{step.title}</strong><ChevronRight size={17} />
          </button>{index < portfolio.framework.length - 1 && <ArrowRight className="step-arrow" size={17} aria-hidden="true" />}
        </div>)}
      </div>
      <div id="framework-description" className="framework-detail" aria-live="polite">
        <p className="eyebrow">{portfolio.framework[active].eyebrow}</p><h3>{portfolio.framework[active].title}</h3><p>{portfolio.framework[active].description}</p>
      </div>
    </div>
    <div className="framework-example">
      <div><p className="eyebrow">EXAMPLE PROJECT STRUCTURE</p><h3>A place for every part.</h3>
        <p>An illustrative Python automation layout. This example will be replaced with my own framework structure.</p>
        <ul><li><strong>tests/</strong> keeps UI and API scenarios organized.</li><li><strong>pages/</strong> holds reusable page interactions.</li><li><strong>fixtures/</strong> and <strong>conftest.py</strong> manage shared setup.</li><li><strong>config/</strong>, <strong>data/</strong> and <strong>utils/</strong> keep supporting code separate.</li></ul>
      </div>
      <pre className="framework-tree" tabIndex={0} aria-label="Example automation project folder structure"><code>{frameworkStructure}</code></pre>
    </div>
  </section>;
}
