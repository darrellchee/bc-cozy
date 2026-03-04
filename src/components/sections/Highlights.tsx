"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Star, Clock, CheckCircle, Building } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
    {
        title: "5-star mindset",
        description: "Every clean is treated like our first clean, ensuring consistent high quality.",
        icon: Star,
    },
    {
        title: "On-time & reliable",
        description: "We show up when we say we will. Your time is valuable to us.",
        icon: Clock,
    },
    {
        title: "Attention to detail",
        description: "We don't skip corners, we clean them. The little things matter.",
        icon: CheckCircle,
    },
    {
        title: "Homes + offices",
        description: "Equipped to handle both residential comfort and commercial standards.",
        icon: Building,
    },
];

function TiltCard({ feature, index }: { feature: typeof features[0]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            style={{ perspective: 1000 }}
        >
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="h-full"
            >
                <Card className="h-full relative overflow-hidden group bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:border-primary/50 transition-colors duration-500 rounded-3xl">
                    {/* Spotlight Effect */}
                    <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100" />
                    <CardContent className="p-8 flex flex-col items-start gap-4 h-full relative z-10">
                        <div className="p-3 rounded-2xl bg-primary/10 text-primary mb-2">
                            <feature.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold tracking-tight text-foreground">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}

export function Highlights() {
    return (
        <section id="process" className="py-24 bg-muted/30 relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">Why choose BC Cozy?</h2>
                    <p className="text-lg text-muted-foreground">
                        We bring a premium level of care to every space we enter.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <TiltCard key={feature.title} feature={feature} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
