import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sound } from '../utils/sound';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

// Shades of red matching the portfolio's highlight palette (#ff0000 / #b42318)
const RED_HEAT_LEVELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'var(--heatmap-0)',
  1: 'var(--heatmap-1)',
  2: 'var(--heatmap-2)',
  3: 'var(--heatmap-3)',
  4: 'var(--heatmap-4)',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseUtcDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function formatReadableDate(isoDate: string): string {
  const date = parseUtcDate(isoDate);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function extractGithubUsername(): string {
  const githubSocial = portfolioData.profile.socials.find(
    (s) => s.icon.toLowerCase() === 'github' || s.name.toLowerCase() === 'github'
  );
  if (!githubSocial?.url) return 'Sa7yaC';
  try {
    const parsed = new URL(githubSocial.url);
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    return segment || 'Sa7yaC';
  } catch {
    return 'Sa7yaC';
  }
}

export const GitHubHeatmap: React.FC = () => {
  const username = useMemo(() => extractGithubUsername(), []);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;

    const fetchContributions = async () => {
      try {
        setLoading(true);
        setError(false);
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`
        );
        if (!res.ok) throw new Error('Failed to fetch GitHub contributions');
        const data: ContributionsResponse = await res.json();
        if (!active) return;

        const days = Array.isArray(data.contributions) ? data.contributions : [];
        const total =
          typeof data.total?.lastYear === 'number'
            ? data.total.lastYear
            : days.reduce((sum, d) => sum + (d.count || 0), 0);

        setContributions(days);
        setTotalCount(total);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchContributions();
    return () => {
      active = false;
    };
  }, [username]);

  // Group contributions into Sunday–Saturday columns and compute month label positions
  const { weeks, monthLabels } = useMemo(() => {
    if (contributions.length === 0) {
      return { weeks: [] as Array<Array<ContributionDay | null>>, monthLabels: [] as Array<{ label: string; colIndex: number }> };
    }

    const firstWeekday = parseUtcDate(contributions[0].date).getUTCDay();
    const padded: Array<ContributionDay | null> = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...contributions,
    ];

    const groupedWeeks: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      groupedWeeks.push(slice);
    }

    const labels: Array<{ label: string; colIndex: number }> = [];
    let lastMonth = -1;

    groupedWeeks.forEach((week, colIndex) => {
      const firstValidDay = week.find((d): d is ContributionDay => d !== null);
      if (!firstValidDay) return;
      const month = parseUtcDate(firstValidDay.date).getUTCMonth();
      if (month !== lastMonth) {
        // Avoid overlapping adjacent month labels on the first two columns
        if (labels.length === 0 || colIndex - labels[labels.length - 1].colIndex >= 3) {
          labels.push({ label: MONTH_NAMES[month], colIndex });
        }
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [contributions]);

  return (
    <section id="github" aria-label="GitHub Contributions" className="py-2 scroll-mt-8">
      <div className="flex items-end justify-between gap-3 mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-primary flex items-center">
            <span className="inline-block w-2 h-2 rounded-full bg-highlight mr-2.5 shrink-0" aria-hidden="true" />
            GitHub Activity
          </h2>
          <p className="text-xs font-mono text-accent-muted mt-1">
            {totalCount !== null
              ? `${totalCount.toLocaleString()} contributions in the last year`
              : 'Contribution activity over the last year'}
          </p>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.playTap()}
          className="text-xs font-mono text-accent-muted hover:text-highlight-ink transition-colors inline-flex items-center gap-1 group shrink-0"
        >
          <span>@{username}</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <div className="rounded-2xl border border-accent/40 bg-card p-4 sm:p-5 hover:border-accent transition-colors duration-300">
        {loading ? (
          <div className="space-y-3" aria-busy="true" aria-label="Loading GitHub contribution heatmap">
            <div className="h-3 w-32 rounded skeleton-loading" />
            <div className="h-[88px] w-full rounded-lg skeleton-loading" />
            <div className="flex items-center justify-between pt-1">
              <div className="h-3 w-40 rounded skeleton-loading" />
              <div className="h-3 w-24 rounded skeleton-loading" />
            </div>
          </div>
        ) : error || weeks.length === 0 ? (
          <div className="py-6 text-center space-y-2">
            <p className="text-xs font-mono text-accent-muted">
              Unable to load live contribution graph right now.
            </p>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:text-highlight-ink transition-colors"
            >
              <span>View @{username} on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <div>
            {/* Scrollable wrapper for very small screens; fits full width cleanly on desktop */}
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[500px]">
                {/* Month labels */}
                <div
                  className="grid gap-[2.5px] mb-1.5 text-[10px] font-mono text-accent-muted leading-none h-3"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                  aria-hidden="true"
                >
                  {weeks.map((_, colIndex) => {
                    const match = monthLabels.find((m) => m.colIndex === colIndex);
                    return (
                      <span key={colIndex} className="overflow-visible whitespace-nowrap">
                        {match ? match.label : ''}
                      </span>
                    );
                  })}
                </div>

                {/* 53-week x 7-day heatmap grid */}
                <div
                  className="grid gap-[2.5px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                  role="grid"
                  aria-label="GitHub contribution calendar"
                >
                  {weeks.map((week, colIndex) => (
                    <div key={colIndex} className="grid grid-rows-7 gap-[2.5px]">
                      {week.map((day, rowIndex) => {
                        if (!day) {
                          return (
                            <span
                              key={`empty-${colIndex}-${rowIndex}`}
                              className="w-full aspect-square rounded-[2px]"
                              aria-hidden="true"
                            />
                          );
                        }

                        const bg = RED_HEAT_LEVELS[day.level] ?? RED_HEAT_LEVELS[0];
                        const label = `${day.count} ${
                          day.count === 1 ? 'contribution' : 'contributions'
                        } on ${formatReadableDate(day.date)}`;

                        return (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            onFocus={() => setHoveredDay(day)}
                            onBlur={() => setHoveredDay(null)}
                            title={label}
                            aria-label={label}
                            style={{ backgroundColor: bg }}
                            className="w-full aspect-square rounded-[2px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-primary/40 focus-visible:scale-125 cursor-default"
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer bar: interactive hover readout + red shade legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5 pt-3 border-t border-accent/25 text-[11px] font-mono text-accent-muted">
              <span className="truncate">
                {hoveredDay ? (
                  <>
                    <span className="text-primary font-medium">
                      {hoveredDay.count} {hoveredDay.count === 1 ? 'contribution' : 'contributions'}
                    </span>{' '}
                    on {formatReadableDate(hoveredDay.date)}
                  </>
                ) : (
                  'Hover any square to inspect activity'
                )}
              </span>

              <div className="flex items-center gap-1.5 shrink-0" aria-label="Contribution intensity legend">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((level) => (
                  <span
                    key={level}
                    className="w-2.5 h-2.5 rounded-[2px] inline-block"
                    style={{ backgroundColor: RED_HEAT_LEVELS[level] }}
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
