import { Link } from "react-router-dom";
import { ArrowRight, Atom, Brain, Database } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const Home = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 relative overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/10" />
        
        <div className="container max-w-5xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
                By Hardwork & Determination
              </p>
              <p className="text-sm text-muted-foreground mb-8">
                I'm constantly striving for growth
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground mb-6 leading-[1.1]">
                Neethureddy{" "}
                <span className="text-primary italic">Allampati</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg mb-10 leading-relaxed">
                Aspiring Quantum Data Scientist exploring the intersection of 
                Quantum Computing and Data Science through deep analysis and research.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link 
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  About Me
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link 
                  to="/research"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-medium hover:bg-secondary transition-colors"
                >
                  View Research
                </Link>
              </div>
            </motion.div>

            {/* Right - Profile Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
                <img
                  src="https://i.postimg.cc/3xy54bW3/profile-official.jpg"
                  alt="Neethureddy Allampati"
                  className="relative w-full max-w-md mx-auto aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-card/30">
        <div className="container max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Areas of Focus
            </p>
            <h2 className="font-serif text-4xl text-foreground">
              What I <span className="italic text-primary">Specialize</span> In
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Atom className="h-6 w-6" />,
                number: "01",
                title: "Quantum Computing",
                description: "Exploring quantum algorithms and their applications in solving complex computational problems."
              },
              {
                icon: <Database className="h-6 w-6" />,
                number: "02", 
                title: "Data Science",
                description: "Applying advanced analytics and machine learning to extract insights from complex datasets."
              },
              {
                icon: <Brain className="h-6 w-6" />,
                number: "03",
                title: "Research",
                description: "Conducting deep analytical research at the intersection of quantum technologies and data science."
              }
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="border border-border bg-card/50 p-8 hover:border-primary/50 transition-colors h-full">
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-primary">{item.icon}</span>
                    <span className="text-xs text-muted-foreground font-mono">
                      {item.number}<span className="text-primary">/03</span>
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;