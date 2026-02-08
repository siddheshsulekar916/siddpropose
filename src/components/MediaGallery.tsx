import { motion } from "framer-motion";
import { useState } from "react";

// Import all image files from the videos folder
const imageFiles = [
  { id: 1, src: "videos/Screenshot 2026-02-08 105443.png", title: "Screenshot 1" },
  { id: 2, src: "videos/Screenshot 2026-02-08 105554.png", title: "Screenshot 2" },
  { id: 3, src: "videos/Screenshot 2026-02-08 105849.png", title: "Screenshot 3" },
  { id: 4, src: "videos/Screenshot 2026-02-08 105906.png", title: "Screenshot 4" },
  { id: 5, src: "videos/Screenshot 2026-02-08 105912.png", title: "Screenshot 5" },
  { id: 6, src: "videos/Screenshot 2026-02-08 105936.png", title: "Screenshot 6" },
];

const MediaGallery = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-pink-50 to-purple-50">
      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-foreground mb-4">
            Our Memories
          </h2>
          <p className="font-script text-gold text-xl md:text-2xl">
            Captured Moments
          </p>
          <div className="gold-divider w-32 mx-auto mt-6" />
        </motion.div>

        {/* Images Section */}
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-center text-foreground mb-10">
            Photo Memories
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {imageFiles.map((image) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: image.id * 0.1 }}
                className="overflow-hidden rounded-lg shadow-md group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-3 bg-white">
                  <h4 className="font-body text-sm text-foreground truncate">{image.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaGallery;