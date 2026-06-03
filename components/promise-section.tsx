"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const promises = [
  "I will communicate better",
  "I will listen more carefully",
  "I will respect your feelings",
  "I will support your dreams",
  "I will love you every day",
];

export function PromiseSection() {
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
            My Promises to You
          </h2>
          <p className="text-muted-foreground">These are my commitments from the heart</p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {promises.map((promise, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-2xl p-6 flex items-center gap-4 cursor-default"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <p className="text-foreground font-medium">{promise}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
