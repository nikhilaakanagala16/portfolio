import { SITE } from '../site'
import profilePhoto from '../photos/PHOTO-2026-04-20-21-14-46.jpg'

const stats = [
  { value: '3rd', label: 'Year @ MU' },
  { value: '6+', label: 'Systems Shipped' },
] as const

export function Hero() {
  return (
    <section
      id="hero"
      className="relative scroll-mt-24 overflow-hidden border-b-3 border-ink bg-cream px-4 pb-16 pt-28 md:px-6 md:pb-24 md:pt-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[clamp(10rem,32vw,24rem)] font-black leading-none text-transparent [-webkit-text-stroke:2px_rgba(10,10,10,0.07)]"
        aria-hidden
      >
        AM
      </div>

      <div className="relative z-10 mx-auto max-w-6xl pr-36 md:pr-56 lg:pr-72">
        <div className="absolute right-0 top-4 flex lg:top-8">
          <div className="h-28 w-28 overflow-hidden rounded-full border-3 border-ink bg-brutal-yellow shadow-brutal md:h-52 md:w-52 lg:h-64 lg:w-64">
            <img
              src={profilePhoto}
              alt="Aditya Madhava"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div>
            <div className="mb-8 inline-flex items-center gap-2 border-3 border-ink bg-brutal-green px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-brutal">
              <span
                className="h-2 w-2 shrink-0 bg-ink"
                aria-hidden
              />
              Open to opportunities
            </div>

            <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-ink md:text-7xl lg:text-8xl">
              <span className="inline-block border-b-[6px] border-brutal-pink pb-1">
                {SITE.firstName}
              </span>
              <br />
              <span className="mt-2 inline-block bg-brutal-yellow px-2 md:px-3">
                {SITE.lastName}
              </span>
            </h1>

            <p className="mt-8 max-w-2xl font-mono text-sm leading-relaxed text-ink/75 md:text-base">
              {SITE.tagline}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex border-3 border-ink bg-ink px-6 py-3 font-mono text-sm font-bold uppercase tracking-wide text-brutal-yellow shadow-brutal transition-[transform,box-shadow] duration-150 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-brutal-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('projects')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }}
              >
                View Projects →
              </a>
              <a
                href="#about"
                className="inline-flex border-3 border-ink bg-brutal-pink px-6 py-3 font-mono text-sm font-bold uppercase tracking-wide text-ink shadow-brutal transition-[transform,box-shadow] duration-150 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-brutal-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('about')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }}
              >
                About Me
              </a>
            </div>
        </div>

        <div className="mt-16 grid grid-cols-2 border-3 border-ink shadow-brutal">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`border-ink p-4 md:p-6 ${i % 2 === 0 ? 'bg-brutal-yellow' : 'bg-brutal-pink'} ${
                i < stats.length - 1 ? 'border-r-3' : ''
              }`}
            >
              <p className="font-display text-2xl font-black text-ink md:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wide text-ink/80">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
