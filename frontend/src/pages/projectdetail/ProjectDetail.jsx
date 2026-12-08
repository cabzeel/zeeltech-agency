import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import PageWrapper from "../../components/ui/PageWrapper";
import "./ProjectDetail.css";

const projects = {
  "zeeltech-hvac": {
    name: "ZeelTech HVAC", type: "Lead generation system", origin: "Internal demonstration",
    url: "https://hvac.zeeltechsolutions.com", description: "An HVAC service-business demonstration focused on making service information, service areas and quote requests easier to navigate.",
    challenge: "Home-service customers often arrive with an immediate need. They should not have to search through generic marketing copy to understand what a contractor serves or how to request help.",
    approach: "The demonstration organizes the experience around service intent: explain the work, make service coverage visible, establish trust through clear information and keep the enquiry path easy to reach.",
    scope: ["Service-focused information architecture", "Dedicated service and service-area content", "Prominent enquiry paths", "Responsive layouts for mobile visitors"],
    workflow: ["Visitor identifies the service they need", "Visitor checks relevant service information and coverage", "Visitor moves to the enquiry path with less navigation friction"],
    note: "This is ZeelTech's internal demonstration. It is not presented as a client engagement and no booking, ranking or revenue results are claimed."
  },
  "pastries-ordering-demo": {
    name: "Pastries Demo", type: "Ordering experience", origin: "Concept demonstration",
    url: "https://pastriesdemo.netlify.app", description: "A bakery ordering concept that presents products and guides visitors from browsing toward an order.",
    challenge: "When product information is scattered across social posts and messages, customers have to work harder to understand the offer and decide what to order.",
    approach: "The concept brings product discovery and ordering intent into one focused digital experience, with the offer presented before the customer takes the next step.",
    scope: ["Product-led landing experience", "Organized product presentation", "Mobile-first browsing", "Clear next step toward ordering"],
    workflow: ["Customer discovers the bakery offer", "Customer browses the presented products", "Customer proceeds toward the ordering channel"],
    note: "This is a concept demonstration, not a claimed client project. The page illustrates an approach and does not imply verified order volume or conversion results."
  },
  "zeeshop-237": {
    name: "ZeeShop 237", type: "E-commerce system", origin: "Concept demonstration",
    url: "https://zeeshop237.netlify.app", description: "A storefront concept exploring catalogue structure, product discovery and a clearer browsing-to-purchase journey.",
    challenge: "A storefront needs to help shoppers understand what is available, compare products and find a clear path to the next purchase step.",
    approach: "The concept uses a structured catalogue and product-led presentation to demonstrate how a digital shop can organize browsing and buying information.",
    scope: ["Storefront and catalogue structure", "Product discovery presentation", "Shopping-oriented page hierarchy", "Responsive shopping experience"],
    workflow: ["Shopper enters the storefront", "Shopper explores products and categories", "Shopper follows the purchase path presented by the demo"],
    note: "This is a concept demonstration. It is not evidence of a production payment integration, completed client deployment or measured sales performance."
  },
  "techhub-237": {
    name: "TechHub 237", type: "Digital storefront", origin: "Concept demonstration",
    url: "https://techhub237.netlify.app", description: "A technology retail concept for presenting products, categories and buying information in a more structured storefront.",
    challenge: "Technology products can be difficult to compare when key product and buying information is presented inconsistently.",
    approach: "The concept structures the storefront around product categories and clear product presentation, giving visitors a more deliberate way to explore the range.",
    scope: ["Retail storefront structure", "Category-led product discovery", "Product information presentation", "Responsive layouts"],
    workflow: ["Visitor enters the store", "Visitor explores product categories", "Visitor reviews product information and the next buying step"],
    note: "This is a concept demonstration. No client relationship, inventory integration or sales outcomes are implied."
  }
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects[slug];

  if (!project) return (
    <PageWrapper>
      <Helmet><title>Project not found | ZeelTech Solutions</title><meta name="robots" content="noindex" /></Helmet>
      <main className="zt-case"><Link to="/projects" className="zt-case__back"><FiArrowLeft /> Back to selected work</Link><h1>Project not found.</h1><p>This project may have moved or is not part of the public work archive.</p></main>
    </PageWrapper>
  );

  const canonical = `https://zeeltechsolutions.com/projects/${slug}`;
  return (
    <PageWrapper>
      <Helmet>
        <title>{project.name} | ZeelTech Case Study</title>
        <meta name="description" content={project.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`${project.name} | ZeelTech`} />
        <meta property="og:description" content={project.description} />
        <meta property="og:url" content={canonical} />
      </Helmet>
      <main className="zt-case">
        <Link to="/projects" className="zt-case__back"><FiArrowLeft /> Back to selected work</Link>
        <header className="zt-case__hero">
          <div className="zt-case__eyebrow"><span>{project.type}</span><span>{project.origin}</span></div>
          <h1>{project.name}<br /><em>Designed around the workflow.</em></h1>
          <p>{project.description}</p>
          <a className="zt-case__live" href={project.url} target="_blank" rel="noreferrer">Open live demonstration <FiExternalLink /></a>
        </header>
        <div className="zt-case__facts"><div><small>PROJECT TYPE</small><strong>{project.type}</strong></div><div><small>ORIGIN</small><strong>{project.origin}</strong></div><div><small>LIVE EXPERIENCE</small><strong>Available in new tab</strong></div></div>
        <section className="zt-case__section"><span>01 / THE PROBLEM</span><h2>What the experience needs to solve.</h2><p>{project.challenge}</p></section>
        <section className="zt-case__section zt-case__section--split"><div><span>02 / THE APPROACH</span><h2>Structure before decoration.</h2><p>{project.approach}</p></div><div><span>03 / SCOPE</span><ul>{project.scope.map(item => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="zt-case__section"><span>04 / USER FLOW</span><h2>A clearer path through the experience.</h2><ol>{project.workflow.map((item, i) => <li key={item}><b>0{i+1}</b>{item}</li>)}</ol></section>
        <aside className="zt-case__disclosure">{project.note}</aside>
        <footer className="zt-case__footer"><div><span>HAVE A SIMILAR SYSTEM IN MIND?</span><h2>Let's define the workflow<br /><em>before we build the interface.</em></h2></div><Link to="/contact">Discuss a project <FiArrowUpRight /></Link></footer>
      </main>
    </PageWrapper>
  );
}
