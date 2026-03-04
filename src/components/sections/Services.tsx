"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const services = [
    {
        title: "House Cleaning",
        description: "Regular cleaning to keep your home fresh, tidy, and cozy all year round.",
        isPopular: true,
    },
    {
        title: "Deep / Spring Cleaning",
        description: "A thorough, top-to-bottom scrub down for a complete reset of your space.",
        isPopular: false,
    },
    {
        title: "End of Lease",
        description: "Detailed cleaning to help ensure you get your bond back. Available on request.",
        isPopular: false,
    },
    {
        title: "Commercial & Office",
        description: "Reliable cleaning for workspaces, shops, and offices in the southern suburbs.",
        isPopular: false,
    },
];

const addOns = [
    "Oven cleaning",
    "Interior windows",
    "Carpet & upholstery (on request)",
    "Inside cabinets",
];

export function Services() {
    return (
        <section id="services" className="py-24 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Left Column: Heading & Add-ons */}
                    <div className="lg:w-1/3 flex flex-col justify-between">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
                                Our Cleaning Services
                            </h2>
                            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                                From cozy apartments to bustling offices, we tailor our approach to meet your specific needs.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="bg-primary/5 rounded-3xl p-8 border border-primary/10"
                        >
                            <h3 className="text-xl font-semibold mb-4 text-foreground">Add-on Services</h3>
                            <ul className="space-y-3">
                                {addOns.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <div className="bg-primary/20 p-1 rounded-full text-primary">
                                            <Check className="w-4 h-4" />
                                        </div>
                                        <span className="text-muted-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Right Column: Grid */}
                    <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {services.map((service, idx) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className={`relative group rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${service.isPopular
                                        ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                                        : "bg-card border border-border/50 hover:shadow-lg hover:border-primary/30"
                                    }`}
                            >
                                {service.isPopular && (
                                    <div className="absolute top-0 right-8 -translate-y-1/2 bg-background text-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className={`text-2xl font-bold mb-4 ${service.isPopular ? "text-primary-foreground" : "text-foreground"}`}>
                                    {service.title}
                                </h3>
                                <p className={`${service.isPopular ? "text-primary-foreground/90" : "text-muted-foreground"} leading-relaxed`}>
                                    {service.description}
                                </p>

                                <div className="mt-8">
                                    <span className={`inline-flex items-center text-sm font-semibold transition-colors group-hover:underline ${service.isPopular ? "text-primary-foreground" : "text-primary"
                                        }`}>
                                        Request a quote &rarr;
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
