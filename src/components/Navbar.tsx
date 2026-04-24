const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
] as const

function scrollToId(id: string) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-3 border-ink bg-brutal-yellow shadow-brutal">
      <nav
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-6"
        aria-label="Primary"
      >
        <a
          href="#hero"
          className="font-display text-2xl font-black tracking-tight text-ink md:text-3xl"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('hero')
          }}
        >
          AM.
        </a>
        <ul className="flex flex-wrap items-center gap-3">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="inline-block border-3 border-ink bg-cream px-4 py-2 font-mono text-sm font-bold uppercase tracking-wide text-ink shadow-brutal transition-[transform,box-shadow] duration-150 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-brutal-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-x-0 active:translate-y-0 active:shadow-brutal"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(item.id)
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
