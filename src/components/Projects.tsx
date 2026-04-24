const projects = [
  {
    title: 'Hospital Insurance RPA',
    stack: 'UiPath',
    desc: 'Bots that automate pre-authorization and claims workflows, replacing repetitive manual data entry for insurance ops.',
  },
  {
    title: 'HIMS & HRMS Dev-Ops',
    stack: 'Deploy · Integrate',
    desc: 'Deployed hospital information and HRMS suites on client infrastructure so clinical and admin teams could go live faster.',
  },
  {
    title: 'Doctor Revenue Dashboard',
    stack: 'Django · Charts',
    desc: 'Django web app surfacing doctor-wise revenue with interactive charts for hospital finance stakeholders.',
  },
  {
    title: 'HIMS & HRMS Enhancements',
    stack: 'REST APIs · Modules',
    desc: 'Appointment scheduling and payroll modules inside Insource’s healthcare suite, plus integration-facing APIs.',
  },
  {
    title: 'Credit-Default Prediction',
    stack: 'scikit-learn',
    desc: 'SVM, logistic regression, and decision-tree models to flag high-risk borrowers and estimate default exposure.',
  },
  {
    title: 'ML Practice Portfolio',
    stack: 'Classic ML · Datasets',
    desc: 'Re-implemented foundational algorithms on open datasets to keep fundamentals sharp alongside coursework.',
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
          Projects that shipped under real constraints.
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
