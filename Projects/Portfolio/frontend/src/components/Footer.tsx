import { ArrowUp, Heart } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Footer() {
  return <footer className="container site-footer">
    <div className="footer-main"><a className="brand" href="#home">bikash<span className="brand-dot">.</span></a>
      <p>Thoughtful testing. Better software.</p><a href="#home" className="back-top">Back to top <ArrowUp size={16} /></a></div>
    <details id="privacy" className="privacy"><summary>Privacy notice</summary>
      <p>This site stores the name, email, subject and message you submit so Bikash can respond to your inquiry. Messages are private and are not displayed on this website. Contact details are not used for marketing. A temporary hashed network identifier helps prevent spam; raw IP addresses are not stored by the application. Hosting providers may keep their own access logs.</p>
      <p>Messages are intended to be deleted within 90 days through routine inbox maintenance. You can request earlier deletion through the contact form or the LinkedIn profile linked above. Your theme preference is saved only in your browser. This site uses no analytics or advertising cookies.</p>
    </details>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {portfolio.name}</p><p>Made with care. Tested with intent. <Heart size={12} /></p><a href="#contact">Get in touch</a></div>
  </footer>;
}
