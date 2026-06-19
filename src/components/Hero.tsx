export default function Hero() {
  return (
    <section className="min-h-[85vh] flex flex-col justify-center px-4 sm:px-6 md:px-12 pt-20 md:pt-0 border-b border-black/8">
      <p className="text-xs uppercase tracking-widest mb-4 sm:mb-6 font-medium text-neutral-500">
        Portfolio & Présentation
      </p>
      <h1 className="text-3xl sm:text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none max-w-5xl mb-6 sm:mb-8">
        Développeur Web <br />
        <span className="text-neutral-400">Fullstack.</span>
      </h1>
      <p className="text-sm sm:text-base md:text-xl max-w-2xl text-neutral-600 font-light leading-relaxed mb-8 sm:mb-12">
        Création d'applications web modernes, fluides et performantes. L'alliance de l'esthétique épurée et de la rigueur technique.
      </p>
      <div>
        <a 
          href="#about" 
          className="inline-block border-2 border-black bg-black text-white px-6 sm:px-8 py-3 sm:py-4 uppercase text-xs tracking-widest font-bold transition-all duration-300 hover:bg-white hover:text-black"
        >
          Découvrir mon profil ↓
        </a>
      </div>
    </section>
  );
}