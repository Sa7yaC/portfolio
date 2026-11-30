import React from 'react';
import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { InstitutionBadge } from './Icons';

export const Education: React.FC = () => {
  const { education } = portfolioData;

  return (
    <section id="education" aria-label="Education" className="py-2 scroll-mt-8">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-primary flex items-center">
          <span className="inline-block w-2 h-2 rounded-full bg-highlight mr-2.5 shrink-0" aria-hidden="true" />
          Education
        </h2>
        <p className="text-xs font-mono text-accent-muted mt-1">
          Academic background, degrees &amp; qualifications
        </p>
      </div>

      <ol className="space-y-1">
        {education.map((edu) => (
          <li key={edu.id} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5 border-t border-accent/40 first:border-t-0 first:pt-0">
            <div className="pt-0.5">
              <InstitutionBadge name={edu.institution} logo={edu.badge} className="w-10 h-10" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-base font-semibold text-primary">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-medium text-primary/85 mt-0.5">
                    {edu.course}
                  </p>
                </div>

                <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end gap-2">
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-mono bg-accent-light text-accent-strong">
                    {edu.startDate} – {edu.endDate}
                  </span>
                  <div className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-highlight-ink">
                    <Award className="w-3.5 h-3.5" />
                    <span>
                      {edu.scoreLabel}: {edu.score}
                    </span>
                  </div>
                </div>
              </div>

              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="space-y-1 text-xs sm:text-sm text-primary/80 pl-4 list-disc marker:text-highlight-ink">
                  {edu.highlights.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
