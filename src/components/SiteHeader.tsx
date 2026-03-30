import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoUam from "@/assets/logo-uam-azc.jpg";
import logoCbi from "@/assets/logo-cbi.png";
import logoElectrica from "@/assets/logo-electrica.jpg";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Eventos", href: "#visitas" },
  { label: "Revista", href: "#whatsnext" },
  { label: "Programa", href: "#programas" },
  { label: "Redes", href: "#redes" },
  { label: "Rama IEEE", href: "#rama" },
];

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-uam-dark/95 backdrop-blur-xl shadow-[0_1px_0_hsla(0,0%,100%,0.06),0_4px_24px_-4px_hsla(0,0%,0%,0.3)]"
          : "bg-uam-dark"
      }`}
    >
      {/* Top red accent line */}
      <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, hsl(var(--uam-red)), hsl(var(--uam-red-glow)), hsl(var(--uam-red)))' }} />

      <div className="container mx-auto flex items-center justify-between h-[4.5rem] px-6">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="flex items-center gap-3 bg-primary-foreground/8 backdrop-blur-sm rounded-full px-4 py-1.5 border border-primary-foreground/8 group-hover:border-primary-foreground/15 transition-colors">
            <img src={logoUam} alt="UAM Azcapotzalco" className="h-8 w-auto object-contain rounded-sm" />
            <span className="w-px h-5 bg-primary-foreground/15 hidden sm:block" />
            <img src={logoCbi} alt="CBI" className="h-6 w-auto object-contain rounded-sm hidden sm:block" />
            <span className="w-px h-5 bg-primary-foreground/15 hidden md:block" />
            <img src={logoElectrica} alt="Ingeniería Eléctrica" className="h-8 w-auto object-contain rounded-sm hidden md:block" />
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link px-3.5 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-primary-foreground/70 hover:text-primary-foreground transition-colors w-10 h-10 flex items-center justify-center rounded-lg hover:bg-primary-foreground/10"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-uam-dark/98 backdrop-blur-xl border-t border-primary-foreground/5"
          >
            <div className="px-6 py-4 space-y-1">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="block py-3 px-3 rounded-lg nav-link text-base hover:bg-primary-foreground/5"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteHeader;
