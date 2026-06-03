"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create a simple romantic melody using Web Audio API
    const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
    if (!AudioContext) return;

    const audioContext = new AudioContext();

    const playNote = (frequency: number, startTime: number, duration: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.1, startTime + 0.1);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration);

      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };

    // Simple romantic melody
    const melody = [
      { note: 523.25, duration: 0.5 }, // C5
      { note: 659.25, duration: 0.5 }, // E5
      { note: 783.99, duration: 0.5 }, // G5
      { note: 659.25, duration: 0.5 }, // E5
      { note: 523.25, duration: 1 },   // C5
    ];

    let intervalId: NodeJS.Timeout | null = null;

    if (isPlaying) {
      audioContext.resume();
      const playMelody = () => {
        let time = audioContext.currentTime;
        melody.forEach(({ note, duration }) => {
          playNote(note, time, duration);
          time += duration * 0.8;
        });
      };
      playMelody();
      intervalId = setInterval(playMelody, 3000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      audioContext.close();
    };
  }, [isPlaying]);

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2 }}
      onClick={() => setIsPlaying(!isPlaying)}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
    >
      <audio ref={audioRef} loop />
      {isPlaying ? (
        <Volume2 className="w-6 h-6" />
      ) : (
        <VolumeX className="w-6 h-6" />
      )}
    </motion.button>
  );
}
