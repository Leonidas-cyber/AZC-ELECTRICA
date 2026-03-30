import { useState, useCallback } from "react";
import SiteHeader from "@/components/SiteHeader";
import HeroGallery from "@/components/HeroGallery";
import SectionHeading from "@/components/SectionHeading";
import ResourceCard from "@/components/ResourceCard";
import SiteFooter from "@/components/SiteFooter";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import PDFViewerModal from "@/components/PDFViewerModal";

interface CardData {
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  href?: string;
  downloadHref?: string;
}

const visitasCards: CardData[] = [
  {
    title: "Taller: Innovación eléctrica con visión de negocio",
    description: "Taller práctico sobre innovación y emprendimiento en el sector eléctrico.",
    tags: ["Talleres"],
    imageUrl: "https://lh3.googleusercontent.com/d/1QdDysDIub45K8UfFGlK_wfDKIT4K_v6Y",
    href: "https://drive.google.com/file/d/1QdDysDIub45K8UfFGlK_wfDKIT4K_v6Y/view",
  },
  {
    title: "Taller de conexiones para luminaria fotocelda",
    description: "Aprende a realizar conexiones profesionales para sistemas de iluminación.",
    tags: ["Talleres"],
    imageUrl: "https://lh3.googleusercontent.com/d/1PU8DbeBe-bRADGaz-kBtn0Lu0oX7LbPc",
    href: "https://drive.google.com/file/d/1BwZqPO1hO2JozMimO9p0P_5ybuDiQfyJ/view",
  },
  {
    title: "Eventos y Congresos",
    description: "Encuentros académicos, conferencias y actividades de la comunidad.",
    tags: ["Comunidad", "Eventos"],
  },
  {
    title: "Mentorías Académicas",
    description: "Programa de acompañamiento para estudiantes en su formación profesional.",
    tags: ["Comunidad"],
  },
];

const revistaCards: CardData[] = [
  {
    title: "10ª Edición — Watt's Next?",
    description: "La edición más reciente de la revista académica de Ingeniería Eléctrica.",
    tags: ["2026"],
    imageUrl: "https://lh3.googleusercontent.com/d/1pSLC_Uey_ITaWlwkKgXybg65ABda62sx",
    href: "https://drive.google.com/file/d/1-6M6L4JS_vPXPwcTENnXUOtKJHNdkxWz/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=1-6M6L4JS_vPXPwcTENnXUOtKJHNdkxWz",
  },
  {
    title: "9ª Edición — Watt's Next?",
    description: "Artículos sobre energías renovables y sistemas de potencia.",
    tags: ["2025"],
    imageUrl: "https://lh3.googleusercontent.com/d/1ln_9Wxv6roQ8PFO8Pg9rSEXi8BOIUXy6",
    href: "https://drive.google.com/file/d/1kHtoRxbReFPKlQ979xIvISErkktz7Wjv/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=1kHtoRxbReFPKlQ979xIvISErkktz7Wjv",
  },
  {
    title: "8ª Edición — Watt's Next?",
    description: "Investigación y desarrollo en ingeniería eléctrica.",
    tags: ["Revista"],
    imageUrl: "https://lh3.googleusercontent.com/d/19vK8CdgQ7N-uPoh1dIuGwVsvbNCzpxgb",
    href: "https://drive.google.com/file/d/1ym-l3Umy_4HPrSPE-RWJ-9QDHdV0tULS/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=1ym-l3Umy_4HPrSPE-RWJ-9QDHdV0tULS",
  },
  {
    title: "7ª Edición — Watt's Next?",
    description: "Análisis de sistemas eléctricos y electrónica de potencia.",
    tags: ["Revista"],
    imageUrl: "https://lh3.googleusercontent.com/d/1HYS60uaCczIgJRLrolOnr9z4XJwvbf3K",
    href: "https://drive.google.com/file/d/1R2tu6eDkeXccESW-bmYOJnaDsszG9y-A/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=1R2tu6eDkeXccESW-bmYOJnaDsszG9y-A",
  },
  {
    title: "6ª Edición — Watt's Next?",
    description: "Contribuciones académicas de la comunidad de ingeniería eléctrica.",
    tags: ["Revista"],
    imageUrl: "https://lh3.googleusercontent.com/d/1b6VbOEnrsiTNWqsGrxqePZ4KsxSuB0aK",
    href: "https://drive.google.com/file/d/18wWuriDlLfRJqsYOfRGXe6CnDazxgSSw/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=18wWuriDlLfRJqsYOfRGXe6CnDazxgSSw",
  },
  {
    title: "5ª Edición — Watt's Next?",
    description: "Edición enfocada en automatización y control.",
    tags: ["Revista"],
    imageUrl: "https://lh3.googleusercontent.com/d/1-8x4Xc75GUXw3omWHZVb7-Gy4LkPJbDT",
    href: "https://drive.google.com/file/d/1yXDBvjj-e8wZR1nj5WCnZbReLr2BQ0FE/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=1yXDBvjj-e8wZR1nj5WCnZbReLr2BQ0FE",
  },
  {
    title: "4ª Edición — Watt's Next?",
    description: "Exploración de nuevas tecnologías eléctricas.",
    tags: ["Revista"],
    imageUrl: "https://lh3.googleusercontent.com/d/1JQia-htxpEqnp3VBt3DYobOjne8bsJH8",
    href: "https://drive.google.com/file/d/1UyNuPU1aJMEaNhU42z2Ji4uli1hWjhc3/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=1UyNuPU1aJMEaNhU42z2Ji4uli1hWjhc3",
  },
  {
    title: "3ª Edición — Watt's Next?",
    description: "Primeros pasos de la revista académica.",
    tags: ["Revista"],
    imageUrl: "https://lh3.googleusercontent.com/d/1_GLHpnLzfyBCcE33W_I8bSoRD0MrQQ_j",
    href: "https://drive.google.com/file/d/1fpjsExwpSeWpw4RWcfbBRxlPMlJ5co4n/view",
    downloadHref: "https://drive.google.com/uc?export=download&id=1fpjsExwpSeWpw4RWcfbBRxlPMlJ5co4n",
  },
];

