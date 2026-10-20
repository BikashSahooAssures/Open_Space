import { ArrowUpRight, Mail, Phone, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';
import { portfolio } from '../data/portfolio';

export function About() {
  const { contact } = portfolio;
  return <section id="about" className="section container about-section">
    <SectionHeading number="01" label="THE PERSON BEHIND THE TESTS" title={<>A curious mind.<br /><span className="muted-heading">A quality-first approach.</span></>} />
    <div className="about-content">
      <p className="large-body">{portfolio.about}</p>
      <p>{portfolio.approach}</p>
      <div className="about-note"><Sparkles size={18} /><span>Thoughtful testing starts with asking better questions.</span></div>
      <SocialLinks />
      {(contact.email || contact.phoneNumbers.length > 0) && <div className="personal-contact" aria-label="Contact details">
        {contact.email && <a href={`mailto:${contact.email}`}><Mail size={16} />{contact.email}<ArrowUpRight size={14} /></a>}
        {contact.phoneNumbers.map(phone => <a key={phone.number} href={`tel:${phone.number.replace(/[^\d+]/g, '')}`}>
          <Phone size={16} />{phone.label}: {phone.number}
        </a>)}
      </div>}
    </div>
  </section>;
}
