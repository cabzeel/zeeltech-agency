import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiCode, FiLayers, FiShoppingBag, FiCalendar, FiGitMerge, FiZap } from "react-icons/fi";
import PageWrapper from "../../components/ui/PageWrapper";
import "./Services.css";

const capabilities = [
  { number: "01", title: "Digital experiences", type: "DESIGN / FRONTEND", icon: FiLayers, description: "Purposeful websites and interfaces that make a business easier to understand, trust and engage with.", details: ["Business websites", "Landing pages", "Responsive interfaces", "Interaction design"] },
  { number: "02", title: "Custom web applications", type: "PRODUCT / APPLICATIONS", icon: FiCode, description: "Browser-based tools built around the way a business actually operates, from internal workflows to customer-facing platforms.", details: ["Dashboards and portals", "User accounts and permissions", "Workflow-driven applications", "Data management"] },
  { number: "03", title: "Backend & API engineering", type: "ARCHITECTURE / INTEGRATION", icon: FiGitMerge, description: "The underlying logic that keeps digital products connected, dependable and useful beyond the interface.", details: ["Server-side systems", "REST APIs", "Authentication and access control", "Third-party integrations"] },
  { number: "04", title: "Commerce & ordering", type: "COMMERCE / TRANSACTIONS", icon: FiShoppingBag, description: "Digital commerce experiences that help customers discover, order and complete transactions with less friction.", details: ["Online stores", "Product and inventory flows", "Ordering experiences", "Payment integrations"] },
  { number: "05", title: "Booking & reservations", type: "SCHEDULING / OPERATIONS", icon: FiCalendar, description: "Structured booking journeys that connect customer requests with the people and processes handling them.", details: ["Appointment booking", "Reservation workflows", "Availability management", "Confirmation flows"] },
  { number: "06", title: "Automation & integrations", type: "SYSTEMS / OPERATIONS", icon: FiZap, description: "Connect the tools a business already uses and reduce repetitive work through practical integrations.", details: ["API connections", "Form-to-workflow automation", "Notifications", "Data synchronisation"] },
];

const approach = [
  ["Understand the problem", "We map the people, constraints and workflow before choosing a technical direction."],
  ["Shape the experience", "We define the structure and interactions so the product is clear before it becomes code."],
  ["Engineer the system", "Frontend, backend and integrations are developed as parts of one working product."],
  ["Test and refine", "We validate the important paths, address edge cases and prepare the product for real use."],
];

export default function Services() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 34 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <PageWrapper>
      <Helmet>
        <title>Capabilities | Digital Design & Engineering | ZeelTech</title>
        <meta name="description" content="Explore ZeelTech's digital design and engineering capabilities: websites, custom web applications, backend systems, commerce, booking and integrations." />
        <link rel="canonical" href="https://zeeltechsolutions.com/services" />
      </Helmet>
      <main className="zt-services">
        <section className="zt-services-hero">
          <div className="zt-services-hero__grid" />
          <div className="zt-services-hero__top"><span>ZEELTECH / CAPABILITIES</span><span>DESIGN × ENGINEERING</span></div>
          <div className="zt-services-hero__body">
            <motion.div {...reveal}>
              <span className="zt-services-kicker"><i /> WHAT WE MAKE POSSIBLE</span>
              <h1>From the first<br />interaction to the<br /><em>system beneath.</em></h1>
              <p>We design digital experiences and engineer the technology that makes them work. The right combination depends on the problem, not a preset package.</p>
              <Link to="/contact" className="zt-services-hero__cta">Discuss a project <FiArrowUpRight /></Link>
            </motion.div>
            <motion.div className="zt-services-orbit" aria-hidden="true" initial={reduceMotion ? false : { opacity: 0, rotate: -18, scale: .88 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 1.2, ease: [0.22, 1, 0, 1] }}>
              <div className="zt-services-orbit__ring zt-services-orbit__ring--one" />
              <div className="zt-services-orbit__ring zt-services-orbit__ring--two" />
              <div className="zt-services-orbit__core"><span>ZT</span><small>CONNECTED<br />BY DESIGN</small></div>
              <span className="zt-services-orbit__node zt-services-orbit__node--a">UX</span>
              <span className="zt-services-orbit__node zt-services-orbit__node--b">API</span>
              <span className="zt-services-orbit__node zt-services-orbit__node--c">DATA</span>
              <span className="zt-services-orbit__node zt-services-orbit__node--d">UI</span>
              <span className="zt-services-orbit__cross">SYSTEM MAP / 001</span>
            </motion.div>
          </div>
          <div className="zt-services-hero__foot"><span>01 — CAPABILITY MAP</span><span>BUILT AROUND THE WORK THAT NEEDS DOING</span></div>
        </section>
        <section className="zt-services-intro">
          <span className="zt-services-index">02 / THE SCOPE</span>
          <h2>Not a menu of disconnected services. <em>A connected set of capabilities.</em></h2>
          <p>A project may need a focused website, a custom application or several connected parts. We bring the relevant disciplines together around one clear objective.</p>
        </section>
        <section className="zt-services-list">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article className="zt-services-item" key={item.number} {...reveal} transition={{ ...reveal.transition, delay: index * .035 }}>
                <div className="zt-services-item__number">{item.number}</div>
                <div className="zt-services-item__icon"><Icon /></div>
                <div className="zt-services-item__main">
                  <span>{item.type}</span><h2>{item.title}</h2><p>{item.description}</p>
                  <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                </div>
                <Link to={`/services/${["digital-experiences","custom-web-applications","backend-api-engineering","commerce-ordering","booking-reservations","automation-integrations"][index]}`} className="zt-services-item__link" aria-label={`Explore ${item.title}`}><FiArrowUpRight /></Link>
              </motion.article>
            );
          })}
        </section>
        <section className="zt-services-approach">
          <div className="zt-services-approach__head">
            <span className="zt-services-index">03 / HOW IT COMES TOGETHER</span>
            <h2>One process.<br /><em>From question to working product.</em></h2>
          </div>
          <div className="zt-services-steps">
            {approach.map(([title, description], index) => (
              <motion.article key={title} {...reveal} transition={{ ...reveal.transition, delay: index * .07 }}>
                <span>0{index + 1}</span><h3>{title}</h3><p>{description}</p>
              </motion.article>
            ))}
          </div>
        </section>
        <section className="zt-services-end">
          <span className="zt-services-index">04 / START WITH THE PROBLEM</span>
          <h2>What are you<br />trying to <em>make work?</em></h2>
          <div><p>Tell us what you are building, improving or trying to fix. We will work out which capabilities the project actually needs.</p><Link to="/contact">Start a conversation <FiArrowUpRight /></Link></div>
        </section>
      </main>
    </PageWrapper>
  );
}
