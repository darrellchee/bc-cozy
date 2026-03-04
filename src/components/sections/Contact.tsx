"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/siteConfig";

export function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorText, setErrorText] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorText("");

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name"),
            phone: formData.get("phone"),
            email: formData.get("email"),
            suburb: formData.get("suburb"),
            serviceType: formData.get("serviceType"),
            preferredDate: formData.get("preferredDate"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            setIsSuccess(true);
            // Reset after 5 seconds
            setTimeout(() => setIsSuccess(false), 5000);
            (e.target as HTMLFormElement).reset();
        } catch (err) {
            setErrorText("Something went wrong. Please try again or call us directly.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 bg-muted/30 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Column: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="flex flex-col justify-center"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
                            Ready for a cozy-clean home?
                        </h2>
                        <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-md">
                            Fill out the form to request a free quote, or reach out to us directly through phone or email. We aim to respond to all inquiries within 24 hours.
                        </p>

                        <div className="space-y-6">
                            <a
                                href={`tel:${siteConfig.contact.phone.replace(/\\s/g, "")}`}
                                className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-card border border-transparent hover:border-border/50 transition-all"
                            >
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Call us directly</p>
                                    <p className="text-xl font-bold text-foreground">{siteConfig.contact.phone}</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:${siteConfig.contact.email}`}
                                className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-card border border-transparent hover:border-border/50 transition-all"
                            >
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Email us</p>
                                    <p className="text-xl font-bold text-foreground">{siteConfig.contact.email}</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 group p-4 rounded-2xl">
                                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Service Area</p>
                                    <p className="text-foreground font-medium">{siteConfig.address.suburb}, {siteConfig.address.state} & Surroundings</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-card rounded-3xl p-8 shadow-xl border border-border/50 relative overflow-hidden"
                    >
                        <AnimatePresence mode="wait">
                            {isSuccess ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center bg-card z-10 p-8 text-center"
                                >
                                    <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-6 relative">
                                        <CheckCircle className="w-12 h-12 relative z-10" />
                                        {/* Subtle confetti / ripple effect */}
                                        <motion.div
                                            className="absolute inset-0 rounded-full border-4 border-primary"
                                            initial={{ scale: 0.8, opacity: 1 }}
                                            animate={{ scale: 2, opacity: 0 }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                        />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2 text-foreground">Quote Request Received!</h3>
                                    <p className="text-muted-foreground">
                                        Thank you for reaching out. We will get back to you shortly with an estimate.
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    onSubmit={handleSubmit}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="space-y-4"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-sm font-medium">Name *</label>
                                            <Input id="name" name="name" required placeholder="John Doe" className="bg-background" />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="phone" className="text-sm font-medium">Phone *</label>
                                            <Input id="phone" name="phone" type="tel" required placeholder="0400 000 000" className="bg-background" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-medium">Email *</label>
                                            <Input id="email" name="email" type="email" required placeholder="john@example.com" className="bg-background" />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="suburb" className="text-sm font-medium">Suburb *</label>
                                            <Input id="suburb" name="suburb" required placeholder="Beverly Hills" className="bg-background" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label htmlFor="serviceType" className="text-sm font-medium">Service Type</label>
                                            <select
                                                id="serviceType"
                                                name="serviceType"
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <option value="Regular">House Cleaning (Regular)</option>
                                                <option value="Deep">Deep / Spring Cleaning</option>
                                                <option value="End of Lease">End of Lease</option>
                                                <option value="Commercial">Commercial / Office</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="preferredDate" className="text-sm font-medium">Preferred Date/Time</label>
                                            <Input id="preferredDate" name="preferredDate" placeholder="e.g. Next Tuesday morning" className="bg-background" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium">Message Details</label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            placeholder="Please tell us a bit about your space (e.g. 2 bedrooms, 1 bathroom, need oven cleaned...)"
                                            className="min-h-[120px] bg-background resize-none"
                                        />
                                    </div>

                                    {errorText && (
                                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="text-destructive text-sm font-medium">
                                            {errorText}
                                        </motion.p>
                                    )}

                                    <Button
                                        type="submit"
                                        className="w-full h-14 text-lg mt-4 group relative overflow-hidden transition-all hover:bg-primary/90"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <span className="flex items-center gap-2">
                                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-5 h-5 border-2 border-background border-t-transparent rounded-full" />
                                                Sending...
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2 relative z-10 transition-transform group-hover:-translate-y-10">
                                                Get Your Free Quote
                                            </span>
                                        )}
                                        <div className="absolute inset-0 flex items-center justify-center gap-2 translate-y-10 group-hover:translate-y-0 transition-transform bg-primary z-0">
                                            Send Request <Send className="w-4 h-4" />
                                        </div>
                                    </Button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
