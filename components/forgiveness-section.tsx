"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";

export function ForgivenessSection() {
  const [forgiven, setForgiven] = useState(false);

  const handleForgive = useCallback(() => {
    setForgiven(true);

    // Confetti burst
    const duration = 5000;
    const end = Date.now() + duration;

    const colors = ["#ec4899", "#f472b6", "#fb7185", "#fda4af", "#f9a8d4"];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();

    // Heart burst
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
      shapes: ["circle"],
      scalar: 1.5,
    });
  }, []);

  return (
    <section className="py-20 px-4 min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-3xl mx-auto text-center">
        <AnimatePresence mode="wait">
          {!forgiven ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                className="mb-8"
              >
                <Heart className="w-32 h-32 mx-auto text-primary fill-primary drop-shadow-lg" />
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-12">
                Will You Forgive Me?
              </h2>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleForgive}
                  className="px-10 py-4 bg-primary text-primary-foreground rounded-full text-xl font-medium shadow-lg animate-pulse-glow flex items-center gap-3 justify-center"
                >
                  Yes
                  <Heart className="w-6 h-6 fill-current" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleForgive}
                  className="px-10 py-4 bg-accent text-accent-foreground rounded-full text-xl font-medium shadow-lg hover:bg-primary hover:text-primary-foreground transition-colors flex items-center gap-3 justify-center"
                >
                  Definitely Yes
                  <Heart className="w-6 h-6 fill-current" />
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="thankyou"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="mb-8"
              >
                <span className="text-8xl">💕</span>
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-6">
                Thank You
              </h2>

              <p className="text-xl md:text-2xl text-primary font-serif italic mb-8">
                For Giving Us Another Chance
              </p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-muted-foreground text-lg"
              >
                I promise to cherish every moment with you forever ❤️
              </motion.p>

              {/* Floating hearts after forgiveness */}
              <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{
                      y: "100vh",
                      x: `${Math.random() * 100}%`,
                      opacity: 0.8,
                    }}
                    animate={{
                      y: "-20vh",
                      opacity: 0,
                    }}
                    transition={{
                      duration: 4 + Math.random() * 3,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                    className="absolute text-2xl"
                  >
                    {
                      ["❤️", "💕", "💗", "💖", "🌹"][
                        Math.floor(Math.random() * 5)
                      ]
                    }
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="pt-4 text-sm">
          Sorry there is no Option to say No, I just want to make sure you know
          how much I love you and how sorry I am. I hope this little website can
          show you how much you mean to me and how much I want to make things
          right. Please forgive me, my love.
        </div>
      </div>
    </section>
  );
}
