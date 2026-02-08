import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToNext = () => {
    document.getElementById("origin-story")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/40" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-center px-6 max-w-3xl"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-script text-gold text-2xl md:text-3xl mb-4"
        >
          A letter written from the heart
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-tight mb-8"
        >
          Tanvi, I have something{" "}
          <span className="italic text-primary">important</span> to tell you...
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="gold-divider w-48 mx-auto mb-8" />
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          onClick={scrollToNext}
          className="group flex flex-col items-center gap-2 mx-auto text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <span className="font-body text-lg tracking-widest uppercase">
            Scroll to Begin
          </span>
          <ChevronDown className="w-6 h-6 animate-float" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
