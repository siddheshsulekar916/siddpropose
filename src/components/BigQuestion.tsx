import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import questionBg from "@/assets/question-bg.jpg";

const BigQuestion = () => {
  const [answered, setAnswered] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const fireConfetti = () => {
    const duration = 4000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#d4768a", "#c9a96e", "#f0d5dc", "#e8c87a"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#d4768a", "#c9a96e", "#f0d5dc", "#e8c87a"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  const handleYes = () => {
    setAnswered(true);
    fireConfetti();
  };

  const handleNoHover = useCallback(() => {
    const x = (Math.random() - 0.5) * 250;
    const y = (Math.random() - 0.5) * 150;
    setNoPos({ x, y });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${questionBg})` }}
      />
      <div className="absolute inset-0 bg-background/70" />

      <div ref={containerRef} className="relative z-10 text-center px-6 max-w-2xl">
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Heart className="w-12 h-12 text-primary mx-auto mb-6 animate-heartbeat" />
              <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
                Tanvi, will you be{" "}
                <span className="text-primary italic">mine</span>?
              </h2>
              <div className="gold-divider w-32 mx-auto my-8" />

              <div className="flex items-center justify-center gap-8 mt-12 relative">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  className="px-12 py-4 bg-primary text-primary-foreground font-display text-xl md:text-2xl font-semibold rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  Yes! ❤️
                </motion.button>

                <motion.button
                  animate={{ x: noPos.x, y: noPos.y }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  className="px-8 py-4 bg-muted text-muted-foreground font-display text-lg rounded-full border border-border"
                >
                  No
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="space-y-6"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-6xl md:text-8xl"
              >
                ❤️
              </motion.div>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground">
                You just made me the{" "}
                <span className="text-primary italic">happiest</span> person in
                the world!
              </h2>
              <p className="font-script text-2xl md:text-3xl text-gold mt-4">
                I love you, Tanvi
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BigQuestion;
