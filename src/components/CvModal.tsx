import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  CAPABILITIES,
  CREDENTIALS,
  EXPERIENCE_ITEMS,
  StudentProfile,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  profile: StudentProfile;
  onClose: () => void;
}

export function CvModal({ open, profile, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs print:static print:p-0 print:bg-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111319] shadow-2xl print:max-h-none print:border-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#111319]/95 backdrop-blur-sm print:hidden">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Resume Summary · Gerardo Ceron
          </span>

          <div className="flex items-center gap-2">
            <a
              href={profile.cvPdfUrl}
              download="Gerardo_Ceron_IT_Support_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-zinc-900 dark:text-zinc-100">
          <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <h3 id="cv-modal-title" className="text-2xl font-bold tracking-tight">
              {profile.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
              {profile.role} · {profile.location}
            </p>
            <p className="mt-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{profile.phone}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.email}</span>
              {profile.githubUrl && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline print:text-zinc-700 print:no-underline"
                  >
                    {profile.githubUrl.replace(/^https?:\/\//, '')}
                  </a>
                </>
              )}
              {profile.portfolioUrl && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={profile.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline print:text-zinc-700 print:no-underline"
                  >
                    {profile.portfolioUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </a>
                </>
              )}
            </p>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {profile.bio}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Professional Experience
            </h4>
            <div className="space-y-4">
              {EXPERIENCE_ITEMS.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <span className="text-sm font-semibold">
                      {exp.role} — {exp.organization}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                      {exp.location} · {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-5">
            <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Credentials &amp; Education
            </h4>
            <div className="space-y-2.5">
              {CREDENTIALS.map((cred) => (
                <div key={cred.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="text-sm font-semibold">{cred.title}</span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 block sm:inline sm:ml-2">
                      — {cred.issuer}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                    {cred.period}
                  </span>
                </div>
              ))}
              <div className="pt-1 text-xs text-zinc-600 dark:text-zinc-400">
                High School Diploma — COD Dolores de Brito, El Salvador (2016)
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-5">
            <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Core Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {CAPABILITIES.map((cap) => (
                <div key={cap.id}>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {cap.area}:{' '}
                  </span>
                  <span className="font-mono text-zinc-600 dark:text-zinc-400">
                    {cap.items.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
