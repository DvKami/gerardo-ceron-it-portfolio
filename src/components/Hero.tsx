import { ArrowRight, Download, FileText, Github, Mail } from 'lucide-react';
import { HERO_METRICS, StudentProfile } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  profile: StudentProfile;
  onOpenCv: () => void;
}

export function Hero({ profile, onOpenCv }: HeroProps) {
  return (
    <section
      id="home"
      className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#090A0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Split Hero: Left Typographic Hierarchy / Right Matching-Height Editorial Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400 tracking-tight">
                <span>{profile.role}</span>
                <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span>{profile.location}</span>
                <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-blue-600 dark:text-blue-400">{profile.availability}</span>
              </p>

              <h1
                className="font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                {profile.headline}
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                {profile.bio}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#labs"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span>Explore labs</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 bg-white dark:bg-[#12141A] border border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <FileText className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                  <span>View Resume</span>
                </button>

                <a
                  href={profile.cvPdfUrl}
                  download="Gerardo_Ceron_IT_Support_CV.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                  <span>PDF</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-4 h-4" />
                    <span>{profile.githubUrl.replace(/^https?:\/\//, '')}</span>
                  </a>
                )}
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-[#12141A]">
              <SafeImage
                src={profile.heroImage}
                alt={`Cybersecurity and networking workstation of ${profile.name}`}
                fallbackTitle={profile.university}
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                <p className="text-xs font-medium text-zinc-300">{profile.university}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Quantitative Strip Directly Below the Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-[#111319] divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6">
              <div className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
