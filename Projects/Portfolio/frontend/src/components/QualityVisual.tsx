import { ShieldCheck, Layers3 } from 'lucide-react';
import type { CSSProperties } from 'react';
import { tools } from '../data/tools';
import './quality-visual.css';

/** An illustrative testing diagram, not a live report or a claimed test result. */
export function QualityVisual() {
  return <div className="quality-studio" role="group" aria-label="Quality engineering toolkit">
    <div className="studio-heading"><span><Layers3 size={15} /> QUALITY ENGINEERING</span></div>
    <div className="studio-network">
      <div className="studio-ring outer-ring" /><div className="studio-ring inner-ring" />
      <div className="studio-cross horizontal" /><div className="studio-cross vertical" />
      <div className="studio-center"><ShieldCheck size={30} strokeWidth={1.35} /><strong>Quality.<br />By design.</strong><span>EVERY LAYER MATTERS</span></div>
      {[
        { id: 'python', name: 'Python', label: 'THE FOUNDATION' },
        { id: 'selenium', name: 'Selenium', label: 'THE AUTOMATION' },
        { id: 'pytest', name: 'Pytest', label: 'THE FRAMEWORK' },
        { id: 'postman', name: 'Postman', label: 'THE API TOOLKIT' },
        { id: 'playwright', name: 'Playwright', label: 'BROWSER TESTING' },
      ].map(tool => {
        const brand = tools.find(item => item.id === tool.id)!;
        return <a className={`studio-tool studio-${tool.id}`} key={tool.id} href={brand.url}
          target="_blank" rel="noopener noreferrer" aria-label={`${tool.name} — official website (opens in a new tab)`}
          style={{ '--tool-color': brand.color } as CSSProperties}>
        <img src={`/logos/${tool.id}.svg`} alt="" width={32} height={32} />
        <span><small>{tool.label}</small><strong>{tool.name}</strong></span>
      </a>; })}
    </div>
    <div className="studio-footer"><span className="status-dot" /><span>Interface <i>/</i> API <i>/</i> Data</span><span className="studio-footer-label">CONNECTED BY QUALITY</span></div>
  </div>;
}
