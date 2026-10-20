import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { ToolShowcase } from './sections/ToolShowcase';
import { About } from './sections/About';
import { Expertise } from './sections/Expertise';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Framework } from './sections/Framework';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

export function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main"><Hero /><ToolShowcase /><About /><Expertise /><Experience /><Projects /><Framework /><Education /><Contact /></main>
    <Footer />
  </>;
}
