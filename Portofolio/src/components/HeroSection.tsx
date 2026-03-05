const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center section-padding pt-32">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-muted-foreground text-sm mb-4 fade-in tracking-widest uppercase">
            Cloud Engineer &bull; Backend Developer
          </p>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 fade-in fade-in-delay-1">
            Hi, I'm Webster
            <br />
            Onsando
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10 fade-in fade-in-delay-2 max-w-lg">
            I build scalable systems, automate infrastructure, and optimize
            performance. Focused on cloud, containers, and distributed systems.
          </p>
          <div className="flex gap-4 fade-in fade-in-delay-3">
            <button
              onClick={() => scrollTo("projects")}
              className="px-6 py-3 border border-foreground text-foreground text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="px-6 py-3 text-muted-foreground text-sm hover:text-foreground transition-colors"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
