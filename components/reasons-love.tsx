"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const reasons = [
  {
    emoji: "😊",
    title: "Your Smile",
    back: "Your smile lights up my entire world. Every time you smile, I fall in love all over again.",
  },
  {
    emoji: "❤️",
    title: "Your Kind Heart",
    back: "Your kindness and compassion inspire me every day. You make the world a better place.",
  },
  {
    emoji: "🤗",
    title: "Your Support",
    back: "You&apos;ve always believed in me, even when I didn&apos;t believe in myself. Thank you for being my rock.",
  },
  {
    emoji: "✨",
    title: "Your Beautiful Soul",
    back: "Your inner beauty shines brighter than any star. I&apos;m blessed to know the real you.",
  },
  {
    emoji: "😘",
    title: "Your Cute Mood Swings",
    back: "Even when you&apos;re mad at me, you&apos;re the most adorable person. I can&apos;t help but smile.",
  },
  {
    emoji: "💕",
    title: "Everything About You",
    back: "Every little thing about you makes me love you more. You are perfect to me.",
  },
];

function FlipCard({
  reason,
  index,
}: {
  reason: (typeof reasons)[0];
  index: number;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="perspective-1000"
    >
      <motion.div
        className="relative w-full h-48 cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        onHoverStart={() => setIsFlipped(true)}
        onHoverEnd={() => setIsFlipped(false)}
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 glass rounded-2xl flex flex-col items-center justify-center gap-3 backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="text-5xl">{reason.emoji}</span>
          <h3 className="text-lg font-medium text-foreground">
            {reason.title}
          </h3>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 glass rounded-2xl flex items-center justify-center p-6 backface-hidden bg-primary/10"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p className="text-center text-foreground/80 font-serif italic text-sm leading-relaxed">
            {reason.back}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ReasonsLove() {
  return (
    <section id="reasons-love" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            Reasons Why I Love You
          </h2>
          <p className="text-muted-foreground">
            Tap or hover to reveal my heart
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <FlipCard key={index} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
