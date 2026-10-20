import type { CSSProperties } from 'react';
import { ArrowUpRight, ScanLine } from 'lucide-react';
import { tools } from '../data/tools';
import './tool-showcase.css';

export function ToolShowcase() {
  return <section className="tool-showcase container" aria-labelledby="toolkit-heading">
    <div className="tool-showcase-heading">
      <div>
        <p className="eyebrow"><ScanLine size={14} aria-hidden="true" /> THE QA TOOLKIT</p>
        <h2 id="toolkit-heading">Different tools. <span className="muted-heading">One quality mindset.</span></h2>
      </div>
      <a className="text-link" href="#expertise">Explore my expertise <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
    <ul className="tool-logo-grid">
      {tools.map(tool => <li key={tool.id}>
        <a className="tool-tile" href={tool.url} target="_blank" rel="noopener noreferrer"
          aria-label={`${tool.name}${tool.status ? ` (${tool.status})` : ''} — official website (opens in a new tab)`}
          style={{ '--tool-color': tool.color, '--tool-logo': `url("/logos/${tool.id}.svg")` } as CSSProperties}>
          <ArrowUpRight className="tool-external" size={13} aria-hidden="true" />
          <span className="tool-logo" aria-hidden="true">
            {tool.monochrome
              ? <span className="tool-logo-mask" />
              : <img src={`/logos/${tool.id}.svg`} alt="" width={44} height={44} loading="lazy" decoding="async" />}
          </span>
          <strong>{tool.name}</strong>
          <span className="tool-category">{tool.category}</span>
          {tool.status && <span className={`tool-status ${tool.status === 'Learning' ? 'learning' : ''}`}>{tool.status}</span>}
        </a>
      </li>)}
    </ul>
    <div className="tool-showcase-footer">
      <p><span className="status-dot" /> From the first test case to the final release.</p>
      <span>BUILD <span aria-hidden="true">/</span> TEST <span aria-hidden="true">/</span> REFINE</span>
    </div>
  </section>;
}
