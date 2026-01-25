import { Mail, Linkedin, MapPin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const Contact = () => {
  return (
    <Layout>
      <section className="py-24 px-6">
        <div className="container max-w-5xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Get In Touch
            </p>
            <h1 className="font-serif text-5xl lg:text-6xl text-foreground mb-6">
              Let's <span className="italic text-primary">Connect</span>
            </h1>
            <p className="text-muted-foreground max-w-xl">
              I'm always open to discussing research opportunities, collaborations, 
              or just connecting with fellow enthusiasts in quantum computing and data science.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <motion.a
              href="mailto:neethureddyallampatiallampati@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card border border-border p-8 group hover:border-primary/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-8">
                <Mail className="h-6 w-6 text-primary" />
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Email</p>
              <p className="font-serif text-xl text-foreground group-hover:text-primary transition-colors break-all">
                neethureddyallampatiallampati@gmail.com
              </p>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/neethureddy-allampati-84420a345/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card border border-border p-8 group hover:border-primary/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-8">
                <Linkedin className="h-6 w-6 text-primary" />
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">LinkedIn</p>
              <p className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                linkedin.com/in/neethureddy-allampati
              </p>
            </motion.a>
          </div>

          {/* Location */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-2 text-muted-foreground mb-16"
          >
            <MapPin className="h-4 w-4" />
            <span className="text-sm">India</span>
          </motion.div>

          {/* Vision Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary/10 border border-primary/20 p-8"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Vision & Goals
            </p>
            <h2 className="font-serif text-2xl text-foreground mb-6">
              What I'm Working Towards
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                My ultimate career goal is to become a <span className="text-foreground">Quantum Data Scientist</span>, 
                working at the forefront of technological innovation where quantum computing meets data science.
              </p>
              <p>
                I am focused on <span className="text-foreground">applying quantum technologies to real-world data problems</span>, 
                developing solutions that can leverage the power of quantum computing to analyze complex datasets 
                and uncover insights that classical computing methods cannot achieve.
              </p>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <p className="text-sm text-muted-foreground mb-6">
              Interested in collaborating or discussing ideas?
            </p>
            <a 
              href="mailto:neethureddyallampatiallampati@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Send me an email
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;