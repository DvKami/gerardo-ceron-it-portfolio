import { FormEvent, useState } from 'react';
import { Check, Copy, Download, Github, Globe, Mail, Moon, Phone, Sun } from 'lucide-react';
import { StudentProfile } from '../data/portfolioData';

interface ContactSectionProps {
  profile: StudentProfile;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function ContactSection({
  profile,
  isDark,
  onToggleTheme,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry — ${name || 'Contact'}`
  )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please complete all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setSending(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `Portfolio Inquiry — ${name.trim()}`,
            _captcha: 'false',
            _template: 'table',
          }),
        }
      );

      const data = await response.json().catch(() => ({}));
      const failedFlag = data?.success === false || data?.success === 'false';

      if (!response.ok || failedFlag) {
        const serverDetail =
          typeof data?.message === 'string' && data.message.trim()
            ? data.message
            : 'Could not deliver the message automatically. Please use the email link below.';
        setErrorMsg(serverDetail);
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        'Network error while sending. You can send directly using the email button below.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-white dark:bg-[#0D0F14] pt-16 pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-zinc-200 dark:border-zinc-800">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              06. Contact &amp; Availability
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Actively building my career in IT Support, Networking (Cisco CCNA), and Cybersecurity.
              Open to remote or local Help Desk L1/L2, Junior NOC, and entry-level security roles.
            </p>

            <div className="pt-2 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111319] px-4 py-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-zinc-900 dark:text-zinc-100 font-mono text-xs sm:text-sm truncate hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <Mail className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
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

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{profile.phone}</span>
                </span>
                <span aria-hidden="true">·</span>
                {profile.githubUrl && (
                  <>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{profile.githubUrl.replace(/^https?:\/\//, '')}</span>
                    </a>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                {profile.portfolioUrl && (
                  <>
                    <a
                      href={profile.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>
                        {profile.portfolioUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </span>
                    </a>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <a
                  href={profile.cvPdfUrl}
                  download="Gerardo_Ceron_IT_Support_CV.pdf"
                  className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111319] p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    <Check className="w-4 h-4" />
                    <span>Message sent successfully</span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Thank you, {name}. Your message has been delivered to{' '}
                    <span className="font-mono text-zinc-900 dark:text-zinc-200">
                      {profile.email}
                    </span>
                    . I will get back to you shortly.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Name or Organization
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Alex Rivera · IT Operations"
                        className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#090A0D] border border-zinc-300 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#090A0D] border border-zinc-300 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Reach out regarding IT support, networking, or junior security opportunities..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#090A0D] border border-zinc-300 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <div role="alert" className="space-y-2">
                      <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errorMsg}
                      </p>
                      <a
                        href={mailtoHref}
                        className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Open in your email app instead
                      </a>
                    </div>
                  )}

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={sending}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      {sending ? 'Sending...' : 'Send message'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Clean Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
