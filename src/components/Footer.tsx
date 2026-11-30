import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { XIcon } from './Icons';

export const Footer: React.FC = () => {
  const { profile } = portfolioData;
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const istTime = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setTime(istTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-4 pb-16 text-primary">
      {/* Contact callout */}
      {/* <div className="p-6 rounded-2xl bg-surface border border-accent/40 mb-10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-primary">
            Let&rsquo;s build something thoughtful together
          </h3>
          <p className="text-xs sm:text-sm text-accent-muted mt-0.5">
            Feel free to reach out for opportunities, ideas, or just a chat.
          </p>
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-white hover:bg-highlight-ink transition-all duration-200 shadow-sm cursor-pointer shrink-0"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Get in touch</span>
        </a>
      </div> */}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-accent-muted">
        <div className="flex items-center gap-3">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>•</span>
          {time && (
            <span className="flex items-center gap-1.5" title="Local time in India">
              <span className="w-1.5 h-1.5 rounded-full bg-highlight" />
              <span>{time} IST</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Sa7yaC"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-highlight-ink transition-colors flex items-center gap-1"
            aria-label="GitHub"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/satyaprakash26/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-highlight-ink transition-colors flex items-center gap-1"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a
            href="https://x.com/sa7yaaa"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-highlight-ink transition-colors flex items-center gap-1.5"
            aria-label="X (formerly Twitter)"
          >
            <XIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">X</span>
          </a>

          <button
            onClick={scrollToTop}
            className="p-1.5 rounded-md hover:bg-surface hover:text-highlight-ink transition-colors flex items-center gap-1 cursor-pointer"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="text-xs">Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
