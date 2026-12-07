import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, Github, Layers, Calendar, User, Zap } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { sound } from '../utils/sound';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!project) return;

    lastFocusedRef.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sound.playClick();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab') return;

      const root = dialogRef.current;
      if (!root) return;
      const focusable = root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
      lastFocusedRef.current?.focus();
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={() => {
        sound.playClick();
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card border border-accent/40 shadow-xl transition-all animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close first in DOM so focus lands on it when the dialog opens */}
        <button
          ref={closeRef}
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="absolute top-3.5 right-3.5 z-30 p-2 rounded-full bg-card hover:bg-surface text-primary hover:text-highlight-ink border border-accent/40 transition-colors cursor-pointer shadow-sm"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-[16/9] w-full bg-surface-muted overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="p-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-accent-muted mb-1.5">
              {project.year && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {project.year}
                </span>
              )}
              {project.role && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {project.role}
                  </span>
                </>
              )}
            </div>

            <h2 id="modal-title" className="text-xl sm:text-2xl font-bold text-primary tracking-tight">
              {project.title}
            </h2>

            {project.tagline && (
              <p className="text-sm font-medium text-accent-muted mt-1">
                {project.tagline}
              </p>
            )}
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-lg bg-surface border border-accent/30">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="text-center sm:text-left">
                  <p className="text-xs font-mono uppercase tracking-wider text-accent-muted">
                    {metric.label}
                  </p>
                  <p className="text-sm sm:text-base font-bold font-mono text-primary mt-0.5">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-3 text-sm text-primary/85 leading-relaxed">
            <h3 className="text-xs font-mono uppercase tracking-wider text-accent-muted font-bold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-highlight-ink" /> Architecture &amp; overview
            </h3>
            <p>{project.longDescription || project.description}</p>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-accent-muted font-bold flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-highlight-ink" /> Key technical deliverables
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-primary/85 pl-4 list-disc marker:text-highlight-ink">
                {project.highlights.map((h, i) => (
                  <li key={i} className="leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-accent-muted font-bold mb-2">
              Technologies &amp; libraries
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent-light text-primary font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-accent/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-medium bg-accent-light hover:bg-surface-muted text-primary hover:text-highlight-ink transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-medium bg-primary text-canvas hover:bg-highlight-ink hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live demo</span>
                </a>
              )}
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="text-xs font-mono text-accent-muted hover:text-primary transition-colors cursor-pointer px-2 py-1"
            >
              Esc to close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
