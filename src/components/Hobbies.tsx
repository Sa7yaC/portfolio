import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

interface MonkeytypePersonalBests {
  time?: Record<string, Array<{ wpm: number; acc?: number; raw?: number }>>;
  words?: Record<string, Array<{ wpm: number; acc?: number; raw?: number }>>;
}

export const Hobbies: React.FC = () => {
  const [hobbies, setHobbies] = useState<string[]>(portfolioData.hobbies);

  useEffect(() => {
    // 1. Dynamically fetch live Chess.com rapid rating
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
                ? `Chess (Rating - ${rapidRating})`
                : hobby
            )
          );
        }
      } catch {
        // Fall back gracefully to static portfolioData rating
      }
    };

    // 2. Dynamically fetch live Monkeytype personal best
    const fetchMonkeytypePB = async () => {
      try {
        const res = await fetch('https://api.monkeytype.com/users/sa7yaaa/profile');
        if (!res.ok) return;
        const result = await res.json();
        const pbs = result?.data?.personalBests as MonkeytypePersonalBests | undefined;
        if (pbs?.time) {
          let maxWpm = 0;
          Object.values(pbs.time).forEach((list) => {
            if (Array.isArray(list)) {
              list.forEach((entry) => {
                if (entry?.wpm && entry.wpm > maxWpm) {
                  maxWpm = entry.wpm;
                }
              });
            }
          });

          if (maxWpm > 0) {
            const roundedWpm = Math.round(maxWpm);
            setHobbies((prev) =>
              prev.map((hobby) =>
                hobby.toLowerCase().includes('typing')
                  ? `Touch Typing (PR - ${roundedWpm} WPM)`
                  : hobby
              )
            );
          }
        }
      } catch {
        // Fall back gracefully to static portfolioData
      }
    };

    fetchChessRating();
    fetchMonkeytypePB();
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
          const isTyping = hobby.toLowerCase().includes('typing');

          if (isChess) {
            return (
              <li key={hobby} className="flex items-center gap-2 text-primary/90">
                <span className="w-1 h-1 rounded-full bg-highlight shrink-0" aria-hidden="true" />
                <a
                  href="https://www.chess.com/member/satya_18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-highlight transition-colors inline-flex items-center gap-1 group"
                  title="View Chess.com profile (@satya_18)"
                >
                  <span>{hobby}</span>
                </a>
              </li>
            );
          }

          if (isTyping) {
            return (
              <li key={hobby} className="flex items-center gap-2 text-primary/90">
                <span className="w-1 h-1 rounded-full bg-highlight shrink-0" aria-hidden="true" />
                <a
                  href="https://monkeytype.com/profile/sa7yaaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-highlight transition-colors inline-flex items-center gap-1 group"
                  title="View Monkeytype profile (@sa7yaaa)"
                >
                  <span>{hobby}</span>
                </a>
              </li>
            );
          }

          return (
            <li key={hobby} className="flex items-center gap-2 text-primary/90">
              <span className="w-1 h-1 rounded-full bg-highlight shrink-0" aria-hidden="true" />
              <span>{hobby}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
