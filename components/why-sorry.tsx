"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const sorryReasons = [
  "I should have listened better",
  "I should have understood your feelings",
  "I should have communicated better",
  "I never wanted to hurt you",
  "I want to become better for us",
];

export function WhySorry() {
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            Why I&apos;m Sorry
          </h2>
          <p className="text-muted-foreground">Tap each card to see my reflection</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {sorryReasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, rotate: Math.random() * 6 - 3 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              onClick={() => setClickedIndex(clickedIndex === index ? null : index)}
              whileHover={{ scale: 1.05, rotate: 0 }}
              whileTap={{ scale: 0.95 }}
              className={`glass px-6 py-4 rounded-xl cursor-pointer transition-all duration-300 ${
                clickedIndex === index
                  ? "bg-primary/20 shadow-lg"
                  : "hover:bg-primary/10"
              }`}
            >
              <motion.p
                className="text-foreground font-medium text-center"
                animate={{
                  scale: clickedIndex === index ? [1, 1.05, 1] : 1,
                }}
              >
                {reason}
              </motion.p>
              {clickedIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 pt-3 border-t border-primary/20"
                >
                  <p className="text-sm text-muted-foreground italic">
                    I truly understand this now ❤️
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
