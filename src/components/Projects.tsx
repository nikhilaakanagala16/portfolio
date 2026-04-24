const projects = [
  {
    title: 'BigOff — Competitive Coding Platform',
    stack: 'Django · Next.js · WebSockets',
    desc: 'Built a real-time coding battle platform with matchmaking, battle rooms, spectator mode, and sandboxed code execution.',
  },
  {
    title: 'AI Vulnerability Assessment Assistant',
    stack: 'Python · TensorFlow · Docker',
    desc: 'Developed ML-based vulnerability prioritization with scanner APIs, attack-path graph modeling, and NLP report generation.',
  },
  {
    title: 'Fake News Propagation Analyzer',
    stack: 'Scikit-learn · NLTK · Gephi',
    desc: 'Built a classifier with 99.77% accuracy, simulated network spread with cascade models, and analyzed influencer nodes.',
  },
  {
    title: 'AI Music Recommendation System',
    stack: 'Python · K-Means · Neural Networks',
    desc: 'Designed personalized recommendations using user clustering and behavior-driven neural models for improved relevance.',
  },
  {
    title: 'Hybrid Predictive Maintenance',
    stack: 'XGBoost · Pandas · Scikit-learn',
    desc: 'Engineered a NASA CMAPSS pipeline for RUL prediction with clustering, regression, and risk-scoring for proactive maintenance.',
  },
  {
    title: 'Network Security Toolkit Labs',
    stack: 'Wireshark · Nmap · Burp Suite',
    desc: 'Hands-on security labs focused on traffic analysis, reconnaissance, vulnerability mapping, and secure system diagnostics.',
  },
] as const

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b-3 border-ink bg-brutal-blue px-4 py-16 md:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <span className="inline-block border-3 border-ink bg-cream px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-brutal">
          02 — Selected work
        </span>
        <h2 className="mt-8 max-w-3xl font-display text-4xl font-black tracking-tight text-ink md:text-5xl">
          Projects built across AI, security, and full-stack engineering.
        </h2>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.title}>
              <article className="group relative h-full overflow-hidden border-3 border-ink bg-cream p-6 shadow-brutal transition-colors duration-150 hover:bg-brutal-yellow md:p-8">
                <span
                  className="pointer-events-none absolute right-6 top-6 translate-x-6 font-mono text-2xl font-bold text-ink opacity-0 transition-[transform,opacity] duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                  aria-hidden
                >
                  ↗
                </span>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink/55">
                  {p.stack}
                </p>
                <h3 className="mt-3 pr-10 font-display text-2xl font-black text-ink md:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-4 font-mono text-sm leading-relaxed text-ink/75">{p.desc}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
