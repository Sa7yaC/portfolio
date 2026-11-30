import React from 'react';

interface SeparatorProps {
  className?: string;
  dashed?: boolean;
}

export const Separator: React.FC<SeparatorProps> = ({ className = '', dashed = false }) => {
  return (
    <div
      role="separator"
      className={`w-full my-12 md:my-16 border-t ${
        dashed ? 'border-dashed border-accent/60' : 'border-accent/40'
      } ${className}`}
    />
  );
};
