const skillGroups = [
  { label: "Cloud & DevOps", skills: ["AWS", "GCP", "Docker", "CI/CD"] },
  { label: "Backend", skills: ["Node.js", "REST APIs", "Redis"] },
  { label: "Networking", skills: ["TCP/IP", "DNS", "HTTP/HTTPS"] },
  { label: "Tools", skills: ["Git", "Linux", "Bash"] },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Skills
          </h2>
          <hr className="border-border w-24" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="font-display text-sm font-semibold text-accent mb-4 uppercase tracking-wider">
                {group.label}
              </h3>
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-muted-foreground text-sm">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
