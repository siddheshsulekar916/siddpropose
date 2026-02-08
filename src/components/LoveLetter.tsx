import { motion } from "framer-motion";

const LoveLetter = () => {
  const paragraphs = [
    "Dear Tanvi,",
    "They say the best things in life happen when you aren't looking for them. When we first met at the Prabhal event, love was the furthest thing from my mind. But looking back, I realize that fate had a different plan.",
    "I don't know the exact moment it happened, but slowly, the world started to look different through my eyes. I found myself unable to look away when you were near. Every conversation we had became the highlight of my day, and before I knew it, you weren't just someone I knew—you became the person I couldn't imagine my life without.",
    "It happened softly, then all at once. I've realized that I don't just like you; I am deeply, truly in love with you. In the past, you were my favorite surprise; in the present, you are my greatest joy; and for the future, I want you to be my forever. I promise to love you with all that I am, today and every day that follows.",
    "Tanvi, I'm finally putting my heart on the line: I love you. Will you make me the luckiest person alive and be mine?",
  ];

  return (
    <section className="relative py-24 md:py-32 bg-background">
      <div className="container max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-foreground mb-2">
            My Confession
          </h2>
          <div className="gold-divider w-32 mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-card rounded-lg p-8 md:p-12 shadow-xl border border-gold-light/30"
        >
          {/* Decorative corner accents */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold/40 rounded-tl-sm" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold/40 rounded-tr-sm" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold/40 rounded-bl-sm" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold/40 rounded-br-sm" />

          <div className="space-y-6">
            {paragraphs.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className={
                  i === 0
                    ? "font-script text-3xl md:text-4xl text-primary"
                    : i === paragraphs.length - 1
                    ? "font-display text-lg md:text-xl text-foreground italic font-medium leading-relaxed"
                    : "font-body text-lg md:text-xl text-foreground/85 leading-relaxed"
                }
              >
                {text}
              </motion.p>
            ))}

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="font-script text-2xl md:text-3xl text-primary text-right pt-4"
            >
              Forever yours ❤️
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LoveLetter;