const programaCards: CardData[] = [
  {
    title: "Plan de Estudios",
    description: "Consulta el plan de estudios vigente de la carrera.",
    tags: ["Plan vigente"],
    href: "https://www.admision.uam.mx/orientafest.uam/Planes%20de%20estudio/Ingenieria-Electrica-AZC.pdf",
  },
  {
    title: "Mapa Curricular",
    description: "Boligrama con la estructura de UEAs por trimestre.",
    tags: ["Boligrama"],
    href: "https://dcbi.azc.uam.mx/media/Licenciaturas/boligramas/boligrama_ingElectronica.pdf",
  },
  {
    title: "Licenciatura en Ingeniería Eléctrica",
    description: "Información oficial del Departamento de Ciencias Básicas e Ingeniería.",
    tags: ["DCBI"],
    href: "https://cbi.azc.uam.mx/?page_id=29",
  },
  {
    title: "Propuesta de Modificaciones",
    description: "Nueva propuesta de UEAs para el plan de estudios.",
    tags: ["Propuesta"],
  },
];

const redesCards: CardData[] = [
  {
    title: "YouTube — Charlas Eléctricas",
    description: "Canal oficial con conferencias, tutoriales y eventos grabados.",
    tags: ["YouTube"],
    imageUrl: "https://lh3.googleusercontent.com/d/1GnOlhHvlhNrS1inN9l3YQruEgvXCZ1yh",
    href: "https://www.youtube.com/@ElectricaUAM-Azc",
  },
  {
    title: "Facebook",
    description: "Noticias y actualizaciones de la coordinación.",
    tags: ["Facebook"],
    imageUrl: "https://lh3.googleusercontent.com/d/1T1nJWTWx-8dcZxOyDatXnh9ehKOiYFPr",
    href: "https://www.facebook.com/profile.php?id=61557996122528",
  },
  {
    title: "TikTok",
    description: "Contenido dinámico sobre ingeniería eléctrica.",
    tags: ["TikTok"],
    imageUrl: "https://lh3.googleusercontent.com/d/1a3XMEfqtqXlUaLgqLZSsicvdIe-IWl1B",
    href: "https://www.tiktok.com/@coord_ing_electrica",
  },
  {
    title: "Instagram",
    description: "Galería visual de eventos y actividades.",
    tags: ["Instagram"],
    imageUrl: "https://lh3.googleusercontent.com/d/1bKTbidnyh6wF4U_PCurI1Po57FhBq_lS",
    href: "https://www.instagram.com/coord_ing_electrica/",
  },
];

