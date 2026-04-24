import { useState } from 'react'

const tabs = [
  {
    id: 'code',
    label: 'Programming',
    body: 'Python · C · MATLAB · JavaScript · Bash — core programming toolkit for ML systems, scripting, and full-stack development.',
  },
  {
    id: 'ml',
    label: 'ML & Data',
    body: 'Scikit-learn · TensorFlow · Pandas · NumPy · Matplotlib · XGBoost · NetworkX · Gephi — from classical ML to graph-based intelligence.',
  },
  {
    id: 'cloud',
    label: 'Web & Platforms',
    body: 'Django · Next.js · Docker — full-stack and deployment-oriented tools for building scalable, production-ready applications.',
  },
  {
    id: 'more',
    label: 'Cybersecurity',
    body: 'Wireshark · Nmap · Metasploit · Burp Suite · Information Security and Risk Management fundamentals.',
  },
] as const

type TabId = (typeof tabs)[number]['id']

export function Skills() {
  const [active, setActive] = useState<TabId>('code')
  const panel = tabs.find((t) => t.id === active) ?? tabs[0]

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b-3 border-ink bg-cream px-4 py-16 md:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <span className="inline-block border-3 border-ink bg-brutal-pink px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-brutal">
          03 — Skills
        </span>
        <h2 className="mt-8 font-display text-4xl font-black tracking-tight text-ink md:text-5xl">
          Tools I reach for in production.
        </h2>

        <div className="mt-10 flex flex-wrap gap-3">
          {tabs.map((t) => {
            const isActive = t.id === active
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                className={`border-3 border-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wide shadow-brutal transition-[transform,box-shadow,background-color,color] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  isActive
                    ? 'bg-ink text-brutal-yellow'
                    : 'bg-cream text-ink hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-brutal-lg'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        <div
          key={active}
          className="mt-8 border-3 border-ink bg-cream p-6 font-mono text-sm leading-relaxed text-ink/80 shadow-brutal md:p-8 md:text-base"
          role="tabpanel"
          aria-live="polite"
        >
          {panel.body}
        </div>
      </div>
    </section>
  )
}
