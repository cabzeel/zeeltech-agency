import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiArrowRight, FiCode, FiLayers, FiGitBranch, FiDatabase, FiShoppingBag, FiCalendar, FiActivity } from "react-icons/fi";
import api from "../../utils/api";
import "./Home.css";

const capabilities = [
  { n: "01", title: "Digital experiences", text: "Websites and interfaces that make complex businesses easier to understand, trust and choose.", icon: FiLayers, tags: ["Web design", "Frontend engineering", "Motion"] },
  { n: "02", title: "Custom applications", text: "Purpose-built software for the workflows, permissions and decisions that off-the-shelf tools cannot handle.", icon: FiCode, tags: ["Web applications", "Dashboards", "Business tools"] },
  { n: "03", title: "Commerce & transactions", text: "Ordering, booking and payment experiences connected to the systems that run behind them.", icon: FiShoppingBag, tags: ["E-commerce", "Booking", "Payments"] },
  { n: "04", title: "Backend & integrations", text: "APIs, data models and integrations that make products dependable beyond the interface.", icon: FiGitBranch, tags: ["APIs", "Databases", "Automation"] },
];

const systems = [
  { title: "Ordering systems", type: "TRANSACTIONAL WORKFLOWS", icon: FiShoppingBag, description: "From product discovery to order submission, payment and fulfilment." },
  { title: "Booking platforms", type: "SCHEDULING & RESERVATIONS", icon: FiCalendar, description: "Availability, reservations and customer journeys built around real operations." },
  { title: "Business applications", type: "INTERNAL OPERATIONS", icon: FiActivity, description: "Purpose-built interfaces for managing information, teams and workflows." },
  { title: "Commerce platforms", type: "DIGITAL COMMERCE", icon: FiDatabase, description: "Product catalogues, customer accounts and connected transaction flows." },
];

