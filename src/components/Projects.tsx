import React, { useState } from 'react';
import { ExternalLink, Github, Eye, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { sound } from '../utils/sound';

export const Projects: React.FC = () => {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const handleImageLoad = (id: string) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  const openModal = (project: ProjectItem) => {
    sound.playClick();
    setSelectedProject(project);
  };

  return (
    <section id="projects" aria-label="Projects" className="py-2 scroll-mt-8">
      <div className="flex items-end justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-primary flex items-center">
            <span className="inline-block w-2 h-2 rounded-full bg-highlight mr-2.5 shrink-0" aria-hidden="true" />
            Featured Projects
          </h2>
          <p className="text-xs font-mono text-accent-muted mt-1">
            Selected systems, open-source work &amp; developer tools
          </p>
        </div>

        <a
          href="https://github.com/Sa7yaC"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.playTap()}
          className="text-xs font-mono text-accent-muted hover:text-highlight-ink transition-colors inline-flex items-center gap-1 group shrink-0"
        >
          <span>More on GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col rounded-2xl border border-accent/40 bg-white overflow-hidden hover:border-accent transition-colors duration-300"
          >
            {/* Image is the primary control that opens details */}
            <button
              type="button"
              onClick={() => openModal(project)}
              aria-label={`View details for ${project.title}`}
              className="relative block w-full aspect-[16/10] overflow-hidden bg-neutral-100 text-left"
            >
              {!loadedImages[project.id] && (
                <span className="absolute inset-0 skeleton-loading z-10 block" aria-hidden="true" />
              )}

              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className={`w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 ${
                  loadedImages[project.id] ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => handleImageLoad(project.id)}
                loading="lazy"
              />

              <span className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium bg-white text-primary shadow-sm">
                  <Eye className="w-3.5 h-3.5 text-highlight-ink" />
                  <span>View details</span>
                </span>
              </span>
            </button>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="text-base font-semibold text-primary group-hover:text-highlight-ink transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playTap()}
                        className="text-accent-muted hover:text-highlight-ink transition-colors p-1.5 rounded hover:bg-surface"
                        title="View source on GitHub"
                        aria-label={`GitHub source code for ${project.title}`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playTap()}
                        className="text-accent-muted hover:text-highlight-ink transition-colors p-1.5 rounded hover:bg-surface"
                        title="View live demo"
                        aria-label={`Live demo for ${project.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-primary/80 leading-relaxed font-normal">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-accent/20">
                <div className="flex flex-wrap gap-1.5 overflow-hidden">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-accent-light text-accent-strong"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-1.5 py-0.5 text-xs font-mono rounded text-accent-muted">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openModal(project)}
                  className="text-xs font-mono text-accent-muted hover:text-highlight-ink transition-colors inline-flex items-center gap-0.5 shrink-0 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
