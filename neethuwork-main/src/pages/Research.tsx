import { FlaskConical, Clock, Atom, Database } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  status: "In Progress" | "Planned" | "Completed";
  number: string;
}

const ProjectCard = ({ title, description, tags, icon, status, number }: ProjectCardProps) => {
  return (
    <div className="bg-card border border-border p-8 group hover:border-primary/50 transition-all duration-300">
      <div className="flex items-start justify-between mb-6">
        <span className="text-xs text-muted-foreground font-mono">
          {number}<span className="text-primary">/03</span>
        </span>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {status}
        </div>
      </div>

      <div className="text-primary mb-4">{icon}</div>

      <h3 className="font-serif text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{description}</p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span 
            key={index} 
            className="text-xs px-3 py-1 border border-border text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

const Research = () => {
  const projects: ProjectCardProps[] = [
    {
      title: "Quantum Machine Learning Algorithms",
      description: "Exploring the implementation and optimization of quantum algorithms for machine learning tasks, focusing on classification and clustering problems.",
      tags: ["Quantum Computing", "Machine Learning", "Python"],
      icon: <Atom className="h-6 w-6" />,
      status: "In Progress",
      number: "01",
    },
    {
      title: "Quantum Data Analysis Framework",
      description: "Developing a framework for analyzing large datasets using quantum computing principles and hybrid classical-quantum approaches.",
      tags: ["Data Science", "Quantum Algorithms", "Framework"],
      icon: <Database className="h-6 w-6" />,
      status: "Planned",
      number: "02",
    },
    {
      title: "Quantum State Visualization",
      description: "Creating intuitive visualizations for quantum states and transformations to aid in understanding quantum computing concepts.",
      tags: ["Visualization", "Quantum States", "Education"],
      icon: <FlaskConical className="h-6 w-6" />,
      status: "Planned",
      number: "03",
    },
  ];

  return (
    <Layout>
      <section className="py-24 px-6">
        <div className="container max-w-5xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 items-end mb-16"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Current & Upcoming
              </p>
              <h1 className="font-serif text-5xl lg:text-6xl text-foreground">
                Research <span className="italic text-primary">Projects</span>
              </h1>
            </div>
            <div>
              <p className="text-muted-foreground">
                Exploring the intersection of quantum computing and data science 
                through research and innovative projects.
              </p>
            </div>
          </motion.div>

          {/* Projects List */}
          <div className="space-y-6 mb-16">
            {projects.map((project, index) => (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>

          {/* Future Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary/10 border border-primary/20 p-8"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Looking Ahead
            </p>
            <h2 className="font-serif text-2xl text-foreground mb-4">Future Aspirations</h2>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              These projects represent the beginning of my research journey. As I progress through 
              my academic career and gain more experience, I aim to contribute meaningful research 
              to the fields of quantum computing and data science, with a focus on practical, 
              real-world applications.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Research;