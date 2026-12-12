import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { STUDY_NOTES, StudyNote, StudyTopic } from '../data/portfolioData';

interface WriteupsSectionProps {
  onSelectWriteup: (note: StudyNote) => void;
}

const TOPICS: Array<'All' | StudyTopic> = [
  'All',
  'Networking',
  'Identity & AD',
  'Linux & Cloud',
];

export function WriteupsSection({ onSelectWriteup }: WriteupsSectionProps) {
  const [topic, setTopic] = useState<'All' | StudyTopic>('All');
  const [query, setQuery] = useState('');

  const filtered = STUDY_NOTES.filter((item) => {
    const matchesTopic = topic === 'All' || item.platform === topic;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.os.toLowerCase().includes(q);
    return matchesTopic && matchesQuery;
  });

  return (
    <section
      id="notes"
      className="py-16 lg:py-20 border-b border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-[#0D0F14]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              02. Technical Playbooks &amp; Study Notes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Structured troubleshooting checklists, command references, and security hardening
              notes documented from lab practice.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search command or topic..."
                aria-label="Search playbooks"
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-[#12141A] border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div
              role="group"
              aria-label="Filter by topic"
              className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 dark:bg-[#12141A] border border-zinc-200 dark:border-zinc-800 rounded-xl"
            >
              {TOPICS.map((item) => {
                const active = topic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111319] p-8 text-center">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No playbooks matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTopic('All');
              }}
              className="mt-3 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-zinc-50/50 dark:bg-[#111319] divide-y divide-zinc-200 dark:divide-zinc-800">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectWriteup(item)}
                className="w-full text-left px-5 py-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/40 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-2">
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {item.platform}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.os}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {item.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 shrink-0 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                  <span>{item.difficulty}</span>
                  <span>{item.readTime}</span>
                  <span className="inline-flex items-center gap-1 font-sans font-semibold text-zinc-900 dark:text-zinc-100">
                    Read
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
