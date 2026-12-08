import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheck, FiInfo } from "react-icons/fi";
import PageWrapper from "../../components/ui/PageWrapper";
import api from "../../utils/api";
import "./Pricing.css";

const regions = {
  cm: { label: "Cameroon", currency: "XAF", landing: "50,000 XAF", note: "Starting price for a focused landing page. Final scope depends on content, sections and integrations." },
  us: { label: "United States", currency: "USD", landing: "$250", note: "Starting price for a focused landing page. Final scope depends on content, sections and integrations." },
  other: { label: "Other locations", currency: "USD", landing: "Custom quote", note: "Pricing is scoped to the project and confirmed in writing before work begins." },
};

const offers = [
  { title: "Landing page", description: "One focused page for a service, offer or campaign, structured around a clear customer action.", includes: ["Responsive layout", "Offer and service messaging", "Contact or enquiry action", "Basic on-page SEO", "Deployment to your domain"], price: "region" },
  { title: "Business website", description: "A multi-page website for businesses that need to explain services, establish trust and make it easy to enquire.", includes: ["Custom page structure", "Service and about pages", "Contact form integration", "Mobile-first implementation", "Basic technical SEO"], price: "quote" },
  { title: "Lead-generation system", description: "A website or landing experience connected to a more deliberate enquiry and follow-up process.", includes: ["Conversion-focused page flow", "Structured lead capture", "Service-specific enquiry fields", "Analytics readiness", "Follow-up integration scope"], price: "quote" },
  { title: "Custom software", description: "An application built around a defined operational workflow, roles, data and integrations.", includes: ["Discovery and requirements", "Workflow and data modelling", "Application architecture", "Build and testing plan", "Phased delivery proposal"], price: "discovery" },
];

export default function Pricing() {
  const [region, setRegion] = useState("us");
  const [regionResolved, setRegionResolved] = useState(false);
  useEffect(() => {
    let active = true;
    api.get("/region").then(response => {
      if (!active) return;
      const country = response.data?.country;
      if (country === "CM") setRegion("cm");
      else if (country === "US") setRegion("us");
      else if (country) setRegion("other");
    }).catch(() => {}).finally(() => { if (active) setRegionResolved(true); });
    return () => { active = false; };
  }, []);
  const current = regions[region];
  return (
    <PageWrapper>
      <Helmet>
        <title>Pricing & Project Scope | ZeelTech Solutions</title>
        <meta name="description" content="See ZeelTech starting prices for focused landing pages and understand how business websites, lead-generation systems and custom software are scoped." />
        <link rel="canonical" href="https://zeeltechsolutions.com/pricing" />
      </Helmet>
      <main className="zt-pricing">
        <header className="zt-pricing-hero"><div className="zt-pricing-meta"><span>ZEELTECH / PROJECT INVESTMENT</span><span>CLARITY BEFORE COMMITMENT</span></div><div><span className="zt-pricing-kicker">PRICING & SCOPE</span><h1>Know the starting point.<br /><em>Understand the scope.</em></h1><p>Some projects have a clear starting price. Others need a proper look at the workflow before anyone can quote responsibly. We show the difference.</p></div><div className="zt-pricing-foot"><span>NO ARTIFICIAL DISCOUNTS</span><span>WRITTEN SCOPE BEFORE WORK BEGINS</span></div></header>
        <section className="zt-pricing-region"><div><span className="zt-pricing-index">01 / YOUR REGION</span><h2>View the relevant<br />starting price.</h2><p>We use a country hint supplied by the hosting platform to preselect a region when available. You can always change it manually. No IP address is stored by this endpoint.</p></div><div className="zt-region-control"><label htmlFor="zt-region">Pricing region {regionResolved ? "" : "· detecting"}</label><select id="zt-region" value={region} onChange={e => setRegion(e.target.value)}><option value="cm">Cameroon · XAF</option><option value="us">United States · USD</option><option value="other">Other locations</option></select><div className="zt-region-price"><span>FOCUSED LANDING PAGE</span><strong>{current.landing}</strong><p>{current.note}</p></div></div></section>
        <section className="zt-pricing-offers"><div className="zt-pricing-section-head"><span className="zt-pricing-index">02 / WHAT YOU CAN COMMISSION</span><h2>Choose the work.<br /><em>Then define the edges.</em></h2></div><div className="zt-offer-list">{offers.map((offer,i)=><article className="zt-offer" key={offer.title}><span className="zt-offer-number">0{i+1}</span><div className="zt-offer-main"><h3>{offer.title}</h3><p>{offer.description}</p><ul>{offer.includes.map(item=><li key={item}><FiCheck />{item}</li>)}</ul></div><div className="zt-offer-price"><span>{offer.price==="region"?"STARTING AT":offer.price==="discovery"?"AFTER DISCOVERY":"SCOPED QUOTE"}</span><strong>{offer.price==="region"?current.landing:offer.price==="discovery"?"Project-specific":"Based on scope"}</strong><Link to="/contact">Discuss this service <FiArrowUpRight /></Link></div></article>)}</div></section>
        <section className="zt-pricing-process"><span className="zt-pricing-index">03 / HOW QUOTING WORKS</span><div className="zt-pricing-steps"><article><b>01</b><h3>Share the brief</h3><p>Tell us what the business needs to achieve, what exists today and what must be included.</p></article><article><b>02</b><h3>Define the scope</h3><p>We confirm pages, workflows, integrations, responsibilities and anything outside the initial scope.</p></article><article><b>03</b><h3>Approve the proposal</h3><p>You receive the price, milestones and delivery expectations in writing before work starts.</p></article></div></section>
        <section className="zt-pricing-note"><FiInfo /><p>Starting prices are not a promise that every project fits the same package. Hosting, domains, paid third-party services, advertising spend, ongoing SEO and maintenance are separate unless a proposal explicitly includes them. We do not guarantee rankings, calls, bookings or revenue.</p></section>
        <section className="zt-pricing-end"><h2>Get a price based on<br /><em>the actual work.</em></h2><Link to="/contact">Describe your project <FiArrowUpRight /></Link></section>
      </main>
    </PageWrapper>
  );
}
