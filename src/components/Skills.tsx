import { motion } from "framer-motion";
import { Code2, Palette, Database, Zap } from "lucide-react";

const skills = [
  {
    category: "Languages",
    icon: Code2,
    items: ["Python", "C/C++", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML/CSS"],
  },
  {
    category: "Frameworks",
    icon: Palette,
    items: ["React.js", "Next.js", "Node.js", "Express.js", "FastAPI", "TensorFlow", "PyTorch"],
  },
  {
    category: "Databases",
    icon: Database,
    items: ["MongoDB", "PostgreSQL", "MySQL", "Supabase", "SQLite", "Redis"],
  },
  {
    category: "AI/ML",
    icon: Zap,
    items: ["Hugging Face", "NLP", "LLMs", "Scikit-learn", "Computer Vision", "AWS SageMaker"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen bg-zinc-950 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="relative inline-block hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:via-[#D4FF00] hover:to-white transition-all duration-500 cursor-default">TECHNICAL</span>{" "}
            <span className="text-[#D4FF00] relative inline-block hover:drop-shadow-[0_0_20px_rgba(212,255,0,0.8)] transition-all duration-500 cursor-default">SKILLS</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
            <p className="text-gray-400 text-lg">Tools and technologies I work with</p>
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-black border-2 border-zinc-800 rounded-lg p-6 hover:border-[#D4FF00]/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[#D4FF00]/10 rounded-lg group-hover:bg-[#D4FF00]/20 transition-colors">
                  <skill.icon className="w-6 h-6 text-[#D4FF00]" />
                </div>
                <h3 className="text-xl font-bold text-white">{skill.category}</h3>
              </div>
              <ul className="space-y-3">
                {skill.items.map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 flex items-center gap-2 group/item"
                  >
                    <div className="w-1.5 h-1.5 bg-[#D4FF00] rounded-full group-hover/item:w-3 transition-all" />
                    <span className="group-hover/item:text-white transition-colors">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
