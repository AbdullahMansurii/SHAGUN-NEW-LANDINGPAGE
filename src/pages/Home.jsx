import { Users, TrendingUp, MapPin, Shield, DollarSign, Headphones, Sparkles, Zap, Gift } from 'lucide-react';
import CTAButton from '../components/CTAButton';
import ProductCard from '../components/ProductCard';
import StatsCounter from '../components/StatsCounter';
import FeatureCard from '../components/FeatureCard';

const Home = () => {
    const products = [
        {
            name: 'Milkish Herbal Feed',
            description: 'Premium herbal animal feed formulated specifically for dairy cattle and buffaloes.',
            benefits: [
                'Boosts milk production by 15-20%',
                'Improves animal health naturally',
                'Enhances milk quality'
            ],
            linkTo: '/products/milkish',
            imageColor: 'bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600'
        },
        {
            name: 'Eletrowave Ionizer',
            description: 'Advanced water ionizer technology that transforms ordinary tap water into alkaline, antioxidant-rich drinking water.',
            benefits: [
                'Produces alkaline water pH 8.5-11',
                '11 plates, 7-stage filtration',
                'Supports better hydration'
            ],
            linkTo: '/products/eletrowave',
            imageColor: 'bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-600'
        },
        {
            name: 'Smart Auto Switches',
            description: 'Intelligent energy-saving switches that automate your home or business lighting and appliances.',
            benefits: [
                'WiFi-enabled smartphone control',
                'Reduce electricity bills by 30%',
                'Schedule on/off times'
            ],
            linkTo: '/products/smart-switches',
            imageColor: 'bg-gradient-primary'
        },
        {
            name: 'Vira Electric 2-Wheeler',
            description: 'Eco-friendly electric scooter designed for urban and rural commuting.',
            benefits: [
                '80-150km range per charge',
                'Zero emissions',
                'Low running costs: ₹0.40/km'
            ],
            linkTo: '/products/vira',
            imageColor: 'bg-gradient-secondary'
        }
    ];

    const valuePros = [
        {
            icon: Shield,
            title: 'Quality Assured',
            description: 'Every product undergoes rigorous testing and quality control. We offer comprehensive warranties and responsive customer service to ensure complete satisfaction.'
        },
        {
            icon: DollarSign,
            title: 'Best Value',
            description: 'Competitive pricing on premium products, plus free loyalty tokens that generate ongoing rewards. Get more value from every purchase with Shagun.'
        },
        {
            icon: Users,
            title: 'Trusted by Thousands',
            description: 'Over 10,000 satisfied customers across India rely on Shagun products daily. Join our growing community of farmers, families, and business owners.'
        },
        {
            icon: Headphones,
            title: 'Nationwide Support',
            description: 'Dedicated customer service team and service network across India. We\'re here to help with installation, maintenance, and any questions you may have.'
        }
    ];

    return (
        <div className="min-h-screen bg-dark">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-dark via-primary-900 to-dark text-white pt-32 pb-24 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
                </div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-5xl mx-auto">
                        <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full mb-8 animate-fade-in">
                            <Sparkles className="w-5 h-5 text-gold" />
                            <span className="text-sm font-semibold bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">
                                India's Most Rewarding Product Platform
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 animate-slide-up">
                            <span className="bg-gradient-to-r from-white via-primary-light to-white bg-clip-text text-transparent">
                                Real Products.
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
                                Real Rewards.
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-primary-light via-white to-accent bg-clip-text text-transparent">
                                Real Growth.
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-4xl mx-auto animate-slide-up">
                            Welcome to <span className="font-bold text-white">Shagun</span> – your trusted partner for quality utility products that improve daily life. From dairy farming to smart home solutions, we deliver practical innovations across India.
                            <span className="text-gold font-semibold"> Every purchase comes with free Shagun Tokens</span>, our loyalty reward that keeps giving back month after month.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
                            <CTAButton to="/products" variant="primary" size="large">
                                Explore Products
                            </CTAButton>
                            <CTAButton to="/token-rewards" variant="accent" size="large" icon={Gift}>
                                Discover Rewards
                            </CTAButton>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                        <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light to-dark"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="glass-card rounded-2xl p-8 hover:bg-white/15 transition-all">
                            <StatsCounter
                                targetNumber={10000}
                                label="Happy Customers"
                                suffix="+"
                                icon={Users}
                            />
                        </div>
                        <div className="glass-card rounded-2xl p-8 hover:bg-white/15 transition-all">
                            <StatsCounter
                                targetNumber={5000}
                                label="Farmers Served"
                                suffix="+"
                                icon={TrendingUp}
                            />
                        </div>
                        <div className="glass-card rounded-2xl p-8 hover:bg-white/15 transition-all">
                            <StatsCounter
                                targetNumber={28}
                                label="States Covered"
                                suffix=""
                                icon={MapPin}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-24 relative bg-dark-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-4">
                            <Zap className="w-4 h-4 text-accent" />
                            <span className="text-sm font-semibold text-accent">OUR PRODUCTS</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                            Innovative Solutions for{' '}
                            <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">
                                Every Need
                            </span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Four innovative product lines designed to enhance productivity, health, and efficiency for Indian families and businesses.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product, index) => (
                            <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                                <ProductCard {...product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Token Rewards Teaser */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-dark via-gold to-gold-light"></div>
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                            Buy Products, Earn Tokens, Mine Rewards
                        </h2>
                        <p className="text-xl text-white/90 max-w-3xl mx-auto">
                            Shagun Token is our way of saying thank you. Every purchase includes free tokens that generate ongoing rewards.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Step 1 */}
                        <div className="glass-card-dark rounded-2xl p-8 text-center hover:bg-white/20 transition-all group">
                            <div className="relative inline-block mb-6">
                                <div className="absolute inset-0 bg-white rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative w-20 h-20 bg-white text-gold text-3xl font-display font-bold rounded-full flex items-center justify-center shadow-glow">
                                    01
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">Purchase</h3>
                            <p className="text-white/80">
                                Buy Milkish, Eletrowave, Smart Switches, or Vira. Every product comes with complimentary Shagun Tokens.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="glass-card-dark rounded-2xl p-8 text-center hover:bg-white/20 transition-all group">
                            <div className="relative inline-block mb-6">
                                <div className="absolute inset-0 bg-white rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative w-20 h-20 bg-white text-gold text-3xl font-display font-bold rounded-full flex items-center justify-center shadow-glow">
                                    02
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">Receive</h3>
                            <p className="text-white/80">
                                Your tokens are credited to your secure digital wallet immediately after purchase confirmation.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="glass-card-dark rounded-2xl p-8 text-center hover:bg-white/20 transition-all group">
                            <div className="relative inline-block mb-6">
                                <div className="absolute inset-0 bg-white rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative w-20 h-20 bg-white text-gold text-3xl font-display font-bold rounded-full flex items-center justify-center shadow-glow">
                                    03
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">Mine</h3>
                            <p className="text-white/80">
                                Activate monthly mining through your account. Your tokens generate rewards each month.
                            </p>
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <CTAButton to="/token-rewards" variant="primary" size="large">
                            Learn About Token Rewards
                        </CTAButton>
                    </div>
                </div>
            </section>

            {/* Why Choose Shagun */}
            <section className="py-24 bg-dark-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                            Why Choose{' '}
                            <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
                                Shagun?
                            </span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Shagun stands apart through our commitment to delivering genuine value. We combine quality products with innovative rewards.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {valuePros.map((item, index) => (
                            <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                                <FeatureCard {...item} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-primary"></div>
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                        Ready to Experience Shagun?
                    </h2>
                    <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                        Discover how Shagun products can enhance your life or business whilst earning valuable rewards.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/contact" variant="secondary" size="large">
                            Get Started Today
                        </CTAButton>
                        <CTAButton to="/about" variant="glass" size="large">
                            Learn More About Us
                        </CTAButton>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
