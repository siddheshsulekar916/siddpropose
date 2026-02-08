import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const OriginStory = () => {
  return (
    <section
      id="origin-story"
      className="relative py-24 md:py-32 bg-romantic-gradient"
    >
      <div className="container max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Heart className="w-8 h-8 text-primary mx-auto mb-4 animate-heartbeat" />
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-foreground mb-4">
            Where It All Started
          </h2>
          <p className="font-script text-gold text-xl md:text-2xl">
            The Prabhal Event
          </p>
          <div className="gold-divider w-32 mx-auto mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 text-center"
        >
          <p className="font-body text-lg md:text-xl text-foreground/90 leading-relaxed">
            They say the best things in life happen when you aren't looking for them.
            When we first met at the Prabhal event, love was the furthest thing from my mind.
          </p>
          <p className="font-body text-lg md:text-xl text-foreground/90 leading-relaxed">
            But looking back, I realize that{" "}
            <span className="font-display italic text-primary font-medium">
              fate had a different plan
            </span>.
          </p>
          <p className="font-body text-lg md:text-xl text-foreground/90 leading-relaxed">
            I don't know the exact moment it happened, but slowly, the world started
            to look different through my eyes. I found myself unable to look away
            when you were near. Every conversation we had became the highlight of my
            day.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OriginStory;
