import { Link } from "react-router-dom";
import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import "./Footer.css";

const groups = [
  { title: "Explore", links: [{ to: "/about", label: "The studio" }, { to: "/projects", label: "Selected work" }, { to: "/blog", label: "Insights" }] },
  { title: "Capabilities", links: [{ to: "/services", label: "Digital experiences" }, { to: "/services", label: "Custom applications" }, { to: "/services", label: "Backend engineering" }] },
  { title: "Start here", links: [{ to: "/contact", label: "Start a project" }, { to: "/pricing", label: "Pricing approach" }, { to: "/privacy", label: "Privacy" }, { to: "/terms", label: "Terms" }, { to: "/cookies", label: "Cookies" }] },
];
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/timchia-cabzeel-29a101261", icon: FiLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/zeeltechsol_237/", icon: FiInstagram },
  { label: "GitHub", href: "https://github.com/cabzeel", icon: FiGithub },
  { label: "Email", href: "mailto:cabzeel@zeeltechsolutions.com", icon: FiMail },
];
export default function Footer() {
  return <footer className="zt-footer">
    <div className="zt-footer__main">
      <div className="zt-footer__identity">
        <Link to="/" className="zt-footer__brand"><span>ZT<span>/</span></span> ZEELTECH</Link>
        <p>Digital experiences, engineered systems and thoughtful software for businesses building what comes next.</p>
        <a className="zt-footer__email" href="mailto:cabzeel@zeeltechsolutions.com">cabzeel@zeeltechsolutions.com <FiArrowUpRight /></a>
        <div className="zt-footer__socials">{socials.map(({label,href,icon:Icon}) => <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><Icon /></a>)}</div>
      </div>
      {groups.map(group => <div className="zt-footer__group" key={group.title}><h2>{group.title}</h2>{group.links.map((link,index) => <Link key={group.title+index} to={link.to}>{link.label}<FiArrowUpRight /></Link>)}</div>)}
    </div>
    <div className="zt-footer__bottom"><span>© {new Date().getFullYear()} ZeelTech Solutions</span><span>DESIGNED WITH INTENTION. ENGINEERED WITH PURPOSE.</span><span>INDEPENDENT DIGITAL STUDIO / CAMEROON</span></div>
  </footer>;
}