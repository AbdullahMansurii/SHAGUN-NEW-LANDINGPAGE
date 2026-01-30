import { Battery, Zap, Leaf, IndianRupee, CheckCircle, TrendingDown } from 'lucide-react';
import CTAButton from '../components/CTAButton';

const ProductVira = () => {
    const specifications = [
        {
            icon: Battery,
            title: '80-150km Range',
            description: 'Perfect for daily commuting on a single charge'
        },
        {
            icon: Zap,
            title: 'Top Speed 60 km/h',
            description: 'Smooth acceleration for urban and rural roads'
        },
        {
            icon: Battery,
            title: 'Fast Charging',
            description: '0-80% in just 3 hours'
        },
        {
            icon: Leaf,
            title: 'Zero Emissions',
            description: 'Eco-friendly electric transport'
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-orange-600 to-red-700 text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 order-2 lg:order-1">
                            <div className="aspect-square bg-gradient-to-br from-orange-400 to-red-600 rounded-xl flex items-center justify-center">
                                <img
                                    src="/assets/images/vira-product.png"
                                    alt="Vira Product"
                                    className="w-full h-full object-cover rounded-xl"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML = '<div class="text-white text-8xl font-bold opacity-30">V</div>';
                                    }}
                                />
                            </div>
                        </div>

                        <div className="order-1 lg:order-2">
                            <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                                FEATURED PRODUCT
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                                Vira – Electric 2-Wheeler
                            </h1>
                            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                                Experience the future of commuting with Vira, our premium electric scooter designed for Indian roads and Indian families. With zero emissions, minimal running costs of just ₹0.40 per kilometre, and powerful performance, Vira is revolutionising personal transport across urban and rural India.
                            </p>
                            <CTAButton to="/contact" variant="secondary" size="large">
                                Book Test Ride
                            </CTAButton>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specifications */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark text-center mb-12">
                        Technical Specifications
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {specifications.map((spec, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
                                    <spec.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-dark mb-2">{spec.title}</h3>
                                <p className="text-slate">{spec.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features & Benefits */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                                Smart, Sustainable Choice
                            </h2>
                            <p className="text-xl text-slate mb-8">
                                Featuring a 70km range on single charge, fast charging capability (0-80% in 3 hours), and robust build quality, Vira handles daily commutes with ease. Backed by a 3-year battery warranty and nationwide service network, it's the smart, sustainable choice for modern India.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-semibold text-slate-dark">80km to 150km range per charge</div>
                                        <div className="text-slate">Perfect for daily commuting</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-semibold text-slate-dark">Top speed of 60 km/h</div>
                                        <div className="text-slate">Smooth acceleration for all road types</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-semibold text-slate-dark">Fast charging: 0-80% in 3 hours</div>
                                        <div className="text-slate">Quick turnaround for busy schedules</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-semibold text-slate-dark">3-year battery warranty</div>
                                        <div className="text-slate">Peace of mind with comprehensive coverage</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-slate-dark mb-6 flex items-center gap-2">
                                <TrendingDown className="w-8 h-8 text-orange-600" />
                                Cost Comparison
                            </h3>

                            <div className="space-y-6">
                                <div className="bg-white rounded-xl p-6 border-2 border-orange-200">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Leaf className="w-6 h-6 text-green-600" />
                                        <div className="font-bold text-slate-dark">Vira Electric</div>
                                    </div>
                                    <div className="text-3xl font-bold text-orange-600 mb-2">₹0.40/km</div>
                                    <div className="text-slate mb-4">Running cost per kilometre</div>
                                    <div className="text-sm text-slate">
                                        <div className="flex justify-between mb-1">
                                            <span>Annual service:</span>
                                            <span className="font-semibold">₹2,500</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Emissions:</span>
                                            <span className="font-semibold text-green-600">Zero</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-100 rounded-xl p-6 border-2 border-gray-300 opacity-75">
                                    <div className="flex items-center gap-3 mb-3">
                                        <IndianRupee className="w-6 h-6 text-gray-600" />
                                        <div className="font-bold text-slate-dark">Petrol Scooter</div>
                                    </div>
                                    <div className="text-3xl font-bold text-gray-600 mb-2">₹3-4/km</div>
                                    <div className="text-slate mb-4">Running cost per kilometre</div>
                                    <div className="text-sm text-slate">
                                        <div className="flex justify-between mb-1">
                                            <span>Annual service:</span>
                                            <span className="font-semibold">₹15,000</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Emissions:</span>
                                            <span className="font-semibold text-red-600">High</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 bg-green-100 border-2 border-green-300 rounded-xl p-4 text-center">
                                <div className="text-sm text-green-800 font-semibold mb-1">Annual Savings</div>
                                <div className="text-2xl font-bold text-green-700">₹12,500+</div>
                                <div className="text-xs text-green-700">Based on 5,000 km/year</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Warranty & Service */}
            <section className="py-20 bg-gradient-to-br from-orange-600 to-red-700 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Comprehensive Support
                    </h2>
                    <p className="text-xl text-gray-100 mb-12">
                        Backed by a 3-year battery warranty and nationwide service network for hassle-free ownership.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                            <div className="text-5xl font-bold mb-2">3 Years</div>
                            <div className="text-xl">Battery Warranty</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                            <div className="text-5xl font-bold mb-2">Pan-India</div>
                            <div className="text-xl">Service Network</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                        Ready to Go Electric?
                    </h2>
                    <p className="text-xl text-slate mb-8">
                        Experience the future of commuting with Vira. Book a test ride today!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/contact" variant="primary" size="large">
                            Book Test Ride
                        </CTAButton>
                        <CTAButton to="/products" variant="outline" size="large">
                            View All Products
                        </CTAButton>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProductVira;
