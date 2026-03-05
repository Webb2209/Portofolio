import { Github, Mail, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Contact
          </h2>
          <hr className="border-border w-24" />
        </div>
        <div className="max-w-md space-y-6">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Mail className="w-4 h-4" />
            <a
              href="mailto:websteronsando16@gmail.com"
              className="text-sm hover:text-foreground transition-colors"
            >
              websteronsando16@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span className="text-sm">0717513942</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Github className="w-4 h-4" />
            <a
              href="https://github.com/Webb2209"
              target="_blank"
              rel="noreferrer"
              className="text-sm hover:text-foreground transition-colors"
            >
              github.com/Webb2209
            </a>
          </div>
          <div className="pt-4">
            <a
              href="mailto:websteronsando16@gmail.com"
              className="inline-block px-6 py-3 border border-foreground text-foreground text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
