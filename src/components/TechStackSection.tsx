import { motion } from "framer-motion";

const techCategories = [
  {
    title: "Frontend",
    techs: [
      { name: "React", level: 50 },
      { name: "TypeScript", level: 50 },
      { name: "Next.js", level: 45 },
      { name: "Tailwind CSS", level: 44 },
      { name: "HTML/CSS", level: 95 },
    ],
  },
  {
    title: "Backend",
    techs: [
      { name: "Node.js", level: 35 },
    ],
  },
  {
    title: "Database & DevOps",
    techs: [
      { name: "PostgreSQL", level: 25 },
      { name: "MongoDB", level: 25 },
      { name: "Git/GitHub", level: 90 },
    ],
  },
];

const TechStackSection = () => {
  return (
    <section id="skills" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">// tech stack</h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display mb-12">
            Minhas <span className="gradient-text">Habilidades</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {techCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.title}
              className="p-6 rounded-xl bg-card border border-border card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.15 }}
            >
              <h4 className="font-mono text-accent text-sm mb-6 font-semibold">{cat.title}</h4>
              <div className="space-y-4">
                {cat.techs.map((tech, i) => (
                  <div key={tech.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-foreground">{tech.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{tech.level}%</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: catIndex * 0.15 + i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
