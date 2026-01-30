import { Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import CTAButton from '../components/CTAButton';

const Products = () => {
    const products = [
        {
            name: 'Milkish Herbal Feed',
            description: 'Premium herbal animal feed formulated specifically for dairy cattle and buffaloes. Boosts milk production naturally while improving overall animal health.',
            benefits: [
                'Boosts milk production by 15-20%',
                'Improves animal health and immunity',
                'Enhances milk quality and fat content',
                'Natural herbal formulation',
                'Trusted by 5,000+ farmers'
            ],
            linkTo: '/products/milkish',
            imageColor: 'bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600'
        },
        {
            name: 'Eletrowave Ionizer',
            description: 'Advanced water ionizer using electrolysis technology to transform tap water into alkaline, antioxidant-rich drinking water for better health.',
            benefits: [
                'Produces alkaline water (pH 8.5-11)',
                '11 plates & 7-stage filtration',
                'Removes chlorine, bacteria, heavy metals',
                'Supports digestive health',
                '2-year comprehensive warranty'
            ],
            linkTo: '/products/eletrowave',
            imageColor: 'bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-600'
        },
        {
            name: 'Smart Auto Switches',
            description: 'IoT-enabled smart switches that allow you to control and schedule all electrical appliances remotely via smartphone app.',
            benefits: [
                'WiFi-enabled remote control',
                'Schedule on/off times automatically',
                'Reduce electricity bills by 30%',
                'Touch-screen enabled',
                'Easy installation, no rewiring'
            ],
            linkTo: '/products/smart-switches',
            imageColor: 'bg-gradient-primary'
        },
        {
            name: 'Vira Electric 2-Wheeler',
            description: 'Premium electric scooter designed for Indian roads. Zero emissions, minimal running costs, and powerful performance for daily commuting.',
            benefits: [
                '80-150km range per charge',
                'Top speed 60 km/h',
                'Fast charging: 0-80% in 3 hours',
                'Running cost: ₹0.40/km',
                '3-year battery warranty'
            ],
            linkTo: '/products/vira',
            imageColor: 'bg-gradient-secondary'
        }
    ];

    return (
        <div className="min-h-screen bg-dark">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-dark via-primary-900 to-dark text-white pt-32 pb-20 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full mb-6 animate-fade-in">
                            <Sparkles className="w-5 h-5 text-accent" />
                            <span className="text-sm font-semibold text-accent">OUR PRODUCTS</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 animate-slide-up">
                            <span className="bg-gradient-to-r from-white via-primary-light to-secondary bg-clip-text text-transparent">
                                Solutions Built for
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-secondary via-accent to-primary-light bg-clip-text text-transparent">
                                Indian Families & Businesses
                            </span>
                        </h1>

                        <p className="text-xl text-gray-300 mb-8 leading-relaxed animate-slide-up">
                            From agriculture to wellness, energy efficiency to sustainable transport – discover our range of innovative products designed to improve your daily life while earning you valuable token rewards.
                        </p>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-24 bg-dark-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {products.map((product, index) => (
                            <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                                <ProductCard {...product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-accent"></div>
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                        Need Help Choosing?
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Our team of experts is ready to help you find the perfect solution for your needs.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/contact" variant="secondary" size="large">
                            Contact Our Team
                        </CTAButton>
                        <CTAButton to="/token-rewards" variant="glass" size="large">
                            Learn About Rewards
                        </CTAButton>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;
