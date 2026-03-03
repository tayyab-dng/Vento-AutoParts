import Link from 'next/link';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand Column */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">AutoParts<span className="text-blue-500">Pro</span></h3>
                        <p className="text-sm leading-relaxed mb-4">
                            Your trusted source for premium quality auto parts. We provide OEM and aftermarket components for all major vehicle makes and models.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="hover:text-white transition-colors"><Facebook size={20} /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Twitter size={20} /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Instagram size={20} /></Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                            <li><Link href="/catalog" className="hover:text-blue-400 transition-colors">Browse Catalog</Link></li>
                            <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact Support</Link></li>
                            <li><Link href="/vin-decoder" className="hover:text-blue-400 transition-colors">VIN Decoder</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Customer Service</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/shipping" className="hover:text-blue-400 transition-colors">Shipping Policy</Link></li>
                            <li><Link href="/returns" className="hover:text-blue-400 transition-colors">Returns & Exchanges</Link></li>
                            <li><Link href="/warranty" className="hover:text-blue-400 transition-colors">Warranty Information</Link></li>
                            <li><Link href="/faq" className="hover:text-blue-400 transition-colors">FAQs</Link></li>
                            <li><Link href="/track-order" className="hover:text-blue-400 transition-colors">Track Your Order</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="mt-0.5 text-blue-500 shrink-0" />
                                <span>123 Auto Lane, Motor City<br />Detroit, MI 48201</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-blue-500 shrink-0" />
                                <span>+1 (800) 555-0199</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-blue-500 shrink-0" />
                                <span>support@autopartspro.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                    <p>&copy; {new Date().getFullYear()} Auto Parts Pro. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
