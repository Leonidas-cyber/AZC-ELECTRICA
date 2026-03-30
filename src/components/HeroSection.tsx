import { motion } from "framer-motion";
import heroJacarandas from "@/assets/hero-jacarandas.jpg";
import { ChevronDown } from "lucide-react";

const HeroSection = () => (
  <section id="inicio" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={heroJacarandas}
        alt="Jacarandas en campus universitario"
        className="w-full h-full object-cover"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-uam-dark/80 via-uam-dark/50 to-uam-dark/85" />
    </div>

    <div className="relative z-10 container mx-auto px-6 text-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full border border-primary-foreground/20 bg-uam-dark/30 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-uam-red animate-pulse" />
          <span className="text-primary-foreground/80 text-sm font-medium tracking-wider uppercase">
            Universidad Autónoma Metropolitana — Azcapotzalco
          </span>
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-tight mb-6"
      >
        Ingeniería
        <br />
        <span className="text-uam-red">Eléctrica</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-2xl mx-auto text-primary-foreground/70 text-lg md:text-xl font-light leading-relaxed mb-12"
      >
        Coordinación de Ingeniería Eléctrica — Formando los ingenieros que transformarán
        el futuro energético de México
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a
          href="#programas"
          className="inline-flex items-center justify-center px-8 py-4 bg-uam-red text-primary-foreground font-semibold rounded-md hover:bg-uam-red-dark transition-colors duration-200 tracking-wide"
        >
          Programa Académico
        </a>
        <a
          href="#rama"
          className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary-foreground/30 text-primary-foreground font-semibold rounded-md hover:border-uam-red hover:text-uam-red transition-colors duration-200 tracking-wide"
        >
          Rama IEEE &amp; PES
        </a>
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <a href="#visitas" className="text-primary-foreground/50 hover:text-uam-red transition-colors">
        <ChevronDown size={32} className="animate-bounce" />
      </a>
    </motion.div>
  </section>
);

export default HeroSection;