const ramaCards: CardData[] = [
  {
    title: "Miembros IEEE — Registro",
    description: "Participa en talleres, eventos y proyectos + membresía de IEEE con acceso a artículos científicos, descuentos y competencias. 5° trimestre en adelante.",
    tags: ["IEEE"],
    imageUrl: "https://lh3.googleusercontent.com/d/1pk649ukC7yRy5Oa4wElkhuQiURP4gJpd",
    href: "https://forms.gle/XgVVE5poN7v8HZtJ9",
  },
  {
    title: "Voluntarios — Registro",
    description: "Participa en talleres, eventos y proyectos sin necesidad de membresía. 1° trimestre en adelante.",
    tags: ["Voluntarios"],
    imageUrl: "https://lh3.googleusercontent.com/d/1pk649ukC7yRy5Oa4wElkhuQiURP4gJpd",
    href: "https://forms.gle/dSbyHJu7LwVitMhNA",
  },
  {
    title: "PES — Power & Energy Society",
    description: "Descubre proyectos y actividades en energía e ingeniería eléctrica.",
    tags: ["PES", "IEEE"],
    imageUrl: "https://lh3.googleusercontent.com/d/1eYe2ZDa_cRdQGQ1i_-knH4jJWjmmEdjC",
    href: "https://forms.gle/AVLbsne67HsQRCNZ9",
  },
  {
    title: "Redes Sociales de la Rama",
    description: "Sigue las actividades de la Rama IEEE UAM Azcapotzalco en Instagram.",
    tags: ["Instagram"],
    imageUrl: "https://lh3.googleusercontent.com/d/1pg77RS2w7FSBttOWOZWmMnF_e0TIh21U",
    href: "https://www.instagram.com/ieee.uam.azcapotzalco",
  },
];

const Index = () => {
  const [viewer, setViewer] = useState<{ title: string; viewUrl: string; downloadUrl?: string } | null>(null);

  const handleView = useCallback((title: string, viewUrl: string, downloadUrl?: string) => {
    setViewer({ title, viewUrl, downloadUrl });
  }, []);

  const CardGrid = ({ cards }: { cards: CardData[] }) => (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => (
        <ResourceCard key={card.title} {...card} index={i} onView={handleView} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <HeroGallery />

      <SectionHeading
        id="visitas"
        title="Visitas Académicas, Talleres y Eventos"
        subtitle="Actividades prácticas y experiencias que complementan tu formación como ingeniero eléctrico."
      >
        <CardGrid cards={visitasCards} />
      </SectionHeading>

      <div className="bg-uam-warm-gray">
        <SectionHeading
          id="whatsnext"
          title="Revista Watt's Next?"
          subtitle="Publicación académica con artículos de investigación, desarrollo y divulgación. Descarga cada edición en PDF."
        >
          <CardGrid cards={revistaCards} />
        </SectionHeading>
      </div>

      <SectionHeading
        id="programas"
        title="Programa Académico"
        subtitle="Recursos oficiales sobre el plan de estudios y la estructura curricular de la carrera."
      >
        <CardGrid cards={programaCards} />
      </SectionHeading>

      <div className="bg-uam-warm-gray">
        <SectionHeading
          id="redes"
          title="Redes Sociales"
          subtitle="Mantente conectado con la comunidad de Ingeniería Eléctrica UAM Azcapotzalco."
        >
          <CardGrid cards={redesCards} />
        </SectionHeading>
      </div>

      <SectionHeading
        id="rama"
        title="Rama IEEE y PES"
        subtitle="Únete a la rama estudiantil del Institute of Electrical and Electronics Engineers en la UAM Azcapotzalco."
      >
        <CardGrid cards={ramaCards} />
      </SectionHeading>

      <SiteFooter />
      <ScrollToTopButton />

      {/* PDF Viewer Modal */}
      <PDFViewerModal
        isOpen={!!viewer}
        onClose={() => setViewer(null)}
        title={viewer?.title ?? ""}
        viewUrl={viewer?.viewUrl ?? ""}
        downloadUrl={viewer?.downloadUrl}
      />
    </div>
  );
};

export default Index;
