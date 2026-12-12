import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, SecurityProject } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onSelectProject: (project: SecurityProject) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Identity & Systems',
  'Networking & Cisco',
  'Cloud & Automation',
];

function TechnicalDiagramPreview({ type }: { type: 'topology' | 'pipeline' }) {
  if (type === 'pipeline') {
    return (
      <div className="h-44 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#0C0E13] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>Google Cloud Security Flow</span>
          <span>VPC Firewall</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
          <div className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#141720] px-2.5 py-2 text-zinc-700 dark:text-zinc-200">
            1. Scoped IP
          </div>
          <div className="rounded-lg border border-blue-500/40 bg-blue-600/10 px-2.5 py-2 text-blue-700 dark:text-blue-300">
            2. Rule Allow
          </div>
          <div className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#141720] px-2.5 py-2 text-zinc-700 dark:text-zinc-200">
            3. Log Audit
          </div>
        </div>
        <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
          Compute Engine · VPC Ingress · Cloud Logging
        </div>
      </div>
    );
  }

  return (
    <div className="h-44 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#0C0E13] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
        <span>CLI Automation Pipeline</span>
        <span>PowerShell / Bash</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 h-14 items-end">
        <div className="h-12 rounded-md bg-blue-600/80 text-[10px] font-mono text-white flex items-center justify-center">
          CSV
        </div>
        <div className="h-10 rounded-md bg-blue-600/55 text-[10px] font-mono text-white flex items-center justify-center">
          AD
        </div>
        <div className="h-8 rounded-md bg-zinc-400/50 dark:bg-zinc-700 text-[10px] font-mono text-zinc-900 dark:text-zinc-100 flex items-center justify-center">
          GPO
        </div>
        <div className="h-6 rounded-md bg-zinc-300 dark:bg-zinc-800 text-[10px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center justify-center">
          LOG
        </div>
      </div>
      <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
        Bulk user provisioning · disk &amp; service health checks
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="labs"
      className="py-16 lg:py-20 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#090A0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              01. Practical Labs &amp; Technical Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Hands-on environments built to practice Active Directory, Cisco networking, Linux
              administration, cloud firewalls, and CLI automation.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter labs by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 dark:bg-[#12141A] border border-zinc-200 dark:border-zinc-800 rounded-xl self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isFeatured = selectedCategory === 'All' && index === 0;
            return (
              <article
                key={project.id}
                className={`group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111319] p-5 sm:p-6 flex flex-col justify-between transition-colors duration-150 hover:border-zinc-400 dark:hover:border-zinc-700 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {project.image ? (
                    <div
                      className={`overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 mb-5 bg-zinc-100 dark:bg-zinc-900 ${
                        isFeatured ? 'h-56 sm:h-64' : 'h-44'
                      }`}
                    >
                      <SafeImage
                        src={project.image}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="mb-5">
                      <TechnicalDiagramPreview type={project.diagramType || 'topology'} />
                    </div>
                  )}

                  <div className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 mb-2">
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-4">
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
                    {project.tools.slice(0, 3).join(' · ')}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1 py-1"
                  >
                    <span>View lab details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
