import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { CompanyLogoBadge } from './Icons';

export const Experience: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" aria-label="Work Experience" className="py-2 scroll-mt-8">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-primary flex items-center">
          <span className="inline-block w-2 h-2 rounded-full bg-highlight mr-2.5 shrink-0" aria-hidden="true" />
          Work Experience
        </h2>
        <p className="text-xs font-mono text-accent-muted mt-1">
          Engineering roles, internships &amp; open-source contributions
        </p>
      </div>

      <ol className="space-y-1">
        {experience.map((item) => (
          <li key={item.id} className="group grid grid-cols-[2.5rem_1fr] gap-4 py-5 border-t border-accent/40 first:border-t-0 first:pt-0">
            {/* Marker: company logo on the timeline */}
            <div className="pt-0.5">
              <CompanyLogoBadge name={item.company} logo={item.logo} className="w-10 h-10" />
            </div>

            <div className="min-w-0">
              {/* Header: Company, Role, Date */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-semibold text-primary transition-colors group-hover:text-highlight-ink">
                      {item.company}
                    </h3>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-muted hover:text-highlight-ink transition-colors inline-flex items-center"
                        aria-label={`Visit ${item.company}`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm font-medium text-primary/80 mt-0.5">
                    {item.position}
                  </p>
                </div>

                {/* Start and End Date */}
                <div className="sm:text-right shrink-0">
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-mono bg-accent-light text-accent-strong">
                    {item.startDate} – {item.endDate}
                  </span>
                  {item.location && (
                    <p className="text-xs font-mono text-accent-muted mt-1 hidden sm:block">
                      {item.location}
                    </p>
                  )}
                </div>
              </div>

              {/* Description */}
              <ul className="space-y-1.5 mt-3 text-sm text-primary/85 pl-4 list-disc marker:text-highlight-ink">
                {item.description.map((point, index) => (
                  <li key={index} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>

              {/* Skills as inline text */}
              {item.skills && item.skills.length > 0 && (
                <p className="mt-3 text-xs font-mono text-accent-muted leading-relaxed">
                  <span className="text-primary/70">Tech:</span> {item.skills.join(' · ')}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
