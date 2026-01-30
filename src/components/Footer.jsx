import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, Facebook, Twitter, Instagram, Linkedin, Sparkles } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative bg-dark-light border-t border-white/10">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-secondary/5 pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Column 1: Branding */}
                    <div>
                        <div className="flex items-center space-x-3 mb-4 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-primary rounded-xl blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <span className="text-2xl font-display font-bold bg-gradient-to-r from-white via-primary-light to-secondary bg-clip-text text-transparent">
                                Shagun
                            </span>
                        </div>
                        <p className="text-gray-400 mb-4 leading-relaxed">
                            Real Products. Real Rewards. Real Growth.
                        </p>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Quality utility products for Indian families and businesses, backed by innovative token rewards.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/products" className="text-gray-400 hover:text-primary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-primary rounded-full group-hover:w-2 transition-all"></span>
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link to="/token-rewards" className="text-gray-400 hover:text-primary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-primary rounded-full group-hover:w-2 transition-all"></span>
                                    Token Rewards
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-primary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-primary rounded-full group-hover:w-2 transition-all"></span>
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-400 hover:text-primary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-primary rounded-full group-hover:w-2 transition-all"></span>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Products */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                            Our Products
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/products/milkish" className="text-gray-400 hover:text-secondary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-2 transition-all"></span>
                                    Milkish Herbal Feed
                                </Link>
                            </li>
                            <li>
                                <Link to="/products/eletrowave" className="text-gray-400 hover:text-secondary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-2 transition-all"></span>
                                    Eletrowave Ionizer
                                </Link>
                            </li>
                            <li>
                                <Link to="/products/smart-switches" className="text-gray-400 hover:text-secondary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-2 transition-all"></span>
                                    Smart Auto Switches
                                </Link>
                            </li>
                            <li>
                                <Link to="/products/vira" className="text-gray-400 hover:text-secondary-light transition-colors duration-300 inline-flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-2 transition-all"></span>
                                    Vira Electric 2-Wheeler
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                            Contact Info
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 group">
                                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:shadow-glow transition-all">
                                    <Mail className="w-4 h-4 text-white" />
                                </div>
                                <a href="mailto:info@shagun.co.in" className="text-gray-400 hover:text-accent-light transition-colors">
                                    info@shagun.co.in
                                </a>
                            </li>
                            <li className="flex items-start gap-3 group">
                                <div className="w-8 h-8 bg-gradient-secondary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:shadow-glow-pink transition-all">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>
                                <a href="tel:1800-SHAGUN-1" className="text-gray-400 hover:text-accent-light transition-colors">
                                    1800-SHAGUN-1
                                </a>
                            </li>
                            <li className="flex items-start gap-3 group">
                                <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0 group-hover:shadow-glow-cyan transition-all">
                                    <Clock className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-gray-400">
                                    Mon-Sat: 9 AM - 6 PM
                                </span>
                            </li>
                        </ul>

                        {/* Social Media */}
                        <div className="mt-6">
                            <h4 className="text-sm font-semibold mb-3 text-white">Follow Us</h4>
                            <div className="flex gap-3">
                                <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-gradient-primary transition-all duration-300 group">
                                    <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                </a>
                                <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-gradient-secondary transition-all duration-300 group">
                                    <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                </a>
                                <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-gradient-accent transition-all duration-300 group">
                                    <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                </a>
                                <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-gradient-primary transition-all duration-300 group">
                                    <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Shagun. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <a href="#" className="text-gray-500 hover:text-primary-light transition-colors">
                            Terms & Conditions
                        </a>
                        <a href="#" className="text-gray-500 hover:text-primary-light transition-colors">
                            Privacy Policy
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
