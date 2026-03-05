const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            About
          </h2>
          <hr className="border-border w-24" />
        </div>
        <div className="max-w-2xl space-y-5 text-muted-foreground leading-relaxed">
          <p>
            I am a Cloud Engineer with a strong foundation in networking, systems,
            and backend development.
          </p>
          <p>
            I focus on designing reliable systems, automating infrastructure using
            code, and improving performance using efficient architecture.
          </p>
          <p>
            I hold a Cisco networking certificate and completed data science
            training at Safra Data. I understand systems from network level to
            application level.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
