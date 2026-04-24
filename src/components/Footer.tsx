import { SITE } from '../site'

export function Footer() {
  return (
    <footer className="bg-ink px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <a
          href="#hero"
          className="font-display text-3xl font-black text-brutal-yellow md:text-4xl"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('hero')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            })
          }}
        >
          NK.
        </a>

        <div className="flex flex-wrap gap-3 md:justify-end">
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex border-3 border-brutal-yellow bg-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wide text-brutal-yellow shadow-[4px_4px_0_0_#FFE500] transition-[transform,box-shadow] duration-150 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0_0_#FFE500] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brutal-yellow"
          >
            Email
          </a>
          <a
            href={SITE.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex border-3 border-brutal-yellow bg-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wide text-brutal-yellow shadow-[4px_4px_0_0_#FFE500] transition-[transform,box-shadow] duration-150 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0_0_#FFE500] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brutal-yellow"
          >
            GitHub
          </a>
          <a
            href={SITE.links.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex border-3 border-brutal-yellow bg-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wide text-brutal-yellow shadow-[4px_4px_0_0_#FFE500] transition-[transform,box-shadow] duration-150 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0_0_#FFE500] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brutal-yellow"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t-3 border-neutral-600 pt-8 font-mono text-xs text-neutral-400">
        © 2026 {SITE.firstName} {SITE.lastName} · {SITE.location}
      </p>
    </footer>
  )
}
