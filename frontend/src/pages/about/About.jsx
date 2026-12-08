import { Helmet } from "react-helmet-async";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import PageWrapper from "../../components/ui/PageWrapper";
import founderPortrait from "../../assets/founder-portrait.jpg";
import "./About.css";

const principles = [
  { number: "01", title: "Think in systems", copy: "A digital product is more than the screen people see. We consider the workflows, data, integrations and decisions happening behind every interaction." },
  { number: "02", title: "Design with intention", copy: "Every visual decision should make the experience clearer, more useful or more memorable. Decoration is not a substitute for direction." },
  { number: "03", title: "Engineer for the real world", copy: "The work must hold up beyond the presentation. Performance, accessibility, maintainability and security belong in the build from the beginning." },
  { number: "04", title: "Stay accountable", copy: "Clear scope, honest communication and visible progress. We explain trade-offs, surface problems early and take responsibility for the details." },
];

const capabilities = ["Digital experiences", "Custom web applications", "Backend & API engineering", "Commerce and booking systems", "Integrations and automation"];

export default function About() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 34 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduceMotion ? 0 : 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <PageWrapper>
      <Helmet>
        <title>About ZeelTech | The Product & Experience Studio</title>
        <meta name="description" content="Meet the founder behind ZeelTech Solutions and learn the thinking behind our digital experiences and engineered systems." />
        <link rel="canonical" href="https://zeeltechsolutions.com/about" />
      </Helmet>

      <main className="zt-about">
        <section className="zt-about-hero">
          <div className="zt-about-hero__grain" />
          <div className="zt-about-hero__top"><span>ZEELTECH / STUDIO PROFILE</span><span>INDEPENDENT DIGITAL STUDIO</span></div>
          <motion.div className="zt-about-hero__content" {...reveal()}>
            <span className="zt-about-kicker"><i /> THE PEOPLE & PRINCIPLES BEHIND THE WORK</span>
            <h1>Built on curiosity.<br /><em>Driven by craft.</em></h1>
            <p>We design digital experiences and engineer the systems behind them. The work starts with understanding what needs to happen, then building the right way to make it happen.</p>
          </motion.div>
          <div className="zt-about-hero__foot"><span>01 — THE STUDIO</span><span>DESIGN / ENGINEERING / EXPERIENCE</span></div>
        </section>

        <section className="zt-about-founder">
          <div className="zt-about-founder__visual">
            <motion.div className="zt-about-founder__photo-wrap" {...reveal()}>
              <img className="zt-about-founder__photo" src={founderPortrait} alt="Timchia Cabzeel Yong, founder and lead developer at ZeelTech Solutions" loading="lazy" />
              <span className="zt-about-founder__photo-label">FOUNDER PORTRAIT / 2026</span>
            </motion.div>
            <div className="zt-about-founder__side-note">INDEPENDENT THINKING. PRACTICAL ENGINEERING.</div>
          </div>
          <motion.div className="zt-about-founder__copy" {...reveal(0.12)}>
            <span className="zt-about-index">02 / THE FOUNDER</span>
            <h2>One builder.<br /><em>A systems mindset.</em></h2>
            <p className="zt-about-founder__lead">I'm Timchia Cabzeel Yong, founder and lead developer at ZeelTech Solutions.</p>
            <p>My path into software began in Petroleum Engineering and grew into a deep interest in how digital products work beneath the surface. Today, I bring that analytical foundation into the design and development of websites, applications and the systems that connect them.</p>
            <p>ZeelTech is where that curiosity becomes practical work: understanding a business problem, shaping a clear experience and engineering the technology that supports it.</p>
            <div className="zt-about-founder__links">
              <a href="https://www.linkedin.com/in/timchia-cabzeel-29a101261" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href="https://github.com/cabzeel" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href="https://www.instagram.com/zeeltechsol_237/" target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
              <a href="mailto:cabzeel@zeeltechsolutions.com" aria-label="Email"><FiArrowUpRight /></a>
            </div>
          </motion.div>
        </section>

        <section className="zt-about-belief">
          <motion.div {...reveal()}>
            <span className="zt-about-index">03 / THE BELIEF</span>
            <h2>A digital product must work as well as <em>it looks.</em></h2>
          </motion.div>
          <p>That principle shapes every decision, from the first sketch to the final implementation. The interface matters. So does everything users never see.</p>
        </section>

        <section className="zt-about-principles">
          <div className="zt-about-section-head">
            <div><span className="zt-about-index">04 / WORKING PRINCIPLES</span><h2>How we<br /><em>approach the work.</em></h2></div>
            <p>Not a list of slogans. These are practical standards that guide how a project is planned, designed, built and delivered.</p>
          </div>
          <div className="zt-about-principle-list">
            {principles.map((item, i) => (
              <motion.article className="zt-about-principle" key={item.number} {...reveal(i * 0.04)}>
                <span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p><FiArrowUpRight />
              </motion.article>
            ))}
          </div>
        </section>

        <section className="zt-about-capabilities">
          <div><span className="zt-about-index">05 / WHAT WE BUILD</span><h2>From first touch<br />to <em>the underlying system.</em></h2></div>
          <ul>{capabilities.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}<FiArrowUpRight /></li>)}</ul>
        </section>

        <section className="zt-about-end">
          <span className="zt-about-index">06 / THE NEXT CHAPTER</span>
          <h2>Good work begins<br />with a <em>real problem.</em></h2>
          <p>Have a product, process or customer experience that needs to work better? Let's start with the problem and work toward the right solution.</p>
          <a href="/contact">Start a conversation <FiArrowUpRight /></a>
        </section>
      </main>
    </PageWrapper>
  );
}
