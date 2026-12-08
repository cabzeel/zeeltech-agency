import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiExternalLink, FiFileText } from "react-icons/fi";
import PageWrapper from "../../components/ui/PageWrapper";
import "./Projects.css";

const work = [
  { name: "ZeelTech HVAC", slug: "zeeltech-hvac", type: "Lead generation system", origin: "Internal demonstration", status: "Live demo", description: "A focused HVAC service-business experience designed to make service areas, urgent help and quote requests easy to find.", href: "https://hvac.zeeltechsolutions.com", tags: ["HVAC", "Lead capture", "Service pages"], number: "01", tone: "hvac" },
  { name: "Pastries Demo", slug: "pastries-ordering-demo", type: "Ordering experience", origin: "Concept demonstration", status: "Live demo", description: "A product-led bakery experience showing how customers can browse an offer and move toward an order without digging through social posts.", href: "https://pastriesdemo.netlify.app", tags: ["Food", "Ordering", "Mobile experience"], number: "02", tone: "pastry" },
  { name: "ZeeShop 237", slug: "zeeshop-237", type: "E-commerce system", origin: "Concept demonstration", status: "Live demo", description: "A storefront concept exploring product discovery, catalogue structure and a clearer path from browsing to purchase.", href: "https://zeeshop237.netlify.app", tags: ["Commerce", "Catalogue", "Storefront"], number: "03", tone: "shop" },
  { name: "TechHub 237", slug: "techhub-237", type: "Digital storefront", origin: "Concept demonstration", status: "Live demo", description: "A technology retail concept built to present products, categories and buying information in a structured storefront.", href: "https://techhub237.netlify.app", tags: ["Retail", "Product discovery", "Storefront"], number: "04", tone: "tech" },
];

export default function Projects() {
  return (
    <PageWrapper>
      <Helmet>
        <title>Selected Work & Live Demonstrations | ZeelTech Solutions</title>
        <meta name="description" content="Explore ZeelTech project demonstrations across HVAC lead generation, online ordering and e-commerce. Each project is labelled by origin and links to its live demo." />
        <link rel="canonical" href="https://zeeltechsolutions.com/projects" />
      </Helmet>
      <main className="zt-work-archive">
        <header className="zt-work-archive__hero">
          <div className="zt-work-archive__meta"><span>ZEELTECH / WORK ARCHIVE</span><span>DEMONSTRATIONS / SYSTEMS / EXPERIENCES</span></div>
          <div><span className="zt-work-archive__kicker">WORK THAT CAN BE OPENED</span><h1>See the thing.<br /><em>Try the flow.</em></h1><p>Live demonstrations and selected builds. We label concept work honestly, show what each experience is designed to do, and avoid inventing performance results.</p></div>
          <div className="zt-work-archive__foot"><span>04 PROJECTS</span><span>NO FABRICATED METRICS OR TESTIMONIALS</span></div>
        </header>
        <section className="zt-work-archive__list">
          {work.map((project) => <article className="zt-project" key={project.name}>
            <div className={`zt-project__visual zt-project__visual--${project.tone}`}><span className="zt-project__visual-number">{project.number}</span><div className="zt-project__visual-mark">{project.tone === "hvac" ? "SERVICE / REQUEST" : project.tone === "pastry" ? "MENU / ORDER" : project.tone === "shop" ? "PRODUCT / CART" : "TECH / STORE"}</div><span className="zt-project__visual-caption">ZEELTECH / DEMO SYSTEM</span></div>
            <div className="zt-project__content"><div className="zt-project__eyebrow"><span>{project.type}</span><span>{project.origin}</span></div><h2>{project.name}</h2><p>{project.description}</p><div className="zt-project__tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="zt-project__actions"><div className="zt-project__links"><Link to={`/projects/${project.slug}`}>Read project breakdown <FiFileText /></Link><a href={project.href} target="_blank" rel="noreferrer">Open live demonstration <FiExternalLink /></a></div><span>{project.status}</span></div></div>
          </article>)}
        </section>
        <section className="zt-work-archive__cta"><span>HAVE A SIMILAR WORKFLOW?</span><h2>Let's map what your<br /><em>customers need to do.</em></h2><Link to="/contact">Discuss a project <FiArrowUpRight /></Link></section>
      </main>
    </PageWrapper>
  );
}
