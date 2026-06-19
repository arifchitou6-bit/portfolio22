import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="min-h-screen px-4 sm:px-6 md:px-12 py-16 sm:py-24 border-b border-black/8 flex flex-col md:flex-row gap-8 md:gap-12 items-center">
      {/* Côté Gauche : Ta Photo unique */}
      <div className="w-full md:w-1/2 flex justify-center">
        <div className="relative w-full max-w-sm md:max-w-md aspect-3/4 overflow-hidden bg-neutral-100 group">
          <Image 
            src="/arif-photo.jpg" 
            alt="Arif Chitou"
            fill
            className="object-cover filter grayscale contrast-115 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
            priority
          />
        </div>
      </div>

      {/* Côté Droit : Texte de présentation */}
      <div className="w-full md:w-1/2 space-y-4 sm:space-y-6">
        <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">01 / À PROPOS</p>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight uppercase">Moi, c'est Arif Chitou.</h2>
        <p className="text-neutral-600 font-light leading-relaxed text-base sm:text-lg">
          Développeur web Fullstack passionné, je conçois des solutions digitales de bout en bout. Du design de l'interface utilisateur à l'architecture de la base de données, j'aime créer des outils performants, scalables et centrés sur l'expérience utilisateur.
        </p>
        <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
          Spécialisé dans l'écosystème JavaScript moderne, je mets mes compétences au service de projets ambitieux pour transformer des idées complexes en produits web élégants et intuitifs.
        </p>
      </div>
    </section>
  );
}