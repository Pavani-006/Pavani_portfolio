export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-6 py-5 sm:px-12 lg:px-20">
      <nav className="mx-auto flex max-w-6xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="font-semibold tracking-wide text-white">
          PAVANI<span className="text-cyan-300">.</span>
        </a>
        <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 text-xs font-medium text-white/75 sm:w-auto sm:gap-8 sm:text-sm">
          <a href="#about" className="transition hover:text-cyan-200">About</a>
          <a href="#skills" className="transition hover:text-cyan-200">Skills</a>
          <a href="#education" className="transition hover:text-cyan-200">Education</a>
          <a href="#projects" className="transition hover:text-cyan-200">Projects</a>
          <a href="#contact" className="transition hover:text-cyan-200">Contact</a>
        </div>
      </nav>
    </header>
  );
}