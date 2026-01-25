import { GraduationCap, Target, Lightbulb, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const About = () => {
  return (
    <Layout>
      <section className="py-24 px-6">
        <div className="container max-w-5xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 items-start mb-24"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                About Myself
              </p>
              <h1 className="font-serif text-5xl lg:text-6xl text-foreground leading-[1.1]">
                Neethureddy{" "}
                <span className="italic text-primary">Allampati</span>
              </h1>
            </div>
            <div className="lg:pt-12">
              <p className="text-muted-foreground leading-relaxed">
                A passionate researcher dedicated to exploring the frontiers of quantum 
                computing and data science. I believe that the combination of rigorous 
                analysis and innovative thinking is key to unlocking the potential of 
                quantum technologies.
              </p>
            </div>
          </motion.div>

          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 mb-24"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-accent/10 blur-xl" />
              <img
                src="https://i.postimg.cc/3xy54bW3/profile-official.jpg"
                alt="Neethureddy Allampati"
                className="relative w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="space-y-8 lg:py-8">
              {/* Academic Background */}
              <div className="border-l-2 border-primary pl-6">
                <div className="flex items-center gap-3 mb-3">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Education</span>
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">Academic Background</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  B.Tech student at N.B.K.R Institute of Science & Technology, 
                  building a strong foundation in computer science while pursuing 
                  my passion for cutting-edge research.
                </p>
              </div>

              {/* Research Interests */}
              <div className="border-l-2 border-primary pl-6">
                <div className="flex items-center gap-3 mb-3">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Focus Areas</span>
                </div>
                <h3 className="font-serif text-xl text-foreground mb-4">Research Interests</h3>
                <div className="space-y-2">
                  {[
                    { title: "Quantum Technologies", desc: "Understanding principles and applications" },
                    { title: "Quantum Computing", desc: "Exploring algorithms and paradigms" },
                    { title: "Quantum Data Science", desc: "Merging quantum methods with analytics" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-xs text-primary font-mono mt-1">0{index + 1}</span>
                      <div>
                        <span className="text-sm text-foreground font-medium">{item.title}</span>
                        <span className="text-sm text-muted-foreground"> — {item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Approach & Vision */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="h-5 w-5 text-primary" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Philosophy</span>
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-4">My Approach</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                I am driven by a passion for deep analytical thinking and 
                research-driven problem solving. Every problem is an opportunity 
                to learn, explore, and contribute to the growing body of knowledge 
                in this exciting field.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-primary/10 border border-primary/20 p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <Target className="h-5 w-5 text-primary" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Future</span>
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-4">My Vision</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To become a leading Quantum Data Scientist, contributing to 
                groundbreaking research that bridges the gap between quantum 
                computing and practical data science applications.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;