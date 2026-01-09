import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Terminal, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,255,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(212,255,0,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left side - Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block"
          >
            <span className="text-[#D4FF00] text-sm font-mono tracking-wider">
              &lt;developer /&gt;
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none"
          >
            <motion.span 
              className="text-white inline-block relative group"
              whileHover={{ scale: 1.02 }}
            >
              <span className="relative z-10 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:via-[#D4FF00] hover:to-white transition-all duration-500">AKSHIT</span>
              <span className="absolute inset-0 bg-[#D4FF00]/0 group-hover:bg-[#D4FF00]/10 blur-xl transition-all duration-500" />
              <span className="absolute -inset-1 bg-gradient-to-r from-transparent via-[#D4FF00]/20 to-transparent opacity-0 group-hover:opacity-100 blur-sm transition-all duration-500" />
            </motion.span>
            <br />
            <motion.span 
              className="text-[#D4FF00] inline-block relative group"
              whileHover={{ scale: 1.02 }}
            >
              <span className="relative z-10 transition-all duration-500 group-hover:drop-shadow-[0_0_25px_rgba(212,255,0,0.8)] group-hover:text-shadow-[0_0_30px_rgba(212,255,0,1)]">THAKUR</span>
              <span className="absolute inset-0 bg-[#D4FF00]/0 group-hover:bg-[#D4FF00]/20 blur-2xl transition-all duration-500" />
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-4"
          >
            <div className="h-[2px] w-12 bg-gradient-to-r from-[#D4FF00] to-transparent" />
            <p className="text-xl text-gray-400 font-light">AI & Full-Stack Developer</p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-300 text-lg leading-relaxed max-w-lg"
          >
            AI & Full-Stack Developer with hands-on experience building intelligent, production-grade web applications. 
            Specialized in MERN development, applied NLP, and real-time systems powered by Hugging Face, AWS SageMaker, and WebRTC.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="bg-[#D4FF00] text-black hover:bg-[#D4FF00]/90 font-semibold px-8 transition-all hover:shadow-[0_0_20px_rgba(212,255,0,0.5)]"
            >
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#D4FF00] text-[#D4FF00] hover:bg-[#D4FF00]/10 font-semibold px-8"
              onClick={() => window.open("#", "_blank")}
            >
              Download Resume
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 pt-6"
          >
            <a
              href="https://github.com/thxkursaabz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#D4FF00] transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/akshitthakurat/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#D4FF00] transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:thxkursaabz@gmail.com"
              className="text-gray-400 hover:text-[#D4FF00] transition-colors"
            >
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right side - Aesthetic geometric design */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative hidden md:flex items-center justify-center"
        >
          <div className="relative w-full max-w-md aspect-square">
            {/* Glowing orb background */}
            <div className="absolute inset-0 bg-[#D4FF00]/20 rounded-full blur-[100px]" />
            
            {/* Outer rotating hexagon */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0"
              style={{
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                border: "2px solid rgba(212, 255, 0, 0.3)",
              }}
            />
            
            {/* Middle rotating square */}
            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-12 border-2 border-[#D4FF00]/40 rounded-lg"
            />
            
            {/* Inner pulsing circle */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-20 border-2 border-[#D4FF00]/30 rounded-full"
            />

            {/* Center content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{
                  y: [-10, 10, -10],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                {/* Terminal icon with glow */}
                <div className="relative">
                  <div className="absolute inset-0 bg-[#D4FF00] blur-xl opacity-50" />
                  <Terminal className="w-32 h-32 text-[#D4FF00] relative z-10" strokeWidth={1.5} />
                </div>
                
                {/* Floating sparkles */}
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-4 -right-4"
                >
                  <Sparkles className="w-8 h-8 text-[#D4FF00]" />
                </motion.div>
                
                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -bottom-4 -left-4"
                >
                  <Sparkles className="w-6 h-6 text-[#D4FF00]" />
                </motion.div>
              </motion.div>
            </div>

            {/* Orbiting dots */}
            {[0, 120, 240].map((angle, i) => (
              <motion.div
                key={i}
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 15 + i * 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <div
                  className="absolute w-3 h-3 bg-[#D4FF00] rounded-full shadow-[0_0_10px_rgba(212,255,0,0.8)]"
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${angle}deg) translateX(150px) translateY(-50%)`,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#D4FF00]/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-[#D4FF00] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}