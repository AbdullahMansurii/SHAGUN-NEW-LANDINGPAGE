import { CheckCircle, Users, Leaf, TrendingUp } from 'lucide-react';
import CTAButton from '../components/CTAButton';

const ProductMilkish = () => {
    const benefits = [
        {
            icon: TrendingUp,
            title: '15-20% Milk Production Increase',
            description: 'See measurable results within 30 days of consistent use'
        },
        {
            icon: CheckCircle,
            title: 'Improves Milk Quality',
            description: 'Enhanced milk fat content and overall nutritional quality'
        },
        {
            icon: Leaf,
            title: 'Strengthens Immunity',
            description: 'Reduces veterinary costs with natural health support'
        },
        {
            icon: CheckCircle,
            title: '100% Natural Formula',
            description: 'No side effects, chemical-free herbal formulation'
        }
    ];

    const ingredients = [
        { name: 'Shatavari', benefit: 'Improves digestion and milk production' },
        { name: 'Ashwagandha', benefit: 'Strengthens immunity and reduces stress' },
        { name: 'Fenugreek', benefit: 'Enhances reproductive health and milk quality' }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                                FEATURED PRODUCT
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                                Milkish – Herbal Animal Feed
                            </h1>
                            <p className="text-xl text-gray-100 mb-6 leading-relaxed">
                                Transform your dairy farming with Milkish, our scientifically formulated herbal feed supplement. Trusted by over 5,000 farmers across India, Milkish combines traditional Ayurvedic herbs with modern nutrition science to naturally boost milk yield by up to 20%.
                            </p>
                            <div className="flex items-center gap-3 mb-8">
                                <Users className="w-6 h-6" />
                                <span className="text-lg font-semibold">Trusted by 5,000+ farmers across India</span>
                            </div>
                            <CTAButton to="/contact" variant="secondary" size="large">
                                Contact for Pricing
                            </CTAButton>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12">
                            <div className="aspect-square bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center">
                                <img
                                    src="/assets/images/milkish-product.png"
                                    alt="Milkish Product"
                                    className="w-full h-full object-cover rounded-xl"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML = '<div class="text-white text-8xl font-bold opacity-30">M</div>';
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Benefits Grid */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark text-center mb-12">
                        Key Benefits
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4">
                                    <benefit.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-dark mb-2">{benefit.title}</h3>
                                <p className="text-slate">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Ingredients Showcase */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-4">
                            Natural Herbal Ingredients
                        </h2>
                        <p className="text-xl text-slate">
                            Our unique blend includes herbs like Shatavari, Ashwagandha, and Fenugreek, which improve digestion, strengthen immunity, and enhance reproductive health in cattle and buffaloes. Safe, chemical-free, and cost-effective for progressive farmers.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {ingredients.map((ingredient, index) => (
                            <div key={index} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Leaf className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-dark text-center mb-2">
                                    {ingredient.name}
                                </h3>
                                <p className="text-slate text-center">
                                    {ingredient.benefit}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Results Section */}
            <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-700 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                        Proven Results
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                            <div className="text-5xl font-bold mb-2">15-20%</div>
                            <div className="text-xl">Increase in milk production within 30 days</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                            <div className="text-5xl font-bold mb-2">100%</div>
                            <div className="text-xl">Natural herbal formulation with no side effects</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                        Ready to Transform Your Dairy Farming?
                    </h2>
                    <p className="text-xl text-slate mb-8">
                        Join thousands of farmers who trust Milkish for better milk production and healthier animals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/contact" variant="primary" size="large">
                            Contact for Pricing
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

export default ProductMilkish;
