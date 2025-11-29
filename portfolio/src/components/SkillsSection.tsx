import { motion } from "framer-motion";
import { Code2, Database, Palette, Terminal, GitBranch } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Palette,
    color: "neon-cyan",
    skills: ["HTML5","CSS3","React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Terminal,
    color: "neon-purple",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    icon: Database,
    color: "neon-pink",
    skills: ["MongoDB","Supabase","Firebase"],
  },

  {
    title: "Languages",
    icon: Code2,
    color: "neon-purple",
    skills: ["Java","C","JavaScript", "TypeScript"],
  },
  {
    title: "Tools",
    icon: GitBranch,
    color: "neon-pink",
    skills: ["Git", "Github","VS Code", "Figma", "Postman",],
  },
  {
    title: "Devops",
    icon: Terminal,
    color: "neon-pink",
    skills: ["Basic Knowledge of Devops"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 glass-card text-sm text-primary mb-4">
            My Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills</span> & Technologies
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit honed through years of building production-grade applications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.02, 
                  rotateY: 5,
                  z: 50,
                }}
                className="card-3d"
              >
                <div className="glass-card p-6 h-full card-3d-inner hover:border-primary/30 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-${category.color}/10 border border-${category.color}/20`}>
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: skillIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                        className="px-3 py-1.5 text-sm bg-muted/50 text-muted-foreground rounded-lg border border-border hover:border-primary/30 hover:text-primary transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
