"use client";

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";

// Real image data for gallery
const galleryItems = [
    { id: 1, title: "Kitchen Reset", category: "Residential", image: "/gallery/luxury_kitchen copy.png" },
    { id: 2, title: "Bathroom Shine", category: "Deep Clean", image: "/gallery/bathroom copy.png" },
    { id: 3, title: "Living Room Comfort", category: "Residential", image: "/gallery/living-room copy.png" },
    { id: 4, title: "Luxury Living Setup", category: "Premium", image: "/gallery/luxury-livingroom copy.png" },
    { id: 5, title: "Bedroom Detail", category: "Residential", image: "/gallery/bedroom copy.png" },
    { id: 6, title: "Sparkling Finish", category: "After Clean", image: "/gallery/after copy.png" },
];

export function Gallery() {
    const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

    // Lock body scroll when modal is open
    if (typeof window !== "undefined") {
        if (selectedImage) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }

    return (
        <section id="gallery" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">See the Difference</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        A glimpse into the spaces we've transformed across Sydney’s south.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryItems.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer group shadow-sm bg-muted border border-border/50`}
                            onClick={() => setSelectedImage(item)}
                        >
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />

                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <span className="text-white/80 font-medium tracking-widest uppercase flex flex-col items-center gap-2">
                                    <ZoomIn className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-50 group-hover:scale-100" />
                                </span>
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-10">
                                <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground bg-primary rounded-full">
                                    {item.category}
                                </span>
                                <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-md">{item.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
                        onClick={() => setSelectedImage(null)}
                    >
                        {/* Modal Backdrop with Blur */}
                        <motion.div
                            className="absolute inset-0 bg-background/90 backdrop-blur-xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />

                        <motion.div
                            initial={{ scale: 0.9, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 20, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className={`relative w-full max-w-5xl aspect-[4/3] md:aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black border border-border/20 flex flex-col`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/50 text-foreground hover:bg-background transition-colors backdrop-blur-md"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="absolute inset-0">
                                <Image
                                    src={selectedImage.image}
                                    alt={selectedImage.title}
                                    fill
                                    className="object-contain" // Use contain for modal so we see full image
                                    sizes="100vw"
                                />
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none">
                                <span className="inline-block px-3 py-1 mb-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground bg-primary rounded-full">
                                    {selectedImage.category}
                                </span>
                                <h3 className="text-3xl font-bold text-white tracking-tight max-w-2xl">{selectedImage.title}</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
