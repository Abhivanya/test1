"use client";

import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Laugh,
  Calendar,
  Star,
  Sparkles,
} from "lucide-react";

const memories = [
  {
    icon: MessageCircle,
    title: "First Conversation",
    description:
      "The moment our hearts first connected through words. I knew something special was beginning.",
    color: "bg-pink-100",
  },
  {
    icon: Laugh,
    title: "First Laugh Together",
    description:
      "Your laugh became my favorite sound in the entire world. Pure joy.",
    color: "bg-lavender",
  },
  {
    icon: Calendar,
    title: "First Meet",
    description:
      "Nervous hearts, excited smiles, and the beginning of our beautiful story.",
    color: "bg-rose-100",
  },
  {
    icon: Star,
    title: "Special Memories",
    description:
      "Every moment with you becomes a treasure I hold close to my heart.",
    color: "bg-amber-50",
  },
  {
    icon: Heart,
    title: "Fun Moments",
    description:
      "All the laughter, adventures, and silly times that made us, us.",
    color: "bg-pink-50",
  },
  {
    icon: Sparkles,
    title: "Future Dreams",
    description:
      "A lifetime of love, adventures, and happiness awaits us together.",
    color: "bg-purple-50",
  },
];

export function MemoryTimeline() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            Our Memory Timeline
          </h2>
          <p className="text-muted-foreground">
            Every moment with you is precious
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 transform md:-translate-x-1/2" />

          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 z-10 shadow-lg" />

              {/* Content */}
              <div
                className={`ml-12 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`${memory.color} p-6 rounded-2xl shadow-sm`}
                >
                  <div
                    className={`flex items-center gap-3 mb-3 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    <memory.icon className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-medium text-foreground">
                      {memory.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {memory.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
