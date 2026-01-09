import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Draw.io",
    description: "A prompt-driven text-to-diagram pipeline that converts natural language input into editable Draw.io flowcharts, with real-time post-generation editing and image export capabilities.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    tech: ["Next.js", "TypeScript", "LLMs", "Open Router", "Draw.io"],
    demoLink: "https://demo.example.com",
    repoLink: "https://github.com/thxkursaabz",
  },
  {
    id: 2,
    title: "Interview-Sim",
    description: "AI-powered interview simulation platform that combines NLP, voice, and video analysis to generate role-specific questions and performance insights. Improved feedback accuracy by 40% using Hugging Face transformers.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
    tech: ["MERN Stack", "Hugging Face NLP", "Speech AI", "Video AI"],
    demoLink: "https://demo.example.com",
    repoLink: "https://github.com/thxkursaabz",
  },
  {
    id: 3,
    title: "ML-Monitor",
    description: "Real-time ML model monitoring platform that tracks accuracy, precision, recall, and F1-score with automated data drift detection using Evidently AI, triggering alerts when feature distributions deviate beyond 15% threshold.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tech: ["FastAPI", "React", "Evidently AI", "SQLite"],
    demoLink: "https://demo.example.com",
    repoLink: "https://github.com/thxkursaabz",
  },
  {
    id: 4,
    title: "AlgoVision",
    description: "An interactive sorting algorithm visualizer that brings algorithms to life through stunning animations. Visualize Bubble Sort, Quick Sort, Merge Sort, and more with customizable speed and array size controls.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    tech: ["React.js", "JavaScript", "CSS Animations", "Algorithms"],
    demoLink: "https://demo.example.com",
    repoLink: "https://github.com/thxkursaabz",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-black px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="relative inline-block hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:via-[#D4FF00] hover:to-white transition-all duration-500 cursor-default">FEATURED</span>{" "}
            <span className="text-[#D4FF00] relative inline-block hover:drop-shadow-[0_0_20px_rgba(212,255,0,0.8)] transition-all duration-500 cursor-default">PROJECTS</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
            <p className="text-gray-400 text-lg">Building the future, one project at a time</p>
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden group hover:border-[#D4FF00]/50 transition-all duration-300">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Hover overlay with links */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#D4FF00] text-black p-3 rounded-full hover:scale-110 transition-transform"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    <a
                      href={project.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-black p-3 rounded-full hover:scale-110 transition-transform"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#D4FF00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="border-[#D4FF00]/30 text-[#D4FF00] hover:bg-[#D4FF00]/10"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
