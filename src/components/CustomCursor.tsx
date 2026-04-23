"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);

  const springConfig = { damping: 25, stiffness: 250 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement;
      if (target) {
        setIsHovering(
          !!target.closest("button") || 
          !!target.closest("a") || 
          !!target.closest(".hover-trigger") ||
          window.getComputedStyle(target).cursor === "pointer"
        );
      }
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <div 
      className="fixed top-0 left-0 w-full h-full" 
      style={{ zIndex: 100000, pointerEvents: 'none' }}
    >
      {/* Outer Circle Ring */}
      <motion.div
        className="absolute rounded-full"
        animate={{
          width: isHovering ? 60 : 40,
          height: isHovering ? 60 : 40,
          opacity: isHovering ? 0.3 : 0.6,
        }}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          left: 0,
          top: 0,
          translateX: "-50%",
          translateY: "-50%",
          border: "1.5px solid #00ff88",
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      />
      
      {/* Inner Green Dot - Solid core */}
      <motion.div
        className="absolute rounded-full"
        animate={{
          scale: isHovering ? 2.5 : 1,
        }}
        style={{
          x: cursorX,
          y: cursorY,
          left: 0,
          top: 0,
          width: 8,
          height: 8,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "#00ff88",
          boxShadow: "0 0 10px #00ff88, 0 0 20px rgba(0, 255, 136, 0.5)",
        }}
      />

      {/* Trailing Glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          left: 0,
          top: 0,
          width: 24,
          height: 24,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "rgba(0, 255, 136, 0.15)",
          filter: "blur(12px)",
        }}
      />
    </div>
  );
}



