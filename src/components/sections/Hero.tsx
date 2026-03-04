"use client";

import { motion, Variants } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Star, Clock, Sparkles, Home } from "lucide-react";

const trustBadges = [
    { icon: Clock, text: "Flexible scheduling" },
    { icon: Sparkles, text: "Detail-focused" },
    { icon: Home, text: "Residential & commercial" },
    { icon: Star, text: "5-Star service" }, // Swapped eco-friendly out for simpler icon or keep but Star is recognizable 
];

// Staggered word animation
const headlineText = "A cozy-clean finish for homes & businesses across Sydney’s south.";
const words = headlineText.split(" ");

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
};

const wordVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { type: "spring", damping: 12, stiffness: 200 },
    },
};

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Background blobs */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-[20%] -left-[10%] w-[50%] h-[70%] rounded-full bg-primary/10 blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.5, 1],
                        x: [0, -50, 0],
                        y: [0, 50, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                    className="absolute top-[20%] -right-[10%] w-[60%] h-[80%] rounded-full bg-primary/10 blur-[120px]"
                />
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                {/* Top badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-8"
                >
                    <Badge variant="secondary" className="px-4 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors border-0">
                        {siteConfig.description.split(" • ")[1]}
                    </Badge>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl mb-6 leading-[1.1]"
                >
                    {words.map((word, index) => (
                        <motion.span
                            key={index}
                            variants={wordVariants}
                            className="inline-block mr-[0.25em]"
                        >
                            {word}
                        </motion.span>
                    ))}
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-10"
                >
                    {siteConfig.description.split(" • ")[0]} • {siteConfig.description.split(" • ")[2]}
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center gap-4 mb-16 w-full justify-center"
                >
                    <Button
                        asChild
                        size="lg"
                        className="w-full sm:w-auto text-lg h-14 px-8 rounded-2xl group transition-all hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
                    >
                        <Link href="#contact">
                            {siteConfig.cta.primary}
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="w-full sm:w-auto text-lg h-14 px-8 rounded-2xl border-2 hover:bg-primary/5"
                    >
                        <Link href={`tel:${siteConfig.contact.phone.replace(/\\s/g, "")}`}>
                            {siteConfig.cta.secondary}
                        </Link>
                    </Button>
                </motion.div>

                {/* Trust Badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl opacity-80"
                >
                    {trustBadges.map((badge, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <badge.icon className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-medium text-foreground">{badge.text}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
