import { motion } from "framer-motion";
import { Brain, Sparkles, Cpu, Network, Zap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="min-h-screen bg-black px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 group">
            <span className="relative inline-block hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:via-[#D4FF00] hover:to-white transition-all duration-500 cursor-default">ABOUT</span>{" "}
            <span className="text-[#D4FF00] relative inline-block hover:drop-shadow-[0_0_20px_rgba(212,255,0,0.8)] transition-all duration-500 cursor-default">ME</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
            <p className="text-gray-400 text-lg">Get to know me better</p>
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - AI/Tech Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-[#D4FF00]/20 rounded-full blur-[80px]" />
              
              {/* Neural network visualization */}
              <div className="relative bg-zinc-900/80 rounded-2xl p-8 border-2 border-[#D4FF00]/30 backdrop-blur-sm overflow-hidden">
                {/* Animated circuit lines */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4FF00] to-transparent" />
                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4FF00] to-transparent" />
                  <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4FF00] to-transparent" />
                  <div className="absolute left-1/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#D4FF00] to-transparent" />
                  <div className="absolute left-1/2 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#D4FF00] to-transparent" />
                  <div className="absolute left-3/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#D4FF00] to-transparent" />
                </div>
                
                {/* Center brain/AI icon */}
                <div className="relative h-full flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-[#D4FF00] blur-2xl opacity-30" />
                    <Brain className="w-40 h-40 text-[#D4FF00] relative z-10" strokeWidth={1} />
                  </motion.div>
                  
                  {/* Floating icons */}
                  <motion.div
                    animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-8 right-8"
                  >
                    <Cpu className="w-10 h-10 text-[#D4FF00]/70" />
                  </motion.div>
                  
                  <motion.div
                    animate={{ y: [10, -10, 10], rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute bottom-8 left-8"
                  >
                    <Network className="w-10 h-10 text-[#D4FF00]/70" />
                  </motion.div>
                  
                  <motion.div
                    animate={{ y: [-5, 15, -5] }}
                    transition={{ duration: 3.5, repeat: Infinity }}
                    className="absolute top-12 left-12"
                  >
                    <Sparkles className="w-8 h-8 text-[#D4FF00]/60" />
                  </motion.div>
                  
                  <motion.div
                    animate={{ y: [5, -15, 5] }}
                    transition={{ duration: 4.5, repeat: Infinity }}
                    className="absolute bottom-12 right-12"
                  >
                    <Zap className="w-8 h-8 text-[#D4FF00]/60" />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-white relative inline-block group/title cursor-default">
                <span className="relative z-10 group-hover/title:text-transparent group-hover/title:bg-clip-text group-hover/title:bg-gradient-to-r group-hover/title:from-[#D4FF00] group-hover/title:to-white transition-all duration-500">AI & Full-Stack Developer</span>
                <span className="absolute -inset-2 bg-[#D4FF00]/0 group-hover/title:bg-[#D4FF00]/10 rounded-lg blur-lg transition-all duration-500" />
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                AI & Full-Stack Developer with hands-on experience building intelligent, production-grade web applications. 
                Specialized in MERN development, applied NLP, and real-time systems powered by Hugging Face, AWS SageMaker, and WebRTC.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                Proven ability to design scalable architectures that merge AI automation with interactive user experiences. 
                Currently pursuing B.Tech (CSE) at Kalinga Institute of Industrial Technology with a CGPA of 8.8.
              </p>
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  );
}
