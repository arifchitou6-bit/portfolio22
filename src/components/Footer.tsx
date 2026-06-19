function Footer() {
  return (
    <footer id="contact" className="bg-black text-white px-4 sm:px-6 md:px-12 py-16 sm:py-24 flex flex-col justify-between min-h-[60vh]">
      <div>
        <p className="text-xs uppercase tracking-widest text-neutral-400 font-bold mb-4 sm:mb-6">03 / CONTACT</p>
        <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-tight md:leading-none max-w-4xl mb-8 sm:mb-12">
          Un projet en tête ? <br />
          <span className="text-neutral-500">Travaillons ensemble.</span>
        </h2>
        <a 
          href="arifchitou6@gmail.com" 
          className="inline-block border-2 border-white bg-white text-black px-6 sm:px-8 py-3 sm:py-4 uppercase text-xs tracking-widest font-bold transition-all duration-300 hover:bg-black hover:text-white"
        >
          Envoyer un message →
        </a>
      </div>

      <div className="mt-12 sm:mt-24 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs tracking-widest text-neutral-400 uppercase">
        <p className="text-xs leading-tight">© 2026 ARIF CHITOU.<br className="sm:hidden" /> TOUS DROITS RÉSERVÉS.</p>
        <div className="flex gap-4 sm:gap-6">
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;