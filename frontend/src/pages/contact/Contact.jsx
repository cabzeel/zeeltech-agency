import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { FiArrowUpRight, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import toast from "react-hot-toast";
import PageWrapper from "../../components/ui/PageWrapper";
import api from "../../utils/api";
import "./Contact.css";

const SERVICES = [
  "HVAC website / redesign",
  "Lead-generation landing page",
  "Quote request funnel",
  "Local SEO / Google Business Profile",
  "Custom business software",
  "E-commerce / online ordering",
  "Other",
];

const TIMELINES = ["As soon as possible", "Within 2–4 weeks", "Within 1–3 months", "Just researching"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", business: "", phone: "", service: "",
    budget: "", budgetCurrency: "USD", timeline: "", website: "", features: "", message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => { let active = true; api.get("/region").then(r => { if (!active) return; if (r.data?.country === "CM") setForm(current => ({ ...current, budgetCurrency: "XAF" })); }).catch(() => {}); return () => { active = false; }; }, []);
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.service || !form.message.trim()) {
      toast.error("Complete the required fields so we can assess the request.");
      return;
    }
    setSubmitting(true);
    const context = [
      `Business: ${form.business || "Not provided"}`,
      `Service: ${form.service}`,
      `Budget: ${form.budget ? `${form.budget} ${form.budgetCurrency}` : "Not provided"}`,
      `Timeline: ${form.timeline || "Not provided"}`,
      `Current website: ${form.website || "Not provided"}`,
      `Required features: ${form.features || "Not provided"}`,
      "",
      "Project details:",
      form.message,
    ].join("\n");
    try {
      await api.post("/contacts", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        business: form.business.trim(),
        service: form.service,
        budget: form.budget ? `${form.budget} ${form.budgetCurrency}` : "",
        timeline: form.timeline,
        website: form.website.trim(),
        features: form.features.trim(),
        source: "website",
        subject: `Project enquiry: ${form.service}`,
        message: context,
      });
      toast.success("Your project enquiry has been sent.");
      setForm({ name: "", email: "", business: "", phone: "", service: "", budget: "", budgetCurrency: form.budgetCurrency, timeline: "", website: "", features: "", message: "" });
    } catch {
      toast.error("The enquiry could not be sent. Email cabzeel@zeeltechsolutions.com directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PageWrapper>
      <Helmet>
        <title>Start a Project | ZeelTech Solutions</title>
        <meta name="description" content="Tell ZeelTech what your business needs: a website, a better quote funnel, local search improvements or custom software. Get a clear project scope before work begins." />
        <link rel="canonical" href="https://zeeltechsolutions.com/contact" />
      </Helmet>

      <main className="zt-contact">
        <section className="zt-contact-hero">
          <div className="zt-contact-hero__meta"><span>ZEELTECH / PROJECT ENQUIRY</span><span>START WITH THE PROBLEM</span></div>
          <div className="zt-contact-hero__content">
            <span className="zt-contact-kicker"><i /> PROJECT INTAKE</span>
            <h1>Tell us what needs<br /><em>to work better.</em></h1>
            <p>Give us the useful details. We’ll review the request, identify the right scope and respond with the next practical step. No pressure to commit.</p>
          </div>
          <div className="zt-contact-hero__foot"><span>01 / THE BRIEF</span><span>CLARITY BEFORE QUOTATION</span></div>
        </section>

        <section className="zt-contact-body">
          <aside className="zt-contact-aside">
            <span className="zt-contact-index">02 / DIRECT CONTACT</span>
            <h2>Talk to the person<br />doing the work.</h2>
            <p>ZeelTech is an independent development studio based in Cameroon, working with businesses internationally.</p>
            <a href="mailto:cabzeel@zeeltechsolutions.com"><FiMail /> cabzeel@zeeltechsolutions.com <FiArrowUpRight /></a>
            <div className="zt-contact-note"><FiMapPin /><span>Based in Cameroon<br />Available for international projects</span></div>
            <div className="zt-contact-aside-rule" />
            <span className="zt-contact-index">WHAT HAPPENS NEXT</span>
            <ol>
              <li><b>01</b><span>We review your brief and current setup.</span></li>
              <li><b>02</b><span>We clarify scope, priorities and constraints.</span></li>
              <li><b>03</b><span>You receive a proposed approach, timeline and price.</span></li>
            </ol>
          </aside>

          <motion.div className="zt-contact-form-wrap" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <form className="zt-contact-form" onSubmit={handleSubmit}>
              <div className="zt-contact-form__head"><span>PROJECT DETAILS / 01</span><span>* REQUIRED</span></div>
              <div className="zt-contact-fields">
                <label>Your name *<input name="name" value={form.name} onChange={update} autoComplete="name" required placeholder="Your full name" /></label>
                <label>Work email *<input type="email" name="email" value={form.email} onChange={update} autoComplete="email" required placeholder="you@company.com" /></label>
                <label>Business / company<input name="business" value={form.business} onChange={update} placeholder="Company name" /></label>
                <label>Phone / WhatsApp<input name="phone" value={form.phone} onChange={update} autoComplete="tel" placeholder="Include country code" /></label>
                <label className="zt-contact-field--wide">What do you need? *
                  <select name="service" value={form.service} onChange={update} required>
                    <option value="">Choose the closest match</option>
                    {SERVICES.map((service) => <option key={service} value={service}>{service}</option>)}
                  </select>
                </label>
                <label>Working budget amount
                  <input type="number" name="budget" min="0" step="any" value={form.budget} onChange={update} placeholder="Enter an amount" />
                </label>
                <label>Budget currency
                  <select name="budgetCurrency" value={form.budgetCurrency} onChange={update}>
                    <option value="USD">USD · US dollars</option>
                    <option value="XAF">XAF · Central African CFA francs</option>
                  </select>
                </label>
                <label>Target timeline
                  <select name="timeline" value={form.timeline} onChange={update}>
                    <option value="">Select a timeline</option>
                    {TIMELINES.map((timeline) => <option key={timeline}>{timeline}</option>)}
                  </select>
                </label>
                <label className="zt-contact-field--wide">Current website (if any)<input type="url" name="website" value={form.website} onChange={update} placeholder="https://yourwebsite.com" /></label>
                <label className="zt-contact-field--wide">Features or integrations needed<textarea name="features" value={form.features} onChange={update} rows="3" placeholder="Online quote requests, booking, CRM connection, payment, service-area pages..." /></label>
                <label className="zt-contact-field--wide">What should we know about the project? *<textarea name="message" value={form.message} onChange={update} rows="6" required placeholder="What is happening today, what is not working, and what should the new system help people do?" /></label>
              </div>
              <div className="zt-contact-form__submit">
                <p>Your details are used only to respond to this enquiry.</p>
                <button type="submit" disabled={submitting}>{submitting ? "Sending brief…" : "Send project brief"} <FiSend /></button>
              </div>
            </form>
          </motion.div>
        </section>
      </main>
    </PageWrapper>
  );
}
