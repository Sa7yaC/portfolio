import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { TechIcons } from './Icons';

export const TechStack: React.FC = () => {
  const { techStack } = portfolioData;

  return (
    <section id="tech" aria-label="Tech Stack" className="py-2 scroll-mt-8">
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-primary flex items-center">
          <span className="inline-block w-2 h-2 rounded-full bg-highlight mr-2.5 shrink-0" aria-hidden="true" />
          Tech Stack
        </h2>
        <p className="text-xs font-mono text-accent-muted mt-1">
          Technologies &amp; frameworks I work with regularly
        </p>
      </div>

      {/* Logo grid without category tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-1">
        {techStack.map((tech) => {
          const IconComponent = TechIcons[tech.name];
          return (
            <div
              key={tech.name}
              className="group flex items-center gap-3 py-2.5 px-1 rounded-lg hover:bg-surface transition-colors duration-200"
            >
              <div className="w-8 h-8 rounded-md bg-accent-light flex items-center justify-center p-1.5 shrink-0">
                {IconComponent ? (
                  <IconComponent className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110" />
                ) : (
                  <span className="text-xs font-mono font-bold text-primary">
                    {tech.name.slice(0, 2)}
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-primary group-hover:text-highlight-ink transition-colors truncate">
                  {tech.name}
                </p>
                <p className="text-xs font-mono text-accent-muted capitalize truncate">
                  {tech.category}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
