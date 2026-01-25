import { Code, Database, BarChart3, Atom } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";

interface SkillCardProps {
  icon: React.ReactNode;
  category: string;
  number: string;
  skills: { name: string; level: "Advanced" | "Moderate" | "Beginner" }[];
}

const SkillCard = ({ icon, category, number, skills }: SkillCardProps) => {
  const getLevelWidth = (level: string) => {
    switch (level) {
      case "Advanced":
        return "w-full";
      case "Moderate":
        return "w-2/3";
      case "Beginner":
        return "w-1/3";
      default:
        return "w-1/2";
    }
  };

  return (
    <div className="bg-card border border-border p-8 group hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-8">
        <div className="text-primary">{icon}</div>
        <span className="text-xs text-muted-foreground font-mono">
          {number}<span className="text-primary">/04</span>
        </span>
      </div>
      
      <h3 className="font-serif text-2xl text-foreground mb-6 group-hover:text-primary transition-colors">
        {category}
      </h3>
      
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-foreground">{skill.name}</span>
              <span className="text-xs text-muted-foreground">{skill.level}</span>
            </div>
            <div className="h-px bg-border">
              <div className={`h-px bg-primary ${getLevelWidth(skill.level)} transition-all duration-500`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const skillsData: SkillCardProps[] = [
    {
      icon: <Code className="h-6 w-6" />,
      category: "Programming Languages",
      number: "01",
      skills: [
        { name: "Python", level: "Advanced" },
        { name: "C", level: "Moderate" },
        { name: "Java", level: "Moderate" },
      ],
    },
    {
      icon: <Database className="h-6 w-6" />,
      category: "Data Science & ML",
      number: "02",
      skills: [
        { name: "Machine Learning", level: "Advanced" },
        { name: "Data Analysis", level: "Advanced" },
        { name: "Statistical Modeling", level: "Advanced" },
      ],
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      category: "Data Visualization",
      number: "03",
      skills: [
        { name: "Tableau", level: "Advanced" },
        { name: "Data Storytelling", level: "Advanced" },
        { name: "Dashboard Design", level: "Moderate" },
      ],
    },
    {
      icon: <Atom className="h-6 w-6" />,
      category: "Research Focus",
      number: "04",
      skills: [
        { name: "Quantum Computing", level: "Advanced" },
        { name: "Quantum Data Science", level: "Advanced" },
        { name: "Research Methodology", level: "Advanced" },
      ],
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
            className="mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Technical Expertise
            </p>
            <h1 className="font-serif text-5xl lg:text-6xl text-foreground mb-6">
              Skills & <span className="italic text-primary">Abilities</span>
            </h1>
            <p className="text-muted-foreground max-w-xl">
              A comprehensive overview of my technical skills and areas of expertise 
              in quantum computing, data science, and research.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillsData.map((skill, index) => (
              <motion.div
                key={skill.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SkillCard {...skill} />
              </motion.div>
            ))}
          </div>

          {/* Footer Note */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              I am continuously expanding my skill set and staying updated with the latest 
              advancements in quantum computing and data science.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Skills;