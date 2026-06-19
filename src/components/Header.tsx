export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 sm:px-6 md:px-12 py-4 sm:py-6 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="font-black tracking-tighter text-lg sm:text-xl uppercase">
        Arif Chitou.
      </div>
      <nav className="flex gap-4 sm:gap-6 md:gap-8 text-xs uppercase tracking-widest font-medium">
        <a href="#about" className="hover:line-through transition-all duration-300">À propos</a>
        <a href="#projects" className="hover:line-through transition-all duration-300">Projets</a>
        <a href="#contact" className="hover:line-through transition-all duration-300">Contact</a>
      </nav>
    </header>
  );
}