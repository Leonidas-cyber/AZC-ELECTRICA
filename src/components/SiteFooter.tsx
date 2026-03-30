import { Zap } from "lucide-react";
import logoUam from "@/assets/logo-uam-azc.jpg";
import logoCbi from "@/assets/logo-cbi.png";
import logoElectrica from "@/assets/logo-electrica.jpg";

const SiteFooter = () => (
  <footer className="bg-uam-dark text-primary-foreground relative overflow-hidden">
    {/* Subtle glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--uam-red) / 0.5), transparent)' }} />

    <div className="container mx-auto px-6 py-20 relative">
      <div className="grid md:grid-cols-3 gap-14 mb-14">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg red-gradient-btn flex items-center justify-center">
              <Zap size={16} />
            </div>
            <h3 className="font-heading text-xl font-bold">Ingeniería Eléctrica</h3>
          </div>
          <p className="text-primary-foreground/40 text-sm leading-relaxed">
            Coordinación de Ingeniería Eléctrica, División de Ciencias Básicas e Ingeniería,
            Universidad Autónoma Metropolitana, Unidad Azcapotzalco.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-uam-red mb-5">Enlaces Rápidos</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/40">
            <li><a href="#programas" className="hover:text-primary-foreground transition-colors">Programa Académico</a></li>
            <li><a href="#whatsnext" className="hover:text-primary-foreground transition-colors">Revista Watt's Next</a></li>
            <li><a href="#rama" className="hover:text-primary-foreground transition-colors">Rama IEEE & PES</a></li>
            <li><a href="https://cbi.azc.uam.mx/?page_id=29" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">DCBI — Ingeniería Eléctrica</a></li>
          </ul>
        </div>

        <div className="flex flex-col justify-between">
          <div className="flex gap-4 items-center bg-primary-foreground/5 rounded-2xl px-5 py-4 border border-primary-foreground/8">
            <img src={logoUam} alt="UAM Azcapotzalco" loading="lazy" className="h-11 w-auto object-contain rounded" />
            <span className="w-px h-8 bg-primary-foreground/10" />
            <img src={logoCbi} alt="CBI" loading="lazy" className="h-9 w-auto object-contain rounded" />
            <span className="w-px h-8 bg-primary-foreground/10" />
            <img src={logoElectrica} alt="Ingeniería Eléctrica" loading="lazy" className="h-11 w-auto object-contain rounded" />
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[11px] text-primary-foreground/25 tracking-wide">
          © 2026 · Coordinación de Ingeniería Eléctrica · Universidad Autónoma Metropolitana
        </p>
        <a href="#inicio" className="text-xs text-primary-foreground/40 hover:text-uam-red transition-colors flex items-center gap-1.5 group">
          Volver al inicio
          <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
        </a>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
