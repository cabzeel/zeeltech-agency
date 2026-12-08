import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import "./Navbar.css";

const links = [
  { to: "/services", label: "Capabilities" },
  { to: "/projects", label: "Selected work" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Insights" },
  { to: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <motion.header
      className={`zt-nav ${scrolled ? "zt-nav--scrolled" : ""}`}
      initial={reduceMotion ? false : { y: -36, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="zt-nav__inner">
        <Link to="/" className="zt-nav__brand" aria-label="ZeelTech home">
          <span className="zt-nav__mark">Z<span>/</span>T</span>
          <span className="zt-nav__wordmark">ZEELTECH<small>DESIGN × ENGINEERING</small></span>
        </Link>

        <nav className="zt-nav__links" aria-label="Main navigation">
          {links.map((link, index) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `zt-nav__link ${isActive ? "is-active" : ""}`}>
              <span className="zt-nav__link-index">0{index + 1}</span>{link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="zt-nav__cta">Start a project <FiArrowUpRight /></Link>

        <button className="zt-nav__toggle" type="button" onClick={() => setOpen(value => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="zt-mobile-navigation">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="zt-mobile-navigation"
            className="zt-nav__mobile"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            <div className="zt-nav__mobile-meta">NAVIGATE / ZEELTECH</div>
            {links.map((link, index) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => `zt-nav__mobile-link ${isActive ? "is-active" : ""}`}>
                <span>0{index + 1}</span>{link.label}<FiArrowUpRight />
              </NavLink>
            ))}
            <Link to="/contact" className="zt-nav__mobile-cta">Start a project <FiArrowUpRight /></Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
