export default function Projects() {
  const projects = [
    { num: "01", title: "E-Commerce Premium", tech: "Next.js / Stripe / Tailwind" },
    { num: "02", title: "SaaS Application", tech: "TypeScript / Node.js / PostgreSQL" },
    { num: "03", title: "Studio Design Platform", tech: "React / Framer Motion" }
  ];

  return (
    <section id="projects" className="min-h-screen px-4 sm:px-6 md:px-12 py-16 sm:py-24 border-b border-black/8">
      <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold mb-8 sm:mb-12">02 / PORTFOLIO</p>
      
      <div className="divide-y divide-black/10">
        {projects.map((project, index) => (
          <div key={index} className="py-6 sm:py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between group cursor-pointer transition-all duration-300 hover:px-2 sm:hover:px-4">
            <div className="flex items-center gap-4 sm:gap-6 md:gap-12">
              <span className="text-xs sm:text-sm font-mono text-neutral-400 flex-shrink-0">{project.num}</span>
              <h3 className="text-xl sm:text-2xl md:text-4xl font-bold tracking-tight uppercase group-hover:translate-x-2 transition-transform duration-300">
                {project.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-neutral-500 mt-3 sm:mt-2 md:mt-0 font-medium">
              {project.tech}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}