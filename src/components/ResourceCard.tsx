import { motion } from "framer-motion";
import { ExternalLink, Download, Eye, ArrowUpRight } from "lucide-react";

interface ResourceCardProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  href?: string;
  downloadHref?: string;
  index?: number;
  onView?: (title: string, viewUrl: string, downloadUrl?: string) => void;
}

const isViewableDoc = (url?: string) =>
  !!url && (url.includes("drive.google.com/file") || url.endsWith(".pdf"));

const ResourceCard = ({
  title,
  description,
  tags,
  imageUrl,
  href,
  downloadHref,
  index = 0,
  onView,
}: ResourceCardProps) => {
  const canView = isViewableDoc(href) && !!onView;

  const handleClick = (e: React.MouseEvent) => {
    if (canView && href) {
      e.preventDefault();
      onView!(title, href, downloadHref);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className="group bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-400 border border-border hover:border-uam-red/20 flex flex-col"
    >
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden">
        {imageUrl ? (
          <>
            <img
              src={imageUrl}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-uam-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {href && (
              <a
                href={href}
                target={canView ? undefined : "_blank"}
                rel="noopener noreferrer"
                onClick={handleClick}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-2 bg-primary-foreground text-foreground px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Eye size={16} />
                  {canView ? "Ver documento" : "Abrir enlace"}
                </div>
              </a>
            )}
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '20px 20px' }} />
            <div className="w-16 h-16 rounded-2xl bg-uam-red/10 border border-uam-red/20 flex items-center justify-center">
              <ExternalLink size={24} className="text-uam-red/60" />
            </div>
          </div>
        )}

        {/* Tags on image */}
        {imageUrl && tags.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-1.5">
            {tags.map((tag) => (
              <span key={tag} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-uam-dark/60 backdrop-blur-sm text-primary-foreground tracking-wide uppercase">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 gap-2.5">
        <h4 className="font-heading text-base font-semibold text-foreground leading-snug line-clamp-2">
          {href ? (
            <a
              href={href}
              target={canView ? undefined : "_blank"}
              rel="noopener noreferrer"
              onClick={handleClick}
              className="hover:text-uam-red transition-colors cursor-pointer inline-flex items-start gap-1"
            >
              {title}
              <ArrowUpRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
            </a>
          ) : (
            title
          )}
        </h4>

        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          {description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
          {!imageUrl && tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-0.5 rounded-md bg-secondary text-muted-foreground font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : (
            <div />
          )}

          {downloadHref && (
            <a
              href={downloadHref}
              target="_blank"
              rel="noopener noreferrer"
              className="red-gradient-btn flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg transition-all duration-200"
              aria-label={`Descargar ${title}`}
            >
              <Download size={13} />
              PDF
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ResourceCard;
