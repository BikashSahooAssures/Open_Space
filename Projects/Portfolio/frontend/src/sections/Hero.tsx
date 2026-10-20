import { ArrowUpRight, Download, MapPin, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolio } from '../data/portfolio';
import { QualityVisual } from '../components/QualityVisual';

export function Hero() {
  return <section id="home" className="hero container" aria-labelledby="hero-title">
    <div className="hero-main">
      <motion.div className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65 }}>
        <p className="eyebrow hero-eyebrow"><span className="status-dot" /> QA ENGINEER / AUTOMATION TEST ENGINEER</p>
        <p className="hero-intro">Hi, I’m {portfolio.name}.</p>
        <h1 id="hero-title">Confidence in<br />every <span>release.</span></h1>
        <p className="hero-summary">{portfolio.summary}</p>
        <div className="hero-actions">
          <a href="#work" className="button primary">Explore my work <ArrowUpRight size={18} /></a>
          <a href={portfolio.resumeUrl} download className="button secondary"><Download size={17} /> Download resume</a>
        </div>
        <div className="hero-meta"><span><MapPin size={14} /> {portfolio.location}</span></div>
      </motion.div>
      <QualityVisual />
    </div>
    <div className="hero-bottom">
      <div className="hero-stats">{portfolio.stats.map(stat =>
        <div className="stat" key={stat.label}><strong>{stat.value}<span>{stat.suffix}</span></strong><p>{stat.label}</p></div>)}
      </div>
      <a className="hero-recognition" href="#experience"><Trophy size={23} strokeWidth={1.5} aria-hidden="true" />
        <span><strong>Recognized for impact.</strong><small>On-Spot Performance Award · 2025</small></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  </section>;
}
