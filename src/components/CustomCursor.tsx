import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-[#D4FF00] rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovering ? 0.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      />
      
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-[#D4FF00] rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 20,
          mass: 0.8,
        }}
      />

      {/* Grid trail effect */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 30,
          y: mousePosition.y - 30,
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 1,
        }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60" className="opacity-30">
          {/* Grid lines */}
          <line x1="0" y1="20" x2="60" y2="20" stroke="#D4FF00" strokeWidth="0.5" />
          <line x1="0" y1="40" x2="60" y2="40" stroke="#D4FF00" strokeWidth="0.5" />
          <line x1="20" y1="0" x2="20" y2="60" stroke="#D4FF00" strokeWidth="0.5" />
          <line x1="40" y1="0" x2="40" y2="60" stroke="#D4FF00" strokeWidth="0.5" />
          {/* Corner markers */}
          <rect x="0" y="0" width="4" height="4" fill="#D4FF00" opacity="0.5" />
          <rect x="56" y="0" width="4" height="4" fill="#D4FF00" opacity="0.5" />
          <rect x="0" y="56" width="4" height="4" fill="#D4FF00" opacity="0.5" />
          <rect x="56" y="56" width="4" height="4" fill="#D4FF00" opacity="0.5" />
        </svg>
      </motion.div>
    </>
  );
}
