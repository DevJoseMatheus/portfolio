import { motion } from "framer-motion";
import { Mail, Github, Instagram, Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // placeholder
    alert("Mensagem enviada! (placeholder)");
  };

  return (
    <section id="contato" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">// contato</h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display mb-12">
            Vamos <span className="gradient-text">Conversar</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              Estou sempre aberto a novas oportunidades e colaborações.
              Se você tem um projeto em mente ou quer trocar uma ideia, entre em contato!
            </p>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "dev.josematheus@gmail.com", href: "mailto:dev.josematheus@gmail.com" },
                { icon: Github, label: "https://github.com/DevJoseMatheus", href: "https://github.com/DevJoseMatheus" },
                { icon: Instagram, label: "https://www.instagram.com/josematheusdev/", href: "https://www.instagram.com/josematheusdev/" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <item.icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                  <span className="font-mono text-sm">{item.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <input
              type="text"
              placeholder="Seu nome"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors font-mono text-sm"
            />
            <input
              type="email"
              placeholder="Seu email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors font-mono text-sm"
            />
            <textarea
              placeholder="Sua mensagem"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors resize-none font-mono text-sm"
            />
            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg border-glow hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
              Enviar Mensagem
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
