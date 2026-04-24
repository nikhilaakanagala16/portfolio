import { SITE } from '../site'

const roles = [
  {
    n: '01',
    title: 'Software / ML Intern',
    org: 'Insource Software · Hyderabad',
    period: 'Jan–Feb 2023 & Jun–Aug 2023',
    blurb:
      'Shipped RPA bots and Django dashboards for hospital clients; sprint-based delivery with stakeholder feedback loops.',
  },
  {
    n: '02',
    title: 'Healthcare systems builder',
    org: 'HIMS & HRMS',
    period: 'Deployments & integrations',
    blurb:
      'Deployed HIMS and HRMS suites; extended scheduling, payroll, and REST APIs so finance and ops teams could move faster.',
  },
  {
    n: '03',
    title: 'Data & ML practitioner',
    org: 'Analytics + credit risk',
    period: 'Django · scikit-learn',
    blurb:
      'Doctor revenue dashboards with interactive charts; credit-default models (SVM, logistic regression, decision trees); ongoing classic-ML practice on open datasets.',
  },
  {
    n: '04',
    title: 'CS undergrad',
    org: SITE.university,
    period: `B.Tech CS · Class of ${SITE.gradYear}`,
    blurb:
      'Pushing into LLMs, SLMs, and NLP while architecting the full-stack cloud systems that make them usable in production.',
  },
] as const

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b-3 border-ink bg-cream px-4 py-16 md:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <span className="inline-block border-3 border-ink bg-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-brutal-yellow shadow-brutal">
          01 — Who I am
        </span>

        <h2 className="mt-8 font-display text-4xl font-black leading-none tracking-tight text-ink md:text-6xl lg:text-7xl">
          <span className="block">Builder.</span>
          <span className="mt-2 block">Investor.</span>
          <span className="mt-2 block">Engineer.</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6 font-mono text-sm leading-relaxed text-ink/70 md:text-base">
            <p>
              I am {SITE.legalName} — a computer-science undergraduate at {SITE.university}{' '}
              who prefers shipping working software over polishing slides. My experience spans
              automation, analytics dashboards, and machine-learning models for healthcare and
              finance, mostly in Python, Django, and AWS-shaped environments.
            </p>
            <p>
              At Insource Software I built UiPath bots and web surfaces that cut manual work in
              insurance pre-authorization and claims, and I collaborated in code reviews and
              iterative sprints to tighten features with real users in the loop.
            </p>
            <p>
              I care about large-scale ML on the cloud, language-AI systems, and the product
              craft that turns models into dependable tools — SEO, ads, and security basics sit
              in my peripheral toolkit when go-to-market matters too.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {roles.map((r) => (
              <article
                key={r.n}
                className="border-3 border-ink bg-cream p-5 shadow-brutal transition-colors duration-150 hover:bg-brutal-yellow md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-sm font-bold text-ink/50">{r.n}</span>
                  <span className="text-right font-mono text-xs font-bold uppercase tracking-wide text-ink/60">
                    {r.period}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-black text-ink md:text-2xl">
                  {r.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wide text-ink/70">
                  {r.org}
                </p>
                <p className="mt-3 font-mono text-sm leading-relaxed text-ink/75">{r.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
