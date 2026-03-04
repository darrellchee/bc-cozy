"use client";

import { motion } from "framer-motion";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "What's included in a standard clean?",
        answer: "Our standard clean covers dusting all surfaces, vacuuming and mopping floors, cleaning mirrors, wiping down kitchen counters and appliance exteriors, and a thorough sanitation of bathrooms including toilets, showers, and sinks.",
    },
    {
        question: "Do you bring your own supplies?",
        answer: "Yes, we bring all necessary cleaning supplies and equipment. If you have specific products you'd prefer us to use, just let us know and we'll happily accommodate your request.",
    },
    {
        question: "Can I book recurring cleans?",
        answer: "Absolutely! We offer weekly, fortnightly, and monthly recurring schedules at a discounted rate compared to one-off cleans.",
    },
    {
        question: "How do quotes work?",
        answer: "You can reach out via our contact form or give us a call. Once we understand the size of your space and the type of clean you need, we'll provide a transparent, no-obligation quote.",
    },
    {
        question: "What areas do you cover?",
        answer: "We primarily service the southern suburbs of Sydney, including Beverly Hills, Hurstville, Kingsgrove, Mortdale, Oatley, and surrounding areas. Contact us to see if we service your specific location.",
    },
    {
        question: "What is your cancellation or reschedule policy?",
        answer: "We understand that plans change. We ask for at least 24 hours notice if you need to cancel or reschedule your clean, otherwise a cancellation fee may apply.",
    },
];

export function FAQ() {
    return (
        <section id="faq" className="py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">Frequently Asked Questions</h2>
                    <p className="text-lg text-muted-foreground">
                        Everything you need to know about our services.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {faqs.map((faq, idx) => (
                            <AccordionItem
                                key={idx}
                                value={`item-${idx}`}
                                className="bg-card border-border/50 px-6 rounded-2xl overflow-hidden data-[state=open]:border-primary/50 transition-colors"
                            >
                                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary py-6">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-base">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>

            </div>
        </section>
    );
}