const fallbackProjects = [
  { title: "ZeelTech HVAC", category: "Lead generation system", image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85", slug: "zeeltech-hvac", label: "INTERNAL DEMO" },
  { title: "Pastries Demo", category: "Ordering experience", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=85", slug: "pastries-ordering-demo", label: "CONCEPT DEMO" },
  { title: "ZeeShop 237", category: "E-commerce system", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=85", slug: "zeeshop-237", label: "CONCEPT DEMO" },
  { title: "TechHub 237", category: "Digital storefront", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=85", slug: "techhub-237", label: "CONCEPT DEMO" },
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: reduce ? 0 : 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function SectionIndex({ children }) {
  return <div className="zt-index"><span />{children}</div>;
}

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get("/projects?isFeatured=true&limit=3").then(r => setProjects(r.data?.data || [])).catch(() => {});
    api.get("/services?status=active&limit=4").then(r => setServices(r.data?.data || [])).catch(() => {});
  }, []);

  const work = projects.length ? projects.slice(0, 3).map((p, i) => ({
    title: p.title,
    category: p.category?.name || p.category || "Digital project",
    image: p.coverImage || p.imgUrl || fallbackProjects[i]?.image,
    slug: p.slug,
    label: p.projectType === "concept" ? "CONCEPT" : p.projectType === "internal" ? "INTERNAL" : "PROJECT",
  })) : fallbackProjects;

  return (
    <main className="zt-home">
      <Helmet>
        <title>ZeelTech Solutions | Digital Experiences & Custom Software</title>
        <meta name="description" content="ZeelTech designs digital experiences and engineers the systems behind them: websites, custom applications, commerce platforms and backend integrations." />
        <link rel="canonical" href="https://zeeltechsolutions.com/" />
      </Helmet>

      <section className="zt-hero">
        <div className="zt-hero-grain" aria-hidden="true" />
        <div className="zt-hero-topline"><span>INDEPENDENT DIGITAL STUDIO</span><span>DESIGN / ENGINEERING / SYSTEMS</span><span>EST. 2026</span></div>
        <div className="zt-hero-grid">
          <div className="zt-hero-copy">
            <Reveal>
              <p className="zt-kicker"><span className="zt-live-dot" /> THE PRODUCT & EXPERIENCE STUDIO</p>
              <h1>The interface<br />is only <em>half</em><br />the story<span className="zt-period">.</span></h1>
              <p className="zt-hero-intro">We design digital experiences and engineer the systems that make them work. From the first interaction to the architecture underneath.</p>
              <div className="zt-actions">
                <Link to="/contact" className="zt-button zt-button-primary">Start a project <FiArrowUpRight /></Link>
                <Link to="/projects" className="zt-text-link">Explore our work <FiArrowRight /></Link>
              </div>
            </Reveal>
          </div>
          <div className="zt-hero-art" aria-label="Visual representation of a digital experience connected to its underlying system">
            <div className="zt-art-caption"><span>FIG. 01</span><span>EXPERIENCE / SYSTEM</span></div>
            <div className="zt-art-photo"><img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=90" alt="Architectural workspace with strong geometry and natural light" fetchPriority="high" /></div>
            <div className="zt-art-stamp"><span>BUILT TO</span><strong>WORK.</strong><span>NOT JUST TO BE SEEN.</span></div>
            <div className="zt-art-coordinate">ZT—001 / DIGITAL SYSTEMS</div>
            <svg className="zt-art-line" viewBox="0 0 500 420" fill="none" aria-hidden="true"><path d="M20 380H175V290H280V205H390V40H480" stroke="currentColor" strokeWidth="1"/><path d="M175 290V220H225" stroke="currentColor" strokeWidth="1" strokeDasharray="4 5"/><circle cx="175" cy="290" r="4" fill="#D6A13B"/><circle cx="390" cy="205" r="4" fill="#D6A13B"/><circle cx="390" cy="40" r="4" fill="#D6A13B"/></svg>
          </div>
        </div>
        <div className="zt-hero-bottom"><span>SCROLL TO EXPLORE</span><span>01 — 06</span><span>DESIGNED WITH INTENTION. ENGINEERED WITH PURPOSE.</span></div>
      </section>

      <section className="zt-manifesto">
        <div className="zt-manifesto-side"><SectionIndex>THE PRINCIPLE</SectionIndex><span className="zt-vertical-note">DESIGN MEETS ENGINEERING</span></div>
        <Reveal className="zt-manifesto-content">
          <p>A website is only the beginning.</p>
          <h2>What matters is <span>everything</span> it needs to do.</h2>
          <div className="zt-manifesto-foot"><span>THE VISIBLE EXPERIENCE</span><span>+</span><span>THE ENGINEERED SYSTEM</span></div>
        </Reveal>
      </section>

      <section className="zt-capabilities zt-section">
        <div className="zt-section-head">
          <div><SectionIndex>02 / CAPABILITIES</SectionIndex><h2>One studio.<br /><em>Multiple disciplines.</em></h2></div>
          <p>Good digital products are not assembled from disconnected pieces. Design, frontend, backend and business logic have to work as one.</p>
        </div>
        <div className="zt-capability-list">
          {capabilities.map((item, i) => {
            const Icon = item.icon;
            const service = services[i];
            return <Reveal key={item.n} delay={i * 0.04} className="zt-capability-row"><span className="zt-row-number">{item.n}</span><div className="zt-capability-icon"><Icon /></div><div className="zt-capability-main"><h3>{service?.title || item.title}</h3><p>{service?.subDescription || item.text}</p><div className="zt-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><Link to={service?.slug ? `/services/${service.slug}` : "/services"} aria-label={`Explore ${item.title}`} className="zt-row-arrow"><FiArrowUpRight /></Link></Reveal>;
          })}
        </div>
        <div className="zt-section-link"><Link to="/services">Explore all capabilities <FiArrowUpRight /></Link></div>
      </section>

      <section className="zt-systems zt-section">
        <div className="zt-systems-head"><SectionIndex>03 / WHAT WE BUILD</SectionIndex><h2>Built around the<br /><em>work that matters.</em></h2><p>From customer-facing journeys to the operational logic behind them, we build systems around what your business actually needs to do.</p></div>
        <div className="zt-system-grid">
          {systems.map((item, i) => { const Icon = item.icon; return <Reveal key={item.title} delay={i * 0.06} className="zt-system-item"><div className="zt-system-top"><span>0{i + 1}</span><Icon /></div><span className="zt-system-type">{item.type}</span><h3>{item.title}</h3><p>{item.description}</p><div className="zt-system-rule" /></Reveal>; })}
        </div>
      </section>

      <section className="zt-work zt-section">
        <div className="zt-section-head zt-work-head"><div><SectionIndex>04 / SELECTED WORK</SectionIndex><h2>Ideas made<br /><em>tangible.</em></h2></div><p>Projects, experiments and demonstrations that show how design decisions connect to working functionality.</p></div>
        <div className="zt-work-grid">
          {work.map((project, i) => <Reveal key={project.slug || project.title} delay={i * 0.08} className={`zt-work-card zt-work-card-${i + 1}`}><Link to={project.slug ? `/projects/${project.slug}` : "/projects"} className="zt-work-image"><img src={project.image || fallbackProjects[i]?.image} alt={project.title} loading="lazy" /><span className="zt-work-label">{project.label}</span><span className="zt-work-open"><FiArrowUpRight /></span></Link><div className="zt-work-meta"><div><span>{project.category}</span><h3>{project.title}</h3></div><span>0{i + 1}</span></div></Reveal>)}
        </div>
        <div className="zt-section-link"><Link to="/projects">View the project archive <FiArrowUpRight /></Link></div>
      </section>

      <section className="zt-engineering">
        <div className="zt-engineering-visual"><div className="zt-engineering-grid" /><div className="zt-engineering-code"><span>APPLICATION / LAYER MAP</span><div><b>01</b> EXPERIENCE <i>INTERFACE</i></div><div><b>02</b> APPLICATION <i>LOGIC</i></div><div><b>03</b> DATA <i>STRUCTURE</i></div><div><b>04</b> INTEGRATION <i>CONNECTIONS</i></div><div><b>05</b> INFRASTRUCTURE <i>DELIVERY</i></div></div><div className="zt-engineering-mark">ZT<span>/</span>SYS</div></div>
        <div className="zt-engineering-copy"><SectionIndex>05 / THE ENGINEERING</SectionIndex><h2>Good design<br />gets attention.<br /><em>Good engineering</em><br />earns trust.</h2><p>We think beyond the screen. Data structures, permissions, integrations, performance and maintainability shape whether a digital product can be relied on.</p><Link to="/about" className="zt-text-link">How we think and work <FiArrowUpRight /></Link></div>
      </section>

      <section className="zt-closing">
        <div className="zt-closing-top"><SectionIndex>06 / THE NEXT STEP</SectionIndex><span>HAVE A PROBLEM WORTH SOLVING?</span></div>
        <h2>Let's build<br /><em>what comes next.</em></h2>
        <div className="zt-closing-bottom"><p>Tell us what you're trying to build, improve or make possible. We'll start with the problem, then work out the right solution.</p><Link to="/contact" className="zt-button zt-button-light">Start a conversation <FiArrowUpRight /></Link></div>
      </section>
    </main>
  );
}
