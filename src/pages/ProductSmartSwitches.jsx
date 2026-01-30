import { Smartphone, Clock, Zap, Wifi, CheckCircle } from 'lucide-react';
import CTAButton from '../components/CTAButton';

const ProductSmartSwitches = () => {
    const features = [
        {
            icon: Wifi,
            title: 'WiFi-Enabled Control',
            description: 'Control via Android and iOS apps from anywhere'
        },
        {
            icon: Clock,
            title: 'Schedule On/Off Times',
            description: 'Prevent energy wastage with automated scheduling'
        },
        {
            icon: Zap,
            title: 'Touch-Screen Enabled',
            description: 'Smooth and instant operation with touch controls'
        },
        {
            icon: Smartphone,
            title: 'Remote Operation',
            description: 'Operate switches remotely using your mobile phone'
        }
    ];

    const benefits = [
        'Up to 30% reduction in electricity bills',
        'Easy installation without rewiring',
        'Compatible with existing electrical systems',
        'Perfect for busy professionals and elderly family members',
        'Ideal for energy-conscious businesses',
        'Set timers for lights, fans, geysers, and more'
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-purple-600 to-pink-700 text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                                FEATURED PRODUCT
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                                Shagun Smart Auto Switches
                            </h1>
                            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                                Take control of your energy consumption with Shagun Smart Auto Switches, the intelligent solution for modern homes and businesses. Our IoT-enabled switches allow you to schedule, monitor, and control all electrical appliances from your smartphone, reducing electricity waste by up to 30%.
                            </p>
                            <CTAButton to="/contact" variant="secondary" size="large">
                                Get Demo
                            </CTAButton>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12">
                            <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-600 rounded-xl flex items-center justify-center">
                                <img
                                    src="/assets/images/smart-switches-product.png"
                                    alt="Smart Switches Product"
                                    className="w-full h-full object-cover rounded-xl"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML = '<div class="text-white text-8xl font-bold opacity-30">S</div>';
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark text-center mb-12">
                        Smart Features
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-dark mb-2">{feature.title}</h3>
                                <p className="text-slate">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits & Installation */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                                Save Energy, Save Money
                            </h2>
                            <p className="text-xl text-slate mb-8">
                                Easy to install without rewiring, these switches work with existing electrical systems and connect seamlessly to your WiFi. Set timers for lights, fans, geysers, and more. Perfect for busy professionals, elderly family members, and energy-conscious businesses looking to optimise power usage.
                            </p>

                            <div className="space-y-3">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-dark">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-slate-dark mb-6">How It Works</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                        1
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Install Switches</div>
                                        <div className="text-slate">Easy installation without any rewiring required</div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                        2
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Connect to WiFi</div>
                                        <div className="text-slate">Seamlessly connect switches to your home WiFi network</div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                        3
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Control via App</div>
                                        <div className="text-slate">Download the app and control from anywhere</div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                        4
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Set Schedules</div>
                                        <div className="text-slate">Create automated schedules to save energy</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Energy Savings */}
            <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-700 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">
                        Proven Energy Savings
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                            <div className="text-5xl font-bold mb-2">30%</div>
                            <div className="text-xl">Reduction in electricity bills</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                            <div className="text-5xl font-bold mb-2">24/7</div>
                            <div className="text-xl">Remote control from anywhere</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                        Ready to Automate Your Home?
                    </h2>
                    <p className="text-xl text-slate mb-8">
                        Start saving energy and money with Shagun Smart Auto Switches today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/contact" variant="primary" size="large">
                            Request Demo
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

export default ProductSmartSwitches;
