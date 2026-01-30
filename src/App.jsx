import { useState, useEffect } from 'react';
import {
    Users, TrendingUp, MapPin, Shield, DollarSign, Headphones,
    Sparkles, Zap, Gift, Mail, Phone, Clock, ChevronDown, ChevronUp,
    Leaf, Droplet, Lightbulb, Bike, ArrowRight, Check, Star, Award,
    Facebook, Twitter, Instagram, Linkedin, ShoppingCart, ExternalLink
} from 'lucide-react';

function App() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [expandedProduct, setExpandedProduct] = useState(null);

    // Smooth scroll to section
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(sectionId);
            setMobileMenuOpen(false);
        }
    };

    // Track active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'products', 'featured', 'rewards', 'why-choose', 'about', 'contact'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const products = [
        {
            id: 'milkish',
            name: 'Milkish Herbal Feed',
            icon: Leaf,
            shortDesc: 'Premium herbal animal feed for dairy cattle. Boost milk production naturally with our scientifically formulated blend.',
            benefits: [
                'Increases milk production by 15-20%',
                'Improves animal health and immunity',
                'Enhances milk quality and fat content',
                '100% natural herbal ingredients',
                'Reduces veterinary costs',
                'Easy to digest and absorb'
            ],
            specs: [
                'Package Size: 25kg, 50kg bags',
                'Shelf Life: 12 months',
                'Dosage: 500g per animal per day',
                'Ingredients: Ashwagandha, Shatavari, Methi, Jeera'
            ],
            color: 'from-green-400 to-emerald-600'
        },
        {
            id: 'eletrowave',
            name: 'Eletrowave Ionizer',
            icon: Droplet,
            shortDesc: 'Advanced water ionizer technology. Transform tap water into alkaline, antioxidant-rich drinking water for better health.',
            benefits: [
                'Produces alkaline water (pH 8.5-11)',
                '11 platinum-coated titanium plates',
                '7-stage advanced filtration system',
                'Removes 99.9% contaminants',
                'Supports better hydration',
                'Anti-aging antioxidant properties'
            ],
            specs: [
                'Power: 150W',
                'Capacity: 4-5 liters/minute',
                'pH Range: 3.0 - 11.0',
                'Warranty: 5 years on plates, 2 years on unit'
            ],
            color: 'from-blue-400 to-cyan-600'
        },
        {
            id: 'smart-switches',
            name: 'Smart Auto Switches',
            icon: Lightbulb,
            shortDesc: 'Intelligent energy-saving switches. Automate your home or business lighting with WiFi-enabled smart control.',
            benefits: [
                'WiFi-enabled smartphone control',
                'Reduce electricity bills by 30%',
                'Schedule on/off times automatically',
                'Voice control compatible (Alexa, Google)',
                'Remote access from anywhere',
                'Energy consumption monitoring'
            ],
            specs: [
                'Voltage: 220-240V AC',
                'Load Capacity: 10A per switch',
                'Connectivity: WiFi 2.4GHz',
                'App: iOS & Android compatible'
            ],
            color: 'from-yellow-400 to-orange-600'
        },
        {
            id: 'vira',
            name: 'Vira Electric 2-Wheeler',
            icon: Bike,
            shortDesc: 'Eco-friendly electric scooter. Perfect for urban and rural commuting with zero emissions and low running costs.',
            benefits: [
                '80-150km range per charge',
                'Zero emissions, eco-friendly',
                'Low running cost: ₹0.40/km',
                'Fast charging: 4-5 hours',
                'Low maintenance costs',
                'Government subsidy eligible'
            ],
            specs: [
                'Motor: 2000W BLDC',
                'Battery: 3.2 kWh Lithium-ion',
                'Top Speed: 70 km/h',
                'Warranty: 3 years on battery'
            ],
            color: 'from-purple-400 to-pink-600'
        }
    ];

    const features = [
        {
            icon: Shield,
            title: 'Quality Assured',
            description: 'Every product undergoes rigorous testing. Comprehensive warranties and responsive customer service.',
            detail: '5-year warranty on select products'
        },
        {
            icon: DollarSign,
            title: 'Best Value',
            description: 'Competitive pricing on premium products, plus free loyalty tokens that generate ongoing rewards.',
            detail: 'Up to 20% savings with token rewards'
        },
        {
            icon: Users,
            title: 'Trusted by Thousands',
            description: 'Over 10,000 satisfied customers across India rely on Shagun products daily.',
            detail: '10,000+ happy customers'
        },
        {
            icon: Headphones,
            title: 'Nationwide Support',
            description: 'Dedicated customer service team and service network across 28 states in India.',
            detail: '24/7 customer support available'
        }
    ];

    return (
        <div className="min-h-screen bg-dark overflow-x-hidden">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-light/95 backdrop-blur-md border-b border-secondary/20 shadow-lg transition-all duration-300">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo - Optimized for mobile */}
                        <button
                            onClick={() => scrollToSection('home')}
                            className="group flex items-center h-20 pt-5"
                        >
                            <div className="h-14 w-auto sm:h-18 sm:w-20 flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                                <img src="/assets/shagun-logo-light.png" alt="Shagun" className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(74,159,216,0.7)] group-hover:drop-shadow-[0_0_18px_rgba(74,159,216,0.9)]" />
                            </div>
                        </button>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center space-x-1">
                            {[
                                { id: 'home', label: 'Home' },
                                { id: 'products', label: 'Products' },
                                { id: 'rewards', label: 'Rewards' },
                                { id: 'about', label: 'About' },
                                { id: 'contact', label: 'Contact' }
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className={`px-4 xl:px-6 py-2 text-sm xl:text-base font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 ${activeSection === item.id
                                            ? 'bg-primary text-white shadow-glow'
                                            : 'text-text-secondary hover:text-primary hover:bg-primary/10'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        {/* Mobile Menu Button - Larger tap target */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-3 rounded-lg hover:bg-primary/10 transition-all duration-300 min-h-[44px] min-w-[44px] flex items-center justify-center"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <ChevronUp className="w-6 h-6 text-text-primary" /> : <ChevronDown className="w-6 h-6 text-text-primary" />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden py-4 space-y-2 border-t border-secondary/20 animate-slide-down">
                            {[
                                { id: 'home', label: 'Home' },
                                { id: 'products', label: 'Products' },
                                { id: 'rewards', label: 'Rewards' },
                                { id: 'about', label: 'About' },
                                { id: 'contact', label: 'Contact' }
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className={`block w-full text-left px-4 py-4 rounded-lg text-base font-semibold uppercase tracking-wider transition-all duration-300 min-h-[44px] ${activeSection === item.id
                                            ? 'bg-primary text-white shadow-glow'
                                            : 'text-text-secondary hover:bg-primary/10 hover:text-primary'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </nav>

            {/* Hero Section - Fluid Typography & Responsive Layout */}
            <section id="home" className="relative min-h-[100dvh] flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-br from-dark via-dark-light to-dark">
                {/* Metallic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-accent opacity-30 pointer-events-none"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(74,159,216,0.15),transparent_50%)] pointer-events-none"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(92,179,230,0.1),transparent_50%)] pointer-events-none"></div>

                <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-5xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-primary/10 border border-primary/30 rounded-full mb-6 backdrop-blur-sm mx-auto max-w-full overflow-hidden">
                            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 animate-pulse" />
                            <span className="text-xs sm:text-sm font-bold text-primary tracking-wide truncate">
                                India's Most Rewarding Product Platform
                            </span>
                        </div>

                        <h1 className="font-display font-bold mb-6 leading-[1.1] tracking-tight" style={{ fontSize: 'clamp(2.5rem, 5vw + 1rem, 5rem)' }}>
                            <span className="text-text-primary block sm:inline">Real Products.</span>{' '}
                            <span className="gradient-text block sm:inline">Real Rewards.</span>{' '}
                            <span className="text-text-primary block sm:inline">Real Growth.</span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-text-secondary mb-8 leading-relaxed max-w-[90%] sm:max-w-4xl mx-auto">
                            Your trusted partner for <span className="text-primary font-semibold">quality utility products</span> that improve daily life across India.
                            From dairy farming to smart home solutions, we deliver practical innovations with <span className="text-accent font-semibold">free token rewards</span>.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center mb-12 sm:mb-16 px-4 sm:px-0 w-full sm:w-auto">
                            <button
                                onClick={() => scrollToSection('products')}
                                className="group w-full sm:w-auto px-8 py-4 bg-gradient-hero text-white rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 shadow-glow hover:shadow-glow-lg min-h-[56px]"
                            >
                                View Products
                                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="w-full sm:w-auto px-8 py-4 bg-surface text-text-primary border-2 border-secondary/40 rounded-xl font-bold text-lg hover:border-primary hover:bg-dark-lighter active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 min-h-[56px]"
                            >
                                <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                                Contact Us
                            </button>
                        </div>

                        {/* Stats - Responsive Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto px-4 sm:px-0">
                            {[
                                { icon: Users, number: '10,000+', label: 'Happy Customers', color: 'text-primary' },
                                { icon: TrendingUp, number: '5,000+', label: 'Farmers Served', color: 'text-accent' },
                                { icon: MapPin, number: '28', label: 'States Covered', color: 'text-secondary' }
                            ].map((stat, index) => (
                                <div key={index} className="card rounded-2xl p-6 text-center group hover:scale-[1.02] transition-transform bg-dark-lighter/50 backdrop-blur-sm border border-secondary/10">
                                    <stat.icon className={`w-10 h-10 sm:w-12 sm:h-12 ${stat.color} mx-auto mb-3 sm:mb-4`} />
                                    <div className="text-3xl sm:text-4xl font-display font-bold gradient-text mb-1 sm:mb-2">{stat.number}</div>
                                    <div className="text-sm text-text-secondary font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Overview Section - Flexible Grid */}
            <section id="products" className="py-16 sm:py-24 bg-dark-light">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full mb-6">
                            <Zap className="w-5 h-5 text-secondary" />
                            <span className="text-sm font-bold text-secondary uppercase tracking-wider">Our Products</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-text-primary mb-6 leading-tight">
                            Innovative Solutions for Every Need
                        </h2>
                        <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto px-4">
                            Four innovative product lines designed to enhance productivity, health, and efficiency for Indian families and businesses.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {products.map((product, index) => (
                            <div
                                key={index}
                                className="card rounded-2xl p-6 sm:p-8 group hover:scale-[1.02] transition-all duration-300 cursor-pointer flex flex-col justify-between h-full bg-surface border border-secondary/20"
                                onClick={() => scrollToSection('featured')}
                            >
                                <div>
                                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                                        <product.icon className="w-8 h-8 sm:w-9 sm:h-9 text-white" />
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-display font-bold text-text-primary mb-3">{product.name}</h3>
                                    <p className="text-sm text-text-secondary mb-6 line-clamp-3 leading-relaxed">{product.shortDesc}</p>
                                </div>
                                <button className="text-primary font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all mt-auto pt-4">
                                    Learn More
                                    <ExternalLink className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products (Expandable) Section */}
            <section id="featured" className="py-16 sm:py-24 bg-dark">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary mb-6">
                            Featured Products
                        </h2>
                        <p className="text-lg text-text-secondary max-w-3xl mx-auto px-4">
                            Explore detailed information about each product. Click to expand and view benefits, specifications, and more.
                        </p>
                    </div>

                    <div className="space-y-4 max-w-5xl mx-auto">
                        {products.map((product, index) => (
                            <div key={index} className="card rounded-2xl overflow-hidden border border-secondary/20 bg-surface transition-all duration-300">
                                {/* Product Header */}
                                <button
                                    onClick={() => setExpandedProduct(expandedProduct === product.id ? null : product.id)}
                                    className="w-full p-4 sm:p-6 flex items-center justify-between hover:bg-dark-lighter transition-colors min-h-[80px]"
                                >
                                    <div className="flex items-center gap-4 sm:gap-6 flex-1 text-left">
                                        <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                                            <product.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg sm:text-2xl font-display font-bold text-text-primary">{product.name}</h3>
                                            <p className="text-xs sm:text-sm text-text-secondary mt-1 hidden sm:block">{product.shortDesc.split('.')[0]}</p>
                                        </div>
                                    </div>
                                    {expandedProduct === product.id ? (
                                        <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 ml-4" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-text-secondary flex-shrink-0 ml-4" />
                                    )}
                                </button>

                                {/* Expanded Content */}
                                {expandedProduct === product.id && (
                                    <div className="px-4 sm:px-6 pb-6 border-t border-secondary/20 animate-slide-up bg-dark-lighter/30">
                                        <div className="grid md:grid-cols-2 gap-8 pt-6">
                                            {/* Benefits */}
                                            <div>
                                                <h4 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                                                    <Star className="w-5 h-5 text-primary" />
                                                    Key Benefits
                                                </h4>
                                                <ul className="space-y-3">
                                                    {product.benefits.map((benefit, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                                            <span className="text-sm sm:text-base text-text-secondary">{benefit}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Specifications */}
                                            <div>
                                                <h4 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                                                    <Award className="w-5 h-5 text-accent" />
                                                    Specifications
                                                </h4>
                                                <ul className="space-y-3">
                                                    {product.specs.map((spec, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                                                            <span className="text-sm sm:text-base text-text-secondary">{spec}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        {/* CTA */}
                                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                            <button className="flex-1 w-full sm:w-auto px-6 py-3 bg-gradient-hero text-white rounded-lg font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-glow flex items-center justify-center gap-2 min-h-[48px]">
                                                <ShoppingCart className="w-5 h-5" />
                                                Buy Now
                                            </button>
                                            <button
                                                onClick={() => scrollToSection('contact')}
                                                className="flex-1 w-full sm:w-auto px-6 py-3 bg-surface border border-secondary/30 text-text-primary rounded-lg font-semibold hover:border-primary transition-all min-h-[48px]"
                                            >
                                                Contact Sales
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Shagun Token Rewards Section */}
            <section id="rewards" className="py-16 sm:py-24 bg-dark-light relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,159,216,0.1),transparent_70%)] pointer-events-none"></div>

                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
                            <Gift className="w-5 h-5 text-primary" />
                            <span className="text-sm font-bold text-primary uppercase tracking-wider">Token Rewards</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-text-primary mb-6 leading-tight">
                            Buy Products, Earn Tokens, Mine Rewards
                        </h2>
                        <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto px-4">
                            Shagun Token is our way of saying thank you. Every purchase includes free tokens that generate ongoing monthly rewards.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
                        {[
                            {
                                step: '01',
                                title: 'Purchase Any Product',
                                desc: 'Buy Milkish, Eletrowave, Smart Switches, or Vira. Every product comes with complimentary Shagun Tokens based on purchase value.',
                                icon: ShoppingCart,
                                color: 'from-green-400 to-emerald-600'
                            },
                            {
                                step: '02',
                                title: 'Receive Free Tokens',
                                desc: 'Your tokens are credited to your secure digital wallet immediately after purchase confirmation. No waiting, no hassle.',
                                icon: Gift,
                                color: 'from-blue-400 to-cyan-600'
                            },
                            {
                                step: '03',
                                title: 'Mine Monthly Rewards',
                                desc: 'Activate monthly mining through your account dashboard. Your tokens generate passive rewards every single month.',
                                icon: TrendingUp,
                                color: 'from-purple-400 to-pink-600'
                            }
                        ].map((item, index) => (
                            <div key={index} className="card rounded-2xl p-6 sm:p-8 text-center group hover:scale-[1.02] transition-all duration-300">
                                <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${item.color} text-white text-2xl sm:text-3xl font-display font-bold rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow group-hover:shadow-glow-lg transition-all`}>
                                    {item.step}
                                </div>
                                <item.icon className="w-10 h-10 sm:w-12 sm:h-12 text-primary mx-auto mb-4" />
                                <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3 sm:mb-4">{item.title}</h3>
                                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="w-full sm:w-auto px-8 py-4 bg-gradient-hero text-white rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-glow min-h-[56px]"
                        >
                            Learn More About Rewards
                        </button>
                    </div>
                </div>
            </section>

            {/* Why Choose Shagun Section - Responsive Grid */}
            <section id="why-choose" className="py-16 sm:py-24 bg-dark">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary mb-6">
                            Why Choose <span className="gradient-text">Shagun?</span>
                        </h2>
                        <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto px-4">
                            Shagun stands apart through our commitment to delivering genuine value. We combine quality products with innovative rewards.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="card rounded-2xl p-6 sm:p-8 text-center group hover:scale-[1.02] transition-all duration-300 h-full flex flex-col justify-between"
                            >
                                <div>
                                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:border-primary/40 transition-colors">
                                        <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-3">{feature.title}</h3>
                                    <p className="text-sm text-text-secondary mb-4">{feature.description}</p>
                                </div>
                                <div className="text-xs sm:text-sm text-primary font-semibold mt-auto pt-4 border-t border-secondary/10">{feature.detail}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Shagun Section */}
            <section id="about" className="py-16 sm:py-24 bg-dark-light">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full mb-6 mx-auto md:mx-0">
                                <Award className="w-5 h-5 text-secondary" />
                                <span className="text-sm font-bold text-secondary uppercase tracking-wider">About Us</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary mb-6">
                                Building a Better Tomorrow
                            </h2>
                            <div className="space-y-4 text-text-secondary text-base sm:text-lg leading-relaxed">
                                <p>
                                    <span className="text-primary font-semibold">Shagun</span> is committed to delivering innovative, high-quality utility products that make a real difference in people's lives across India.
                                </p>
                                <p>
                                    From empowering dairy farmers with <span className="text-text-primary font-semibold">Milkish Herbal Feed</span> to providing clean water solutions with <span className="text-text-primary font-semibold">Eletrowave Ionizers</span>, we focus on practical innovations that solve real problems.
                                </p>
                                <p>
                                    Our unique <span className="text-accent font-semibold">Token Rewards Program</span> ensures that every customer becomes a valued partner in our growth journey, earning passive rewards month after month.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 sm:gap-6">
                            {[
                                { number: '10,000+', label: 'Satisfied Customers', icon: Users },
                                { number: '28', label: 'States Covered', icon: MapPin },
                                { number: '5,000+', label: 'Farmers Helped', icon: TrendingUp },
                                { number: '4', label: 'Product Lines', icon: Zap }
                            ].map((stat, index) => (
                                <div key={index} className="card rounded-xl p-4 sm:p-6 text-center hover:scale-[1.02] transition-transform">
                                    <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary mx-auto mb-3" />
                                    <div className="text-2xl sm:text-3xl font-display font-bold gradient-text mb-1 sm:mb-2">{stat.number}</div>
                                    <div className="text-xs sm:text-sm text-text-secondary">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact/Footer Section */}
            <section id="contact" className="py-16 sm:py-24 bg-dark">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary mb-6">
                            Get in Touch
                        </h2>
                        <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto px-4">
                            Ready to experience Shagun? Contact us today and discover how our products can enhance your life or business.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mb-16">
                        {[
                            { icon: Mail, title: 'Email Us', info: 'info@shagun.co.in', link: 'mailto:info@shagun.co.in' },
                            { icon: Phone, title: 'Call Us', info: '1800-SHAGUN-1', link: 'tel:1800-742-4861' },
                            { icon: Clock, title: 'Business Hours', info: 'Mon-Sat: 9 AM - 6 PM', link: null }
                        ].map((contact, index) => (
                            <div key={index} className="card rounded-2xl p-6 sm:p-8 text-center hover:scale-[1.02] transition-all flex flex-col items-center justify-center">
                                <contact.icon className="w-10 h-10 sm:w-12 sm:h-12 text-primary mx-auto mb-4" />
                                <h3 className="text-lg font-bold text-text-primary mb-2">{contact.title}</h3>
                                {contact.link ? (
                                    <a href={contact.link} className="text-text-secondary hover:text-primary transition-colors text-sm sm:text-base">
                                        {contact.info}
                                    </a>
                                ) : (
                                    <p className="text-text-secondary text-sm sm:text-base">{contact.info}</p>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="text-center px-4">
                        <button className="w-full sm:w-auto px-12 py-5 bg-gradient-hero text-white rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-glow-lg min-h-[56px]">
                            Start Your Journey Today
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-dark-light border-t border-secondary/20 py-12">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-center sm:text-left">
                        {/* Brand */}
                        <div className="sm:col-span-2">
                            <div className="h-10 w-auto flex items-center justify-center sm:justify-start mb-4">
                                <img src="/assets/shagun-logo-light.png" alt="Shagun" className="h-full w-auto object-contain drop-shadow-[0_0_8px_rgba(74,159,216,0.5)]" />
                            </div>
                            <p className="text-text-secondary mb-4">
                                Real Products. Real Rewards. Real Growth.
                            </p>
                            <div className="flex gap-4">
                                {[Facebook, Twitter, Instagram, Linkedin].map((Social, index) => (
                                    <button key={index} className="w-10 h-10 rounded-lg bg-surface border border-secondary/20 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all">
                                        <Social className="w-5 h-5 text-text-secondary hover:text-primary" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-text-primary font-bold mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                {['Products', 'Rewards', 'About', 'Contact'].map((link) => (
                                    <li key={link}>
                                        <button
                                            onClick={() => scrollToSection(link.toLowerCase())}
                                            className="text-text-secondary hover:text-primary transition-colors"
                                        >
                                            {link}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Products */}
                        <div>
                            <h4 className="text-text-primary font-bold mb-4">Products</h4>
                            <ul className="space-y-2">
                                {products.map((product) => (
                                    <li key={product.id}>
                                        <button
                                            onClick={() => scrollToSection('featured')}
                                            className="text-text-secondary hover:text-primary transition-colors text-sm"
                                        >
                                            {product.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-secondary/20 pt-8 text-center text-text-muted text-sm">
                        <p>&copy; 2026 Shagun. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
