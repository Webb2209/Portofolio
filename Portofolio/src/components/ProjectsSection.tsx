const projects = [
  {
    title: "Scalable Web Application with Caching",
    description: [
      "Built backend using Node.js and Redis",
      "Implemented caching to reduce response time by 40%",
      "Improved performance under load",
    ],
    tech: ["Node.js", "Redis", "Express"],
  },
  {
    title: "Containerized Application Deployment",
    description: [
      "Created Docker images",
      "Managed containers for consistent environments",
      "Simplified deployment workflow",
    ],
    tech: ["Docker", "Linux"],
  },
  {
    title: "CI/CD Pipeline Automation",
    description: [
      "Built CI/CD pipeline using GitHub Actions",
      "Reduced deployment errors",
      "Enabled faster releases",
    ],
    tech: ["GitHub Actions", "Linux"],
  },
  {
    title: "Networking and System Debugging",
    description: [
      "Diagnosed DHCP and connectivity issues",
      "Used tools like netstat, tcpdump",
      "Worked with TCP/IP, DNS, HTTP",
    ],
    tech: ["Linux", "Networking"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Projects
          </h2>
          <hr className="border-border w-24" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="border border-border p-6 hover:border-muted-foreground transition-colors group"
            >
              <h3 className="font-display text-lg font-semibold text-foreground mb-4 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <ul className="space-y-2 mb-5">
                {project.description.map((item, j) => (
                  <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="text-accent mt-1.5 text-xs">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 border border-border text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
