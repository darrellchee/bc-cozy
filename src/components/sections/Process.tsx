"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { ClipboardEdit, CalendarClock, Sparkles, Smile } from "lucide-react";

const steps = [
    {
        title: "1. Request a Quote",
        description: "Fill out our quick online form or give us a call to get a free estimate tailored to your space.",
        icon: ClipboardEdit,
    },
    {
        title: "2. Choose a Time",
        description: "We work around your schedule. Pick a day that suits you best for our reliable team to arrive.",
        icon: CalendarClock,
    },
    {
        title: "3. We Clean",
        description: "Our detail-focused cleaners get to work, giving your home or office a cozy-clean finish.",
        icon: Sparkles,
    },
    {
        title: "4. Enjoy",
        description: "Relax and enjoy your pristine space without the stress and hassle of doing it yourself.",
        icon: Smile,
    }
];

export function Process() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    return (
        <section id="process" className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl" ref={containerRef}>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">How It Works</h2>
                    <p className="text-lg text-muted-foreground w-full max-w-2xl mx-auto">
                        A simple, transparent process designed to give you back your time.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Animated Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-1 bg-muted rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary origin-left"
                            style={{ scaleX: scrollYProgress }}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.2 }}
                                viewport={{ once: true, margin: "-50px" }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-24 h-24 rounded-full bg-card border-4 border-background flex items-center justify-center mb-6 shadow-xl shadow-primary/5 transition-transform duration-500 group-hover:scale-110 group-hover:border-primary/20">
                                    <step.icon className="w-10 h-10 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
