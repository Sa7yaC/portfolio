import React, { useState, useEffect } from 'react';
import {
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Sparkles,
  Volume2,
  VolumeX,
  Mail,
  Check,
  ArrowUp,
  Sun,
  Moon,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sound } from '../utils/sound';
import { applyTheme, getInitialTheme, Theme } from '../utils/theme';

export const FloatingDock: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => sound.isEnabled());
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());
  const [copied, setCopied] = useState<boolean>(false);

  const navItems = [
    { id: 'about', label: 'About', icon: User, shortcut: '1' },
    { id: 'tech', label: 'Tech Stack', icon: Cpu, shortcut: '2' },
    { id: 'experience', label: 'Experience', icon: Briefcase, shortcut: '3' },
    { id: 'projects', label: 'Projects', icon: FolderGit2, shortcut: '4' },
    { id: 'education', label: 'Education', icon: GraduationCap, shortcut: '5' },
    { id: 'hobbies', label: 'Hobbies', icon: Sparkles, shortcut: '6' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      const match = navItems.find((item) => item.shortcut === e.key);
      if (match) {
        sound.playClick();
        scrollTo(match.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollTo = (id: string) => {
    sound.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleSound = () => {
    const isNowOn = sound.toggle();
    setSoundEnabled(isNowOn);
  };

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
  };

  const handleCopy = () => {
    sound.playTap(700, 0.05);
    navigator.clipboard.writeText(portfolioData.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 print:hidden"
      aria-label="Quick navigation dock"
    >
      <nav className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full bg-card/95 backdrop-blur-md border border-accent/50 shadow-sm transition-all duration-300">
        {/* Navigation items */}
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative p-2 rounded-full transition-all duration-200 group cursor-pointer before:absolute before:-inset-1.5 before:content-[''] ${
                isActive
                  ? 'text-primary bg-accent-light'
                  : 'text-accent-muted hover:text-primary hover:bg-surface'
              }`}
              title={`${item.label} (Press ${item.shortcut})`}
              aria-label={`Jump to ${item.label}`}
            >
              <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />

              {/* Active red indicator dot */}
              {isActive && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-highlight" />
              )}

              {/* Floating tooltip on hover */}
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-0.5 text-xs font-mono text-canvas opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md">
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Separator inside dock */}
        <div className="h-4 w-px bg-accent/40 mx-0.5" />

        {/* Copy email action */}
        <button
          onClick={handleCopy}
          className="relative p-2 rounded-full text-accent-muted hover:text-highlight-ink hover:bg-surface transition-all duration-200 group cursor-pointer before:absolute before:-inset-1.5 before:content-['']"
          title="Copy Email Address"
          aria-label="Copy Email Address"
        >
          {copied ? (
            <Check className="w-4 h-4 text-highlight-ink" />
          ) : (
            <Mail className="w-4 h-4 transition-transform group-hover:scale-110" />
          )}
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-0.5 text-xs font-mono text-canvas opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md">
            {copied ? 'Copied!' : 'Copy Email'}
          </span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="relative p-2 rounded-full text-accent-muted hover:text-primary hover:bg-surface transition-all duration-200 group cursor-pointer before:absolute before:-inset-1.5 before:content-['']"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 transition-transform group-hover:scale-110" />
          ) : (
            <Moon className="w-4 h-4 transition-transform group-hover:scale-110" />
          )}
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-0.5 text-xs font-mono text-canvas opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md">
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </span>
        </button>

        {/* Sound toggle */}
        <button
          data-sound-toggle="true"
          onClick={toggleSound}
          className={`relative p-2 rounded-full transition-all duration-200 group cursor-pointer before:absolute before:-inset-1.5 before:content-[''] ${
            soundEnabled
              ? 'text-highlight-ink bg-highlight/10'
              : 'text-accent-muted hover:text-primary hover:bg-surface'
          }`}
          title={soundEnabled ? 'Mute Sounds' : 'Enable Tactile Audio'}
          aria-label={soundEnabled ? 'Mute Sounds' : 'Enable Tactile Audio'}
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-0.5 text-xs font-mono text-canvas opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md">
            {soundEnabled ? 'Sound: On' : 'Sound: Off'}
          </span>
        </button>

        {/* Scroll to top */}
        <button
          onClick={() => {
            sound.playClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="p-2 rounded-full text-accent-muted hover:text-primary hover:bg-surface transition-all duration-200 cursor-pointer hidden sm:block before:absolute before:-inset-1.5 before:content-[''] relative"
          title="Scroll to Top"
          aria-label="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </nav>
    </aside>
  );
};
