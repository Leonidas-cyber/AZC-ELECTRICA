import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Download } from "lucide-react";

interface PDFViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  viewUrl: string;
  downloadUrl?: string;
}

/**
 * Converts a Google Drive /view link to an embeddable /preview link.
 * Falls back to the original URL for non-Drive links.
 */
const toEmbedUrl = (url: string): string => {
  const match = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (match) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
};

const PDFViewerModal = ({ isOpen, onClose, title, viewUrl, downloadUrl }: PDFViewerModalProps) => {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const embedUrl = toEmbedUrl(viewUrl);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-uam-dark/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-5xl h-[85vh] bg-card rounded-xl shadow-2xl border border-border overflow-hidden flex flex-col z-10"
          >
            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-secondary/50">
              <h4 className="font-heading text-lg font-semibold text-foreground truncate pr-4">
                {title}
              </h4>

              <div className="flex items-center gap-2 shrink-0">
                {downloadUrl && (
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-uam-red border border-uam-red/30 rounded-md hover:bg-uam-red hover:text-primary-foreground transition-colors"
                  >
                    <Download size={16} />
                    <span className="hidden sm:inline">Descargar</span>
                  </a>
                )}
                <a
                  href={viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground border border-border rounded-md hover:bg-secondary transition-colors"
                >
                  <ExternalLink size={16} />
                  <span className="hidden sm:inline">Nueva pestaña</span>
                </a>
                <button
                  onClick={onClose}
                  className="inline-flex items-center justify-center w-10 h-10 text-muted-foreground border border-border rounded-md hover:bg-uam-red hover:text-primary-foreground hover:border-uam-red transition-colors"
                  aria-label="Cerrar visor"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Iframe */}
            <div className="flex-1 min-h-0 bg-muted">
              <iframe
                src={embedUrl}
                title={`Visor: ${title}`}
                className="w-full h-full border-0"
                allow="autoplay"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PDFViewerModal;
