"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const letterLines = [
  "My Dearest Love,",
  "",
  "I know I made mistakes.",
  "I know I hurt your feelings.",
  "If I could go back and change things, I would.",
  "",
  "You mean more to me than words can ever express.",
  "Every day with you is a blessing.",
  "Your smile is my sunshine,",
  "Your laughter is my favorite melody.",
  "",
  "I am truly sorry for causing you pain.",
  "I never meant to hurt you.",
  "You deserve nothing but happiness,",
  "and I want to be the one who gives that to you.",
  "",
  "I hope we can create more beautiful memories together.",
  "I promise to do better, to be better,",
  "because you deserve the best version of me.",
  "",
  "Forever Yours,",
  "With all my love ❤️",
];

export function LoveLetter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            A Letter From My Heart
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Paper texture effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 rounded-lg transform rotate-1" />
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 rounded-lg transform -rotate-1" />

          <div className="relative bg-gradient-to-br from-cream via-amber-50 to-orange-50 p-8 md:p-12 rounded-lg shadow-xl">
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 text-2xl opacity-30">🌹</div>
            <div className="absolute top-4 right-4 text-2xl opacity-30">🌹</div>
            <div className="absolute bottom-4 left-4 text-2xl opacity-30">💕</div>
            <div className="absolute bottom-4 right-4 text-2xl opacity-30">💕</div>

            <div className="font-serif text-foreground/90 leading-loose">
              {letterLines.map((line, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className={`${
                    line === "" ? "h-4" : ""
                  } ${
                    index === 0 ? "text-xl italic mb-2" : ""
                  } ${
                    line.includes("Forever") || line.includes("With all")
                      ? "text-right italic"
                      : ""
                  }`}
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
