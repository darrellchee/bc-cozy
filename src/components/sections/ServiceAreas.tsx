"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { MapPin } from "lucide-react";

const suburbs = [
    "Beverly Hills",
    "Hurstville",
    "Kingsgrove",
    "Mortdale",
    "Oatley",
    "Penshurst",
    "Peakhurst",
    "Riverwood",
    "Narwee",
    "Lugarno",
];

export function ServiceAreas() {
    const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(
        siteConfig.address.full
    )}`;

    // Note: Embedding an iframe directly via a string query typically requires a Google Maps API key using the /embed/v1/place API.
    // We can use a free, keyless alternative for the MVP iframe which just points to google.com/maps with the query string.
    const freeMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
        siteConfig.address.full
    )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
                            Areas We Cover
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            Based in {siteConfig.address.suburb}, we proudly offer our premium cleaning services to homes and businesses across the southern suburbs of Sydney.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {suburbs.map((suburb) => (
                                <div
                                    key={suburb}
                                    className="flex items-center gap-2 bg-background border border-border px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-primary hover:text-primary transition-colors cursor-default"
                                >
                                    <MapPin className="w-4 h-4" />
                                    {suburb}
                                </div>
                            ))}
                            <div className="flex items-center gap-2 bg-primary/5 text-primary border border-primary/20 px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                                + Surrounding areas
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2 w-full h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-muted"
                    >
                        <iframe
                            title="Service Area Map"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                            src={freeMapUrl}
                            className="grayscale-[30%] contrast-[1.1] filter transition-all hover:filter-none"
                        ></iframe>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
