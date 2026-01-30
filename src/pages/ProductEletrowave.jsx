import { Droplet, Filter, Heart, Zap, CheckCircle } from 'lucide-react';
import CTAButton from '../components/CTAButton';

const ProductEletrowave = () => {
    const features = [
        {
            icon: Droplet,
            title: 'Alkaline Water Production',
            description: 'Produces alkaline water (pH 8.5-11) rich in antioxidants for better health'
        },
        {
            icon: Filter,
            title: '11 Plates & 7-Stage Filtration',
            description: 'Removes chlorine, bacteria, and heavy metals effectively'
        },
        {
            icon: Heart,
            title: 'Supports Digestive Health',
            description: 'Improves hydration and may support digestive wellness'
        },
        {
            icon: Zap,
            title: 'Energy Efficient',
            description: 'Low power consumption with 2-year comprehensive warranty'
        }
    ];

    const useCases = [
        'Homes - Daily drinking water for the whole family',
        'Offices - Healthy hydration for employees',
        'Healthcare Facilities - Premium water quality for patients',
        'Restaurants - Enhanced water for cooking and beverages'
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-600 to-cyan-700 text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 order-2 lg:order-1">
                            <div className="aspect-square bg-gradient-to-br from-blue-400 to-cyan-600 rounded-xl flex items-center justify-center">
                                <img
                                    src="/assets/images/eletrowave-product.png"
                                    alt="Eletrowave Product"
                                    className="w-full h-full object-cover rounded-xl"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML = '<div class="text-white text-8xl font-bold opacity-30">E</div>';
                                    }}
                                />
                            </div>
                        </div>

                        <div className="order-1 lg:order-2">
                            <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                                FEATURED PRODUCT
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                                Eletrowave – Water Ionizer
                            </h1>
                            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                                Invest in your family's health with Eletrowave, India's most trusted water ionization system. Using advanced electrolysis technology, Eletrowave transforms regular tap water into alkaline, antioxidant-rich water that supports better hydration, digestion, and overall wellness.
                            </p>
                            <CTAButton to="/contact" variant="secondary" size="large">
                                Request Installation
                            </CTAButton>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark text-center mb-12">
                        Advanced Features
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-dark mb-2">{feature.title}</h3>
                                <p className="text-slate">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Details */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                                Perfect for Every Setting
                            </h2>
                            <p className="text-xl text-slate mb-8">
                                Perfect for homes, offices, and healthcare facilities, our ionizer removes impurities whilst adding beneficial minerals. With seven adjustable pH levels, you can customise water for drinking, cooking, or even skincare. Installation is simple, and our nationwide service network ensures hassle-free maintenance.
                            </p>

                            <div className="space-y-4">
                                {useCases.map((useCase, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-dark">{useCase}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-slate-dark mb-6">Health Benefits</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark">Alkaline Water (pH 8.5-11)</div>
                                        <div className="text-slate">Rich in antioxidants for better health</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark">Advanced Filtration</div>
                                        <div className="text-slate">11 plates and 7-stage filtration removes impurities</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark">Better Hydration</div>
                                        <div className="text-slate">Improves hydration and supports digestive health</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark">7 pH Levels</div>
                                        <div className="text-slate">Customise for drinking, cooking, or skincare</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Warranty & Service */}
            <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-700 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Comprehensive Warranty & Support
                    </h2>
                    <p className="text-xl text-gray-100 mb-12">
                        Every Eletrowave ionizer comes with a 2-year comprehensive warranty and access to our nationwide service network for hassle-free maintenance.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                            <div className="text-5xl font-bold mb-2">2 Years</div>
                            <div className="text-xl">Comprehensive Warranty</div>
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
                        Ready to Upgrade Your Water Quality?
                    </h2>
                    <p className="text-xl text-slate mb-8">
                        Experience the health benefits of alkaline, antioxidant-rich water with Eletrowave.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/contact" variant="primary" size="large">
                            Request Quote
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

export default ProductEletrowave;
