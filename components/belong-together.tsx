"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Heart, Star, Sparkles, Infinity } from "lucide-react";

const stats = [
  { icon: Heart, label: "Reasons I Love You", value: 1000, suffix: "+" },
  { icon: Star, label: "Memories Together", value: "∞", suffix: "" },
  { icon: Sparkles, label: "Hugs Reserved", value: "∞", suffix: "" },
  { icon: Infinity, label: "Future Dreams", value: "∞", suffix: "" },
];

function AnimatedCounter({
  value,
  suffix,
  isInView,
}: {
  value: number | string;
  suffix: string;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || typeof value !== "number") return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  if (typeof value === "string") {
    return (
      <span className="text-4xl md:text-5xl font-serif text-primary">
        {value}
      </span>
    );
  }

  return (
    <span className="text-4xl md:text-5xl font-serif text-primary">
      {count}
      {suffix}
    </span>
  );
}

export function BelongTogether() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-20 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            Why We Belong Together
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 text-center"
            >
              <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                isInView={isInView}
              />
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
