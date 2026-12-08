import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import PageWrapper from "../../components/ui/PageWrapper";
import "./Legal.css";

const documents = {
  privacy: {
    title: "Privacy notice",
    intro: "This notice explains what information ZeelTech Solutions receives when you contact us or use this website, and how we handle it.",
    sections: [
      ["Information you provide", "When you submit a project enquiry, we receive the details you enter, such as your name, email address, phone number, business name, website, budget range, timeline and project description."],
      ["How we use it", "We use enquiry information to respond to your request, assess project fit, prepare a scope or estimate, communicate about a project and maintain relevant business records. We do not sell personal information."],
      ["Service providers", "Information may be processed by the hosting, email and infrastructure providers required to operate this website and respond to enquiries. Those providers process information under their own terms and security practices."],
      ["Retention and security", "We retain enquiry records for as long as reasonably needed for communication, project delivery, legal obligations and legitimate business records. We use reasonable safeguards, but no internet transmission or storage system can be guaranteed completely secure."],
      ["Your choices", "You may request access, correction or deletion of personal information by emailing cabzeel@zeeltechsolutions.com. Some records may need to be retained where a legal or contractual obligation applies."],
      ["Updates and contact", "This notice may change as the website and services change. For privacy questions, contact cabzeel@zeeltechsolutions.com."],
    ],
  },
  terms: {
    title: "Website terms",
    intro: "These terms apply to your use of the ZeelTech Solutions website. A separate written proposal or service agreement governs any paid project.",
    sections: [
      ["Website information", "Website content is provided for general information about ZeelTech and its services. It is not a binding offer, guarantee of availability or substitute for a project-specific proposal."],
      ["Project engagements", "Project scope, deliverables, fees, payment milestones, timelines, ownership, support and acceptance criteria are agreed in writing before paid work begins. Changes outside the agreed scope may require a revised estimate."],
      ["Ownership and permitted use", "Unless stated otherwise, the website's text, visual design, branding and original materials belong to ZeelTech or their respective rights holders. You may not copy, republish or commercially exploit them without permission."],
      ["Third-party services", "Links to third-party websites and tools are provided for convenience. ZeelTech does not control and is not responsible for their content, availability or policies."],
      ["No guaranteed outcomes", "We do not guarantee search rankings, traffic, enquiries, sales, revenue or other business outcomes. Results depend on factors outside a website build, including market conditions, competition, offer, pricing, advertising and follow-up."],
      ["Changes and contact", "We may update these terms as the website changes. Questions can be sent to cabzeel@zeeltechsolutions.com."],
    ],
  },
  cookies: {
    title: "Cookie notice",
    intro: "This page describes browser storage and cookies used by this website. The live implementation should be reviewed whenever analytics, advertising or embedded third-party tools are added.",
    sections: [
      ["Essential operation", "The website may use browser storage that is necessary for application functions, such as keeping an authenticated admin session. These functions are not used to build advertising profiles."],
      ["Analytics and advertising", "This notice does not claim that analytics or advertising trackers are active. If non-essential analytics, advertising pixels or similar technologies are introduced, the site must disclose them and obtain consent where required before they run."],
      ["Third-party embeds", "Embedded maps, scheduling tools, videos or other third-party services may set their own cookies or collect usage information when loaded. Their providers' privacy and cookie notices apply."],
      ["Managing browser data", "You can manage or delete cookies and site storage through your browser settings. Blocking essential storage may affect sign-in or other site functions."],
      ["Contact", "For questions about cookies or browser storage, email cabzeel@zeeltechsolutions.com."],
    ],
  },
};

export default function Legal() {
  const { pathname } = useLocation();
  const key = pathname.split("/").filter(Boolean).at(-1);
  const page = documents[key] || documents.privacy;
  return (
    <PageWrapper>
      <Helmet>
        <title>{page.title} | ZeelTech Solutions</title>
        <meta name="description" content={page.intro} />
        <meta name="robots" content="index,follow" />
      </Helmet>
      <main className="zt-legal">
        <header className="zt-legal-hero"><span>ZEELTECH / POLICIES</span><h1>{page.title}</h1><p>{page.intro}</p></header>
        <article className="zt-legal-content">
          <p className="zt-legal-review">Last updated: December 2026. These website notices are operational drafts and have not been reviewed by a qualified legal professional.</p>
          {page.sections.map(([heading, body], index) => <section key={heading}><span>0{index + 1}</span><div><h2>{heading}</h2><p>{body}</p></div></section>)}
          <Link to="/contact">Contact ZeelTech <span>↗</span></Link>
        </article>
      </main>
    </PageWrapper>
  );
}
