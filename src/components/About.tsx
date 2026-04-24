import { SITE } from '../site'

const roles = [
  {
    n: '01',
    title: 'Cloud Computing Intern',
    org: 'Netscore Technologies',
    period: 'Jun 2025 – Jul 2025',
    blurb:
      'Worked on NetSuite ERP sales-order workflows, cloud provisioning support, and IAM-oriented security controls for enterprise SaaS operations.',
  },
  {
    n: '02',
    title: 'Data Engineering Intern',
    org: 'Insource Software Private Limited',
    period: 'Dec 2025 – Jan 2026',
    blurb:
      'Contributed to ETL pipeline workflows, schema validation, and analytics reliability across structured transactional and event-driven datasets.',
  },
  {
    n: '03',
    title: 'Community & Leadership',
    org: 'Mahindra University',
    period: '2025 – 2027',
    blurb:
      'Head of Kalakriti Cultural Club, Secretary for IEEE Women in Engineering, and Student Ambassador initiatives across campus and outreach programs.',
  },
  {
    n: '04',
    title: 'CS Undergrad + AI Builder',
    org: SITE.university,
    period: `B.Tech CS · Class of ${SITE.gradYear}`,
    blurb:
      'Focused on machine learning, cybersecurity, and full-stack systems while building practical ML + security projects with production-minded architecture.',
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
          <span className="block">Engineer.</span>
          <span className="mt-2 block">Researcher.</span>
          <span className="mt-2 block">Leader.</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6 font-mono text-sm leading-relaxed text-ink/70 md:text-base">
            <p>
              I am {SITE.legalName} — a computer-science undergraduate at {SITE.university}{' '}
              with a strong base in machine learning, cybersecurity, and full-stack development.
              I enjoy building intelligent and scalable systems that solve real-world problems.
            </p>
            <p>
              Through internships at Netscore Technologies and Insource Software, I worked on
              cloud workflows, ETL pipelines, infrastructure support, and secure data operations
              while collaborating closely with engineering teams.
            </p>
            <p>
              I am currently deepening hands-on expertise in applied AI, network security, and
              full-stack product engineering, while leading student communities and technical
              initiatives at Mahindra University.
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
