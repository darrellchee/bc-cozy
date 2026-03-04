import Link from "next/link";
import { Facebook, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Footer() {
    return (
        <footer className="bg-background border-t border-border/50 pt-16 pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

                    <div className="md:col-span-1">
                        <Link href="/" className="text-2xl font-bold tracking-tight text-primary mb-4 inline-block">
                            {siteConfig.shortName}
                        </Link>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            Premium cleaning services for homes and businesses across the southern suburbs of Sydney. Reliable, detailed, and cozy.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href={siteConfig.contact.facebook}
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                                <Facebook className="w-5 h-5" />
                                <span className="sr-only">Facebook</span>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Services</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="#services" className="hover:text-primary transition-colors">House Cleaning</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">Deep / Spring Cleaning</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">End of Lease Clean</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">Commercial Cleaning</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">Add-on Services</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Company</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="#process" className="hover:text-primary transition-colors">How it Works</Link></li>
                            <li><Link href="#gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
                            <li><Link href="#reviews" className="hover:text-primary transition-colors">Reviews</Link></li>
                            <li><Link href="#faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                            <li><Link href="#contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Contact Info</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>{siteConfig.address.full}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <a href={`tel:${siteConfig.contact.phone.replace(/\\s/g, "")}`} className="hover:text-primary transition-colors">
                                    {siteConfig.contact.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-primary transition-colors">
                                    {siteConfig.contact.email}
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
