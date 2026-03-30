import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

const SectionHeading = ({ id, title, subtitle, children }: SectionHeadingProps) => (
  <section id={id} className="scroll-mt-24">
    <div className="container mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-14"
      >
        <div className="flex items-center gap-4 mb-5">
          <div className="section-divider" />
          <span className="text-[11px] font-semibold text-uam-red tracking-[0.15em] uppercase">
            {id === "visitas" ? "Actividades" : id === "whatsnext" ? "Publicación" : id === "programas" ? "Currículo" : id === "redes" ? "Comunidad" : "IEEE"}
          </span>
        </div>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.25rem] font-bold text-foreground leading-[1.1] mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </motion.div>
      {children}
    </div>
  </section>
);

export default SectionHeading;
