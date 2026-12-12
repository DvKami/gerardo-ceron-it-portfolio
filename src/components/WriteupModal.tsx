import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { StudyNote } from '../data/portfolioData';

interface WriteupModalProps {
  writeup: StudyNote | null;
  onClose: () => void;
}

export function WriteupModal({ writeup, onClose }: WriteupModalProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!writeup) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [writeup, onClose]);

  if (!writeup) return null;

  const handleCopyCommand = async (cmd: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      setCopiedIndex(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="writeup-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111319] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#111319]/95 backdrop-blur-sm">
          <div className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-2">
            <span className="font-medium text-blue-600 dark:text-blue-400">
              {writeup.platform}
            </span>
            <span aria-hidden="true">·</span>
            <span>{writeup.os}</span>
            <span aria-hidden="true">·</span>
            <span>{writeup.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{writeup.readTime}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close playbook"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="writeup-modal-title"
              className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {writeup.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {writeup.objective}
            </p>
          </div>

          <div className="space-y-5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            {writeup.steps.map((step, index) => (
              <div key={step.phase} className="space-y-2.5">
                <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {step.phase}
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {step.summary}
                </p>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#090A0D] px-3.5 py-2.5">
                  <code className="text-xs font-mono text-zinc-800 dark:text-zinc-200 overflow-x-auto">
                    {step.command}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopyCommand(step.command, index)}
                    aria-label="Copy command"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 shrink-0 cursor-pointer"
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
              Operational &amp; Security Best Practice
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {writeup.remediation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
