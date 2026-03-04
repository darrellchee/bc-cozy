"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Placeholder testimonials
// Note: Replace with real Google/Facebook reviews
const testimonials = [
    {
        id: 1,
        name: "Sarah T.",
        suburb: "Beverly Hills",
        text: "BC Cozy completely transformed my apartment. The attention to detail was incredible, and they even got stains out of the carpet I thought were permanent. Highly recommend!",
        rating: 5,
    },
    {
        id: 2,
        name: "Mark J.",
        suburb: "Hurstville",
        text: "Reliable, on time, and completely trustworthy. They handle the cleaning for our small office every week and it's always spotless when we come in on Monday mornings.",
        rating: 5,
    },
    {
        id: 3,
        name: "Emily L.",
        suburb: "Oatley",
        text: "I booked them for an end of lease clean and the real estate agent was thoroughly impressed. Got my full bond back without a single issue. The team was lovely too.",
        rating: 5,
    },
];

export function Reviews() {
    return (
        <section id="reviews" className="py-24 relative overflow-hidden bg-background">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">What Our Clients Say</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what your neighbors in the southern suburbs have to say.
                    </p>
                    <p className="text-sm font-medium text-primary mt-4 py-1 px-3 bg-primary/10 inline-block rounded-full">
                        Replace with real Google/Facebook reviews
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full bg-card border-border/50 hover:border-primary/20 transition-colors rounded-3xl relative">
                                <CardContent className="p-8 pb-10">
                                    <Quote className="w-10 h-10 text-primary/20 mb-6" />

                                    <div className="flex gap-1 mb-6">
                                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                                        ))}
                                    </div>

                                    <p className="text-muted-foreground leading-relaxed italic mb-8 relative z-10">
                                        "{testimonial.text}"
                                    </p>

                                    <div className="mt-auto absolute bottom-8 left-8">
                                        <p className="font-bold text-foreground">{testimonial.name}</p>
                                        <p className="text-sm text-foreground/60">{testimonial.suburb}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
