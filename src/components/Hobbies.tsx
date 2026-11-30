import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export const Hobbies: React.FC = () => {
  const [hobbies, setHobbies] = useState<string[]>(portfolioData.hobbies);

  useEffect(() => {
    // Dynamically fetch live Chess.com rapid rating
    const fetchChessRating = async () => {
      try {
        const res = await fetch('https://api.chess.com/pub/player/satya_18/stats');
        if (!res.ok) return;
        const data = await res.json();
        const rapidRating = data?.chess_rapid?.last?.rating;
        if (rapidRating) {
          setHobbies((prev) =>
            prev.map((hobby) =>
              hobby.toLowerCase().includes('chess')
                ? `Chess (Rapid Rating - ${rapidRating})`
                : hobby
            )
          );
        }
      } catch {
        // Fall back gracefully to static portfolioData rating
      }
    };

    fetchChessRating();
  }, []);

  return (
    <section id="hobbies" aria-label="Hobbies" className="py-2 scroll-mt-8">
      <div className="mb-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-primary flex items-center">
          <span className="inline-block w-2 h-2 rounded-full bg-highlight mr-2.5 shrink-0" aria-hidden="true" />
          Hobbies &amp; Interests
        </h2>
        <p className="text-xs font-mono text-accent-muted mt-1">
          Things I enjoy doing outside terminal and code
        </p>
      </div>

      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {hobbies.map((hobby) => {
          const isChess = hobby.toLowerCase().includes('chess');
          return (
            <li key={hobby} className="flex items-center gap-2 text-primary/90">
              <span className="w-1 h-1 rounded-full bg-highlight shrink-0" aria-hidden="true" />
              {isChess ? (
                <a
                  href="https://www.chess.com/member/satya_18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-highlight transition-colors inline-flex items-center gap-1 group"
                  title="View Chess.com profile (@satya_18)"
                >
                  <span>{hobby}</span>
                </a>
              ) : (
                <span>{hobby}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
