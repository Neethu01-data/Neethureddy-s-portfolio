import { ReactNode } from "react";
import Navbar from "./Navbar";
import { Mail, Linkedin } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main className="pt-16">{children}</main>
      
      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Column */}
            <div>
              <h3 className="font-serif text-3xl text-foreground mb-4">
                Get in touch
              </h3>
              <p className="text-muted-foreground text-sm max-w-md mb-6">
                I'm always open to discussing research opportunities, collaborations, 
                or connecting with fellow enthusiasts in quantum computing.
              </p>
              <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Follow:</span>
                <a 
                  href="https://www.linkedin.com/in/neethureddy-allampati-84420a345/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a 
                  href="mailto:neethureddyallampatiallampati@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Right Column */}
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                More about myself
              </p>
              <p className="text-sm text-muted-foreground max-w-md ml-auto">
                I am passionate about everything that has to do with Quantum Computing 
                and Data Science. I enjoy exploring complex problems and finding 
                innovative solutions through research.
              </p>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Neethureddy Allampati. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;