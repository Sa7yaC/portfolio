import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

export const XIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const TechIcons: Record<string, React.FC<IconProps>> = {
  React: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none" stroke="currentColor" {...props}>
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  Nextjs: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 180 180" className={className} fill="none" {...props}>
      <mask id="next-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: 'alpha' }}>
        <circle cx="90" cy="90" r="90" fill="currentColor" />
      </mask>
      <g mask="url(#next-mask)">
        <circle cx="90" cy="90" r="90" fill="currentColor" />
        <path d="M149.508 157.438L69.147 54H54V125.979H66.9791V69.3837L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z" fill="white" />
        <path d="M115.021 54H128V126H115.021V54Z" fill="white" />
      </g>
    </svg>
  ),
  TypeScript: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="currentColor" {...props}>
      <path d="M1.5 0h125c.8 0 1.5.7 1.5 1.5v125c0 .8-.7 1.5-1.5 1.5h-125c-.8 0-1.5-.7-1.5-1.5v-125c0-.8.7-1.5 1.5-1.5z" fill="#3178c6" />
      <path d="M72.2 92.5c1.8 3.3 4.2 6.1 7.2 8.3 3 2.2 6.6 3.3 10.8 3.3 3.4 0 6.3-.7 8.6-2.2 2.3-1.4 3.5-3.6 3.5-6.4 0-2.1-.7-3.9-2.1-5.3-1.4-1.4-3.5-2.6-6.3-3.6l-8.9-3.2c-5.8-2.1-10.1-4.8-12.8-8.1-2.7-3.3-4.1-7.5-4.1-12.4 0-3.6.9-6.9 2.8-9.8 1.9-2.9 4.6-5.2 8.2-6.9 3.6-1.7 7.9-2.6 12.8-2.6 5.4 0 10.1 1.2 14.1 3.5 4 2.3 6.9 5.7 8.8 10.1l-11.4 6.6c-1.3-2.6-3-4.6-5.2-6-2.2-1.4-4.8-2.1-7.8-2.1-3 0-5.4.7-7.2 2-1.8 1.3-2.7 3.1-2.7 5.3 0 1.9.7 3.4 2.1 4.7 1.4 1.2 3.6 2.3 6.6 3.4l8.3 3c6.2 2.2 10.8 5 13.7 8.3 2.9 3.3 4.4 7.6 4.4 12.8 0 3.9-1 7.4-3.1 10.5-2.1 3.1-5.1 5.5-9.1 7.3-4 1.8-8.8 2.7-14.4 2.7-6.8 0-12.6-1.5-17.4-4.5-4.8-3-8.2-7.3-10.2-12.8l11.7-6.8zm-58.8-48.4h42.6v11.9h-14.8v64.6h-13v-64.6h-14.8v-11.9z" fill="#ffffff" />
    </svg>
  ),
  JavaScript: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="currentColor" {...props}>
      <path d="M1.5 0h125c.8 0 1.5.7 1.5 1.5v125c0 .8-.7 1.5-1.5 1.5h-125c-.8 0-1.5-.7-1.5-1.5v-125c0-.8.7-1.5 1.5-1.5z" fill="#f7df1e" />
      <path d="M66.4 100.8c2.4 4 5.7 7.1 9.9 9.3 4.2 2.2 9.1 3.3 14.7 3.3 4.9 0 9.1-.9 12.5-2.8 3.4-1.9 5.8-4.5 7.3-7.8 1.5-3.3 2.2-7.1 2.2-11.4 0-4.6-.9-8.4-2.8-11.5-1.9-3.1-4.7-5.7-8.5-7.9l-6.9-3.9c-2.9-1.6-4.9-3.2-6-4.7-1.1-1.5-1.7-3.2-1.7-5.1 0-2.4.9-4.3 2.6-5.8 1.7-1.5 4.1-2.2 7.2-2.2 2.8 0 5.2.7 7.1 2.1 1.9 1.4 3.3 3.4 4.1 6l10.8-6.4c-1.8-3.9-4.7-7-8.7-9.3-4-2.3-9-3.4-14.8-3.4-5.3 0-9.8 1-13.6 3.1-3.7 2-6.6 4.9-8.5 8.5-1.9 3.6-2.9 7.7-2.9 12.3 0 4.6 1 8.5 3 11.6 2 3.1 5 5.8 8.9 8.1l6.7 3.9c3.4 2 5.8 3.8 7.1 5.4 1.3 1.6 1.9 3.5 1.9 5.7 0 2.8-1 5.1-3 6.8-2 1.7-4.9 2.5-8.6 2.5-4.1 0-7.3-1.2-9.6-3.7-2.3-2.5-3.9-6-4.8-10.4l-11.1 6.3zm-39.7-1.1c2 3.4 4.7 6.1 8 8 3.3 1.9 7.3 2.9 12 2.9 4.1 0 7.7-.8 10.7-2.5 3-1.7 5.3-4.1 6.9-7.2 1.6-3.1 2.4-6.8 2.4-11.1v-45.7h-13.7v45.2c0 3.7-.8 6.4-2.4 8-1.6 1.6-4 2.4-7.2 2.4-2.6 0-4.6-.6-6.1-1.8-1.5-1.2-2.7-3.1-3.6-5.7l-7 7.7z" fill="#000000" />
    </svg>
  ),
  Python: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} {...props}>
      <path d="M63.3 3.2c-15.6 0-24.8 6.8-24.8 19.9v14.6h49.7V43H38.5c-13.6 0-25.5 8.1-25.5 24.6 0 16.2 10.6 25 24.4 25h7.3V80c0-10.2 8.7-18.7 18.7-18.7h29.5c8.3 0 15-6.9 15-15.3V23.1c0-12.8-9.4-19.9-24.6-19.9zm-12.7 8.3a4.2 4.2 0 1 1 0 8.3 4.2 4.2 0 0 1 0-8.3z" fill="#3776AB" />
      <path d="M64.7 124.8c15.6 0 24.8-6.8 24.8-19.9V90.3H39.8V85h49.7c13.6 0 25.5-8.1 25.5-24.6 0-16.2-10.6-25-24.4-25h-7.3V48c0 10.2-8.7 18.7-18.7 18.7H49.6c-8.3 0-15 6.9-15 15.3v22.9c0 12.8 9.4 19.9 24.6 19.9zm12.7-8.3a4.2 4.2 0 1 1 0-8.3 4.2 4.2 0 0 1 0 8.3z" fill="#FFD43B" />
    </svg>
  ),
  Nodejs: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="none" {...props}>
      <path d="M64 10.5L18 37v54l46 26.5 46-26.5V37L64 10.5z" fill="#339933" />
      <path d="M64 61.3l-24.7-14.3v28.5L64 89.8l24.7-14.3V47L64 61.3z" fill="#ffffff" />
    </svg>
  ),
  TailwindCSS: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 54 33" className={className} fill="#38bdf8" {...props}>
      <path d="M13.5 0C6.075 0 0 6.075 0 13.5c0 4.12 1.867 7.808 4.815 10.264C3.864 21.037 4.962 18.75 7.6 18c2.898-.823 4.968-2.927 7.15-5.143C18.3 9.255 22.378 5.1 30.5 5.1c7.425 0 13.5 6.075 13.5 13.5 0 4.12-1.867 7.808-4.815 10.264.951-2.727-.147-5.014-2.785-5.764-2.898-.823-4.968-2.927-7.15-5.143C25.7 14.355 21.622 10.2 13.5 10.2zM27 9c-7.425 0-13.5 6.075-13.5 13.5 0 4.12 1.867 7.808 4.815 10.264C17.364 30.037 18.462 27.75 21.1 27c2.898-.823 4.968-2.927 7.15-5.143C31.8 18.255 35.878 14.1 44 14.1c7.425 0 13.5 6.075 13.5 13.5 0 4.12-1.867 7.808-4.815 10.264.951-2.727-.147-5.014-2.785-5.764-2.898-.823-4.968-2.927-7.15-5.143C39.2 23.355 35.122 19.2 27 19.2z" />
    </svg>
  ),
  PostgreSQL: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="none" {...props}>
      <path d="M63.7 20c-25 0-36.2 16.4-38.6 26.5-5.3 2.1-10.7 7.5-12.8 14.9-2.9 10.3.5 22.8 9.5 29.4 1.5 10.4 7.6 18.8 16.2 23.2 4.5 2.3 9.4 3.4 14.5 3.4 1.3 0 2.5-.1 3.8-.2 3.5 4.3 8.8 6.8 14.4 6.8 5.7 0 11-2.6 14.5-7 1.3.1 2.6.2 4 .2 5.1 0 10-1.1 14.5-3.4 8.6-4.4 14.7-12.8 16.2-23.2 9-6.6 12.4-19.1 9.5-29.4-2.1-7.4-7.5-12.8-12.8-14.9C99.9 36.4 88.7 20 63.7 20z" fill="#336791" />
      <path d="M64 30c-15.5 0-25 9.7-27.5 22.1 4.7 1.8 10.1 2.9 15.8 2.9 5.8 0 11.2-1.1 16-2.9 4.7 1.8 10.1 2.9 15.8 2.9 5.7 0 11.1-1.1 15.8-2.9-2.4-12.4-12-22.1-27.5-22.1h-8.4z" fill="#ffffff" opacity="0.9" />
    </svg>
  ),
  Docker: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="#2496ED" {...props}>
      <path d="M123.5 56.4c-1.9-1.3-6.1-2.2-11.8-1.5-1.1-3.6-3.4-6.8-6.6-9.1-3.3-2.4-7.5-3.5-11.7-3.1-.9.1-1.7.3-2.6.5-1.8-8.8-8.1-12.3-8.6-12.5l-3.3-1.6-2 3.1c-4.4 6.7-5.5 13.9-4.3 20.3-4.2.7-8.1 2.3-11.6 4.6H7.9C3.6 57.1 0 60.7 0 65.1c0 23.5 15.2 45.4 46.8 45.4 34.6 0 54.3-17.5 63.2-38.3 4.2-.3 13.7-.8 17.5-11.2.3-.8.4-1.6.5-2.4v-2.2zm-46.7-2.3h10.9v10.9H76.8V54.1zm-15 0h10.9v10.9H61.8V54.1zm-15 0h10.9v10.9H46.8V54.1zm-15 0h10.9v10.9H31.8V54.1zm30-15h10.9v10.9H61.8V39.1zm-15 0h10.9v10.9H46.8V39.1zm-15 0h10.9v10.9H31.8V39.1zm30-15h10.9V35H61.8V24.1zm-15 0h10.9V35H46.8V24.1z" />
    </svg>
  ),
  Git: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="#F05032" {...props}>
      <path d="M125.4 56.4L71.6 2.6c-3.5-3.5-9.1-3.5-12.6 0L46.8 14.8l16 16c3.7-1.3 8.1-.4 10.9 2.5 2.9 2.9 3.7 7.2 2.5 10.9l15.4 15.4c3.7-1.2 8.1-.4 10.9 2.5 3.9 3.9 3.9 10.2 0 14.1s-10.2 3.9-14.1 0c-3-3-3.8-7.5-2.3-11.3L67.1 48.7v34.4c1.4 1 2.6 2.4 3.4 4 3 5.3 1.2 12.1-4.1 15.1s-12.1 1.2-15.1-4.1c-3-5.3-1.2-12.1 4.1-15.1 2.3-1.3 4.9-1.7 7.4-1.3V47.5c-2.5.4-5.1 0-7.4-1.3-3.8-2.1-6-6-6-10.2 0-1.5.3-2.9.9-4.3L15.3 47.7 2.6 60.4c-3.5 3.5-3.5 9.1 0 12.6l53.8 53.8c3.5 3.5 9.1 3.5 12.6 0l56.4-56.4c3.5-3.5 3.5-9.1 0-14z" />
    </svg>
  ),
  Figma: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} {...props}>
      <path d="M43 128c11.6 0 21-9.4 21-21V86H43c-11.6 0-21 9.4-21 21s9.4 21 21 21z" fill="#0acf83" />
      <path d="M22 65c0-11.6 9.4-21 21-21h21v42H43c-11.6 0-21-9.4-21-21z" fill="#a259ff" />
      <path d="M22 21c0-11.6 9.4-21 21-21h21v42H43C31.4 42 22 32.6 22 21z" fill="#f24e1e" />
      <path d="M64 0h21c11.6 0 21 9.4 21 21s-9.4 21-21 21H64V0z" fill="#ff7262" />
      <path d="M106 65c0 11.6-9.4 21-21 21s-21-9.4-21-21 9.4-21 21-21 21 9.4 21 21z" fill="#1abcfe" />
    </svg>
  ),
  MongoDB: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="none" {...props}>
      <path d="M64 2c-4 13-33 39-33 67 0 24 16 43 32 57l1 1 1-1c16-14 32-33 32-57 0-28-29-54-33-67z" fill="#13AA52" />
      <path d="M64 126.5V2C60 15 31 41 31 69c0 24 16 43 32 57.5h1z" fill="#119245" />
      <path d="M64 116c-.5 0-1-.3-1.2-.7-2-3.8-6.8-13.8-6.8-22.3 0-8.6 6.8-15.6 15.2-15.6.5 0 1 .3 1.2.7 2 3.8 6.8 13.8 6.8 22.3 0 8.6-6.8 15.6-15.2 15.6z" fill="#FAFAFA" />
    </svg>
  ),
  Redis: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="#DC382D" {...props}>
      <path d="M125.7 62.4L98.5 49.6l10.9-5.1L78.6 30 64 36.9 49.4 30 18.6 44.5l10.9 5.1L2.3 62.4l15 7.1L2.3 76.6l27.2 12.8-10.9 5.1L49.4 109 64 102.1l14.6 6.9 30.8-14.5-10.9-5.1 27.2-12.8-15-7.1 15-7.1zM64 88.5L34.2 74.4l10.9-5.1 18.9 8.9 18.9-8.9 10.9 5.1L64 88.5zm0-23.7L34.2 50.7l10.9-5.1 18.9 8.9 18.9-8.9 10.9 5.1L64 64.8z" />
    </svg>
  ),
  GraphQL: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="#E10098" {...props}>
      <path d="M15.4 96.6L7 82l49.2-85.2 16.8 9.7L23.8 91.8l-8.4 4.8zm97.2 0l-8.4-4.8L55 6.5l16.8-9.7 49.2 85.2-8.4 14.6zM64 126.8l-16.8-9.7 49.2-85.2 16.8 9.7L64 126.8zm-49.2-85.2L31.6 31.9 80.8 117.1l-16.8 9.7-49.2-85.2zm88.7 54.4H24.5V76.8h78.9v19.2z" />
    </svg>
  ),
  AWS: ({ className = 'w-6 h-6', ...props }) => (
    <svg viewBox="0 0 128 128" className={className} fill="none" {...props}>
      <path d="M43.7 50.9c0-3.3.9-6 2.8-8.1 1.9-2.1 4.5-3.2 7.8-3.2 3.1 0 5.6 1 7.4 3 1.8 2 2.8 4.7 2.8 8v16.7h-6.2v-16c0-2-.5-3.5-1.5-4.6-1-1.1-2.4-1.6-4.2-1.6-1.8 0-3.2.5-4.2 1.6-1 1.1-1.5 2.6-1.5 4.6v16h-6.2V50.9zm27.4 0c0-3.3.9-6 2.8-8.1 1.9-2.1 4.5-3.2 7.8-3.2 3.1 0 5.6 1 7.4 3 1.8 2 2.8 4.7 2.8 8v16.7h-6.2v-16c0-2-.5-3.5-1.5-4.6-1-1.1-2.4-1.6-4.2-1.6-1.8 0-3.2.5-4.2 1.6-1 1.1-1.5 2.6-1.5 4.6v16h-6.2V50.9z" fill="#232F3E" />
      <path d="M19.4 92.4c29.7 17.5 66.8 15.6 94.6-3.8 2.2-1.5 4.6 1.1 2.8 3.1-27.1 29.5-73.6 27.6-100.3 3.8-1.7-1.5-.2-3.9 2.9-3.1z" fill="#FF9900" />
      <path d="M117.7 85.5c2.9 6.2 7.3 12.8 10.3 15.6.8.8.2 1.7-.8 1.4-4.8-1.5-14.8-6.1-18.7-12.7-1-1.7.3-3.1 2-2.9 2.4.3 5.4.1 7.2-1.4z" fill="#FF9900" />
    </svg>
  ),
};

