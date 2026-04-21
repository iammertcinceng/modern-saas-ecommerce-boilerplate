"use client";

import { motion } from "framer-motion";

interface Sphere3DProps {
  size?: number;
  pulse?: boolean;
  onClick?: () => void;
}

export function Sphere3D({ size = 220, pulse = false, onClick }: Sphere3DProps) {
  return (
    <motion.button
      onClick={onClick}
      className="rounded-full focus:outline-none cursor-pointer"
      initial={{ scale: 0.95, opacity: 0.9 }}
      animate={{ scale: pulse ? [1, 1.06, 1] : 1, opacity: 1 }}
      transition={{ duration: pulse ? 2 : 0.5, repeat: pulse ? Infinity : 0 }}
      style={{ width: size, height: size }}
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background:
            "radial-gradient(60% 60% at 35% 30%, rgba(255,230,200,0.95), rgba(255,120,0,0.7) 60%, rgba(255,255,255,0.6) 100%)",
          boxShadow:
            "0 20px 50px rgba(255,120,0,0.2), inset 0 -10px 30px rgba(255,255,255,0.6), inset 0 10px 30px rgba(255,120,0,0.25)",
          filter: "saturate(1.1) blur(0.1px)",
        }}
      />
    </motion.button>
  );
}
