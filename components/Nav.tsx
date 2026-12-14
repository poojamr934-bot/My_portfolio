const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-pine/60 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-16">
        <a href="#top" className="font-display text-2xl font-extrabold tracking-tight">PMR</a>
        <ul className="hidden gap-9 text-sm font-semibold tracking-wide text-cream/80 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-mustard">{l.label}</a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:poojamr934@gmail.com"
          className="rounded-md border-2 border-mustard/70 px-5 py-2 text-sm font-semibold transition hover:bg-mustard hover:text-pine"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
