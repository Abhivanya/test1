"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
}

const colors = ["#ec4899", "#f472b6", "#fb7185", "#fda4af", "#f9a8d4"];

export function HeartGarden() {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  const createHeart = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHearts: HeartParticle[] = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 50,
      y: y + (Math.random() - 0.5) * 50,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 20 + Math.random() * 30,
      rotation: Math.random() * 360,
    }));

    setHearts((prev) => [...prev, ...newHearts]);

    // Remove hearts after animation
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.find((nh) => nh.id === h.id)));
    }, 2000);
  }, []);

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            Heart Garden
          </h2>
          <p className="text-muted-foreground">Click anywhere to plant hearts of love</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          onClick={createHeart}
          className="relative h-80 glass rounded-3xl cursor-pointer overflow-hidden flex items-center justify-center"
        >
          {/* Background sparkles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-sparkle text-xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              ✨
            </div>
          ))}

          <p className="text-muted-foreground text-lg pointer-events-none z-10">
            💕 Tap to spread love 💕
          </p>

          <AnimatePresence>
            {hearts.map((heart) => (
              <motion.div
                key={heart.id}
                initial={{
                  x: heart.x,
                  y: heart.y,
                  scale: 0,
                  opacity: 1,
                  rotate: heart.rotation,
                }}
                animate={{
                  y: heart.y - 100,
                  scale: 1,
                  opacity: 0,
                  rotate: heart.rotation + 180,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  fontSize: heart.size,
                  color: heart.color,
                  left: 0,
                  top: 0,
                  pointerEvents: "none",
                }}
              >
                ❤️
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
