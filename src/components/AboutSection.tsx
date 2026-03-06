import { motion } from "framer-motion";
import { Code2, Server, Globe } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="sobre" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">// sobre mim</h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display mb-8">
            Quem <span className="gradient-text">sou eu</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Desenvolvedor Full-Stack apaixonado por criar soluções completas e escaláveis.
                Com experiência em frontend e backend, transformo ideias em produtos digitais
                funcionais e elegantes.
              </p>
              <p>
                Especializado em React, Node.js, TypeScript e bancos de dados SQL/NoSQL.
                Sempre buscando aprender novas tecnologias e melhorar minhas habilidades.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                { icon: Globe, title: "Frontend", desc: "React, TypeScript, Tailwind, Next.js" },
                { icon: Server, title: "Backend", desc: "Node.js" },
                { icon: Code2, title: "Database", desc: "PostgreSQL, MongoDB" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex gap-4 p-4 rounded-lg bg-card border border-border card-hover"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <item.icon className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
