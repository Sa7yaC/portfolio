import React, { useState } from 'react';
import { Github, Linkedin, Mail, Check, Copy, ArrowUpRight, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sound } from '../utils/sound';
import { XIcon } from './Icons';

const HOVER_MESSAGES = [
  "yup, it's me",
  'nice to meet you',
  'am i a good fit?',
  "let's build something",
  'thanks for stopping by',
];

export const Profile: React.FC = () => {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(-1);
  const [showBubble, setShowBubble] = useState(false);

  const handlePhotoEnter = () => {
    setHoverIndex((prev) => (prev + 1) % HOVER_MESSAGES.length);
    setShowBubble(true);
  };

  const handlePhotoLeave = () => {
    setShowBubble(false);
  };

  const handlePhotoClick = () => {
    sound.playTap(640, 0.04);
    setHoverIndex((prev) => (prev + 1) % HOVER_MESSAGES.length);
    setShowBubble(true);
  };

  const handleCopyEmail = () => {
    sound.playTap(700, 0.05);
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const renderSocialIcon = (icon: string) => {
    switch (icon.toLowerCase()) {
      case 'github':
        return <Github className="w-4 h-4" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      case 'twitter':
      case 'x':
        return <XIcon className="w-4 h-4" />;
      case 'mail':
        return <Mail className="w-4 h-4" />;
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  return (
    <section id="about" className="pt-8 md:pt-14 pb-2 scroll-mt-8" aria-label="Profile and About">
      <div className="flex flex-col sm:flex-row items-start gap-6 md:gap-8">
        {/* Left: Profile Photo */}
        <div
          className="relative group shrink-0 self-center sm:self-start cursor-pointer rounded-2xl"
          role="button"
          tabIndex={0}
          aria-label={`${profile.name}'s profile photo — hover or activate for a message`}
          onMouseEnter={handlePhotoEnter}
          onMouseLeave={handlePhotoLeave}
          onFocus={handlePhotoEnter}
          onBlur={handlePhotoLeave}
          onClick={handlePhotoClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handlePhotoClick();
            }
          }}
        >
          {/* Hover Speech Bubble */}
          <div
            role="status"
            aria-live="polite"
            className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 z-20 pointer-events-none transition-all duration-200 ease-out ${
              showBubble
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-1.5 scale-95'
            }`}
          >
            <div className="relative bg-[#f3f3f3] dark:bg-[#22252a] text-[#525252] dark:text-[#e5e7eb] text-[13px] font-normal tracking-tight px-3.5 py-1.5 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.35)] whitespace-nowrap">
              {HOVER_MESSAGES[hoverIndex >= 0 ? hoverIndex : 0]}
              <span
                className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] w-0 h-0 border-x-[6px] border-x-transparent border-t-[6px] border-t-[#f3f3f3] dark:border-t-[#22252a]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-accent/40 shadow-sm transition-all duration-300 group-hover:border-highlight-ink group-hover:shadow-md bg-surface-muted">
            <img
              src={profile.avatar}
              alt={`${profile.name}'s profile avatar`}
              className="w-full h-full object-cover object-[center_15%] transition-transform duration-500 group-hover:scale-105"
              loading="eager"
            />
          </div>
        </div>

        {/* Right: Description about myself */}
        <div className="flex-1 space-y-3">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-primary">
              Hi, I'm Satya
            </h1>
            <p className="text-lg sm:text-xl font-medium text-accent-strong mt-1">
              {profile.headline}
            </p>
          </div>

          {/* Bio paragraph */}
          <p className="text-primary/90 text-base leading-relaxed font-normal max-w-[62ch]">
            {profile.bio}
          </p>

          {/* Availability notice with light green dot */}
          {profile.status.available && (
            <div className="flex items-center gap-2 pt-1 text-xs sm:text-sm text-accent-muted font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{profile.status.text}</span>
            </div>
          )}

          {/* Action buttons & socials */}
          <div className="space-y-2.5 pt-2">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-accent-light hover:bg-surface-muted border border-accent/40 text-primary transition-all duration-200 hover:border-highlight-ink group cursor-pointer"
                title="Click to copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-highlight-ink" />
                    <span className="text-highlight-ink font-mono font-medium">Copied to clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-accent-muted group-hover:text-highlight-ink transition-colors" />
                    <span className="font-mono">{profile.email}</span>
                  </>
                )}
              </button>

              {/* Location badge beside the email */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-accent-light text-accent-strong border border-accent/40">
                <MapPin className="w-3.5 h-3.5 text-accent-muted" />
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-1.5">
              {profile.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-medium text-primary hover:text-highlight-ink bg-accent-light hover:bg-surface-muted border border-accent/40 hover:border-highlight-ink transition-all duration-200 inline-flex items-center gap-1.5"
                >
                  {renderSocialIcon(social.icon)}
                  <span className="hidden sm:inline font-mono">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
