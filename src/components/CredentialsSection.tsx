import { CAPABILITIES, CREDENTIALS, EXPERIENCE_ITEMS } from '../data/portfolioData';

export function CredentialsSection() {
  return (
    <section className="py-16 lg:py-20 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#090A0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Row: Credentials + Technical Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div id="credentials" className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              03. Credentials &amp; Certifications
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Fourteen verified credentials earned in 2026 across Cisco Networking Academy, Google
              Cloud Skills Boost, and Platzi, alongside active CCNA preparation.
            </p>

            <div className="mt-8 divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
              {CREDENTIALS.map((cred) => (
                <div key={cred.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      {cred.issuer}
                    </span>
                    <span className="font-mono tabular-nums">
                      {cred.period} · {cred.status}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                    {cred.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {cred.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div id="skills" className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              04. Core Technical Stack
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Tools, operating systems, identity platforms, and operational workflows practiced in
              real support and lab environments.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CAPABILITIES.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111319] p-5"
                >
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {group.area}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {group.description}
                  </p>
                  <ul className="mt-4 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-1.5 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                    {group.items.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Professional Experience & Education */}
        <div
          id="experience"
          className="pt-12 border-t border-zinc-200 dark:border-zinc-800/80"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                05. Professional Experience &amp; Education
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Customer-facing technical support, financial identity verification, and high-pressure
                team leadership in bilingual English/Spanish operations.
              </p>
            </div>
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
              High School Diploma · COD Dolores de Brito, El Salvador (2016)
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE_ITEMS.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111319] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {exp.period}
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                    {exp.organization} · {exp.location}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {exp.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