export const InstitutionBadge: React.FC<{ name: string; logo?: string; className?: string }> = ({ name, logo, className = 'w-10 h-10' }) => {
  if (logo && (logo.startsWith('/') || logo.startsWith('http') || logo.includes('.'))) {
    return (
      <div className={`relative flex items-center justify-center rounded-xl bg-white border border-accent/40 shadow-sm overflow-hidden p-1 ${className}`}>
        <img src={logo} alt={`${name} logo`} className="w-full h-full object-contain" />
      </div>
    );
  }
  return (
    <div className={`relative flex items-center justify-center rounded-xl bg-primary text-canvas font-mono font-bold text-xs shadow-sm ring-1 ring-accent/30 ${className}`}>
      <span className="tracking-tighter uppercase">{name.slice(0, 2)}</span>
      <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-highlight"></span>
    </div>
  );
};

export const CompanyLogoBadge: React.FC<{ name: string; logo?: string; className?: string }> = ({ name, logo, className = 'w-10 h-10' }) => {
  if (logo && (logo.startsWith('/') || logo.startsWith('http') || logo.includes('.'))) {
    return (
      <div className={`relative flex items-center justify-center rounded-xl bg-white border border-accent/40 shadow-sm overflow-hidden p-1 group-hover:border-highlight-ink transition-colors ${className}`}>
        <img src={logo} alt={`${name} logo`} className="w-full h-full object-contain" />
      </div>
    );
  }
  return (
    <div className={`relative flex items-center justify-center rounded-xl bg-accent-light border border-accent/40 text-primary font-mono font-bold text-sm shadow-sm group-hover:border-highlight-ink transition-colors ${className}`}>
      <span className="text-primary font-bold tracking-tight">{name.slice(0, 2).toUpperCase()}</span>
    </div>
  );
};
