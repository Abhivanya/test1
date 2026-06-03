"use client";

import { motion } from "framer-motion";
import { Plane, Heart, PartyPopper, Target, Sparkles } from "lucide-react";

const dreams = [
  {
    icon: Heart,
    title: "Future Dates",
    description: "Endless romantic dinners, sunsets, and adventures together",
  },
  {
    icon: Plane,
    title: "Traveling Together",
    description: "Exploring the world hand in hand, creating memories everywhere",
  },
  {
    icon: PartyPopper,
    title: "Celebrations",
    description: "Every birthday, anniversary, and special moment together",
  },
  {
    icon: Target,
    title: "Life Goals",
    description: "Building our dreams together, supporting each other always",
  },
  {
    icon: Sparkles,
    title: "Forever Memories",
    description: "A lifetime of love, laughter, and happiness awaits us",
  },
];

export function FutureTogether() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            Our Future Together
          </h2>
          <p className="text-muted-foreground">Dreams we&apos;ll make come true</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dreams.map((dream, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass rounded-2xl p-6 h-full transition-all duration-300 group-hover:bg-primary/10">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <dream.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-medium text-foreground mb-2">
                  {dream.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {dream.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
