import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Zap, BookOpen, GraduationCap, Globe, Calendar } from "lucide-react";

interface SlideData {
  imageUrl: string;
  title: string;
  subtitle: string;
  href?: string;
  badge?: string;
}

const slides: SlideData[] = [
  {
    imageUrl: "https://lh3.googleusercontent.com/d/1pSLC_Uey_ITaWlwkKgXybg65ABda62sx",
    title: "10ª Edición — Revista Watt's Next?",
    subtitle: "La edición más reciente de nuestra revista académica ya está disponible.",
    href: "#whatsnext",
    badge: "Nueva edición",
  },
  {
    imageUrl: "https://lh3.googleusercontent.com/d/1QdDysDIub45K8UfFGlK_wfDKIT4K_v6Y",
    title: "Taller: Innovación eléctrica con visión de negocio",
    subtitle: "Nuevos talleres y cursos para complementar tu formación.",
    href: "#visitas",
    badge: "Taller",
  },
  {
    imageUrl: "https://lh3.googleusercontent.com/d/1PU8DbeBe-bRADGaz-kBtn0Lu0oX7LbPc",
    title: "Taller de conexiones para luminaria fotocelda",
    subtitle: "Aprende conexiones profesionales para sistemas de iluminación.",
    href: "#visitas",
    badge: "Prácticas",
  },
  {
    imageUrl: "https://lh3.googleusercontent.com/d/1ln_9Wxv6roQ8PFO8Pg9rSEXi8BOIUXy6",
    title: "9ª Edición — Revista Watt's Next?",
    subtitle: "Artículos sobre energías renovables y sistemas de potencia.",
    href: "#whatsnext",
    badge: "Revista",
  },
];

const quickLinks = [
  { label: "Visitas y Eventos", href: "#visitas", icon: Calendar },
  { label: "Revista Watt's Next?", href: "#whatsnext", icon: BookOpen },
  { label: "Programa Académico", href: "#programas", icon: GraduationCap },
  { label: "Redes Sociales", href: "#redes", icon: Globe },
  { label: "Rama IEEE & PES", href: "#rama", icon: Zap },
];

const HeroGallery = () => {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
    setProgress(0);
  }, []);
  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          next();
          return 0;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [next]);

  const slide = slides[current];

  return (
    <section id="inicio" className="pt-[5.5rem] pb-6">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-[300px_1fr] gap-5 items-stretch">
          {/* Side panel */}
          <div className="hidden lg:flex flex-col bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]">
            {/* Panel header */}
            <div className="p-6 pb-4 border-b border-border">
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-uam-red opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-uam-red" />
                </span>
                <span className="text-[11px] font-semibold text-muted-foreground tracking-widest uppercase">Trimestre 26-P</span>
              </div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                Accesos rápidos
              </h2>
            </div>

            {/* Quick access links */}
            <nav className="p-3 flex-1 space-y-0.5">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 px-3 py-3 text-sm text-foreground rounded-xl hover:bg-uam-red/8 hover:text-uam-red transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-uam-red/15 transition-colors">
                      <Icon size={16} className="text-muted-foreground group-hover:text-uam-red transition-colors" />
                    </div>
                    <span className="font-medium">{link.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Panel footer */}
            <div className="p-4 border-t border-border">
              <p className="text-[10px] text-muted-foreground tracking-widest uppercase text-center">
                Ingeniería Eléctrica · UAM Azc
              </p>
            </div>
          </div>

          {/* Main slider */}
          <div className="group relative rounded-2xl overflow-hidden shadow-[var(--shadow-hero)] min-h-[400px] md:min-h-[520px]">
            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-uam-dark via-uam-dark/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-uam-dark/50 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Badge */}
            {slide.badge && (
              <div className="absolute top-6 left-6 z-10">
                <span className="red-gradient-btn text-xs px-4 py-1.5 rounded-full tracking-wide uppercase">
                  {slide.badge}
                </span>
              </div>
            )}

            {/* Text overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <h1 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-3 leading-[1.1] max-w-2xl">
                    {slide.title}
                  </h1>
                  <p className="text-primary-foreground/60 text-sm md:text-base max-w-lg mb-6 leading-relaxed">
                    {slide.subtitle}
                  </p>
                  {slide.href && (
                    <a
                      href={slide.href}
                      className="red-gradient-btn inline-flex items-center gap-2 px-6 py-3 text-sm rounded-lg transition-all duration-300 hover:gap-3"
                    >
                      Explorar
                      <ArrowRight size={16} />
                    </a>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Progress bar + dots */}
              <div className="flex items-center gap-3 mt-8">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setCurrent(i); setProgress(0); }}
                    className="relative h-1 rounded-full overflow-hidden transition-all duration-300"
                    style={{ width: i === current ? 48 : 16 }}
                    aria-label={`Slide ${i + 1}`}
                  >
                    <div className="absolute inset-0 bg-primary-foreground/20 rounded-full" />
                    {i === current && (
                      <div
                        className="absolute inset-y-0 left-0 bg-uam-red rounded-full transition-[width] duration-100"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </button>
                ))}
                <span className="ml-auto text-[11px] text-primary-foreground/40 font-mono tabular-nums">
                  {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Nav arrows */}
            <button
              onClick={prev}
              className="absolute left-3 bottom-28 w-9 h-9 rounded-lg bg-uam-dark/40 backdrop-blur-md border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-uam-dark/70 hover:text-primary-foreground transition-all duration-200 opacity-0 group-hover:opacity-100"
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 bottom-28 w-9 h-9 rounded-lg bg-uam-dark/40 backdrop-blur-md border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-uam-dark/70 hover:text-primary-foreground transition-all duration-200 opacity-0 group-hover:opacity-100"
              aria-label="Siguiente"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Quick nav tags — mobile-friendly */}
        <div className="flex flex-wrap gap-2.5 mt-8 justify-center">
          {quickLinks.map((tag) => {
            const Icon = tag.icon;
            return (
              <a
                key={tag.href}
                href={tag.href}
                className="group flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-border text-foreground rounded-full hover:border-uam-red hover:text-uam-red hover:shadow-[0_2px_12px_-2px_hsl(var(--uam-red)/0.25)] transition-all duration-300"
              >
                <Icon size={14} className="text-muted-foreground group-hover:text-uam-red transition-colors" />
                {tag.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroGallery;
