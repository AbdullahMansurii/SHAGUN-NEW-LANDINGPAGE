import { Target, Heart, Lightbulb, Users, TrendingUp, MapPin } from 'lucide-react';
import CTAButton from '../components/CTAButton';
import StatsCounter from '../components/StatsCounter';

const About = () => {
    const values = [
        {
            icon: TrendingUp,
            title: 'Sustainable Growth',
            description: 'We believe in building long-term value for our customers and communities through sustainable business practices.'
        },
        {
            icon: Heart,
            title: 'Customer Loyalty',
            description: 'Our token rewards system reflects our commitment to rewarding customer loyalty and building lasting relationships.'
        },
        {
            icon: Lightbulb,
            title: 'Innovative Solutions',
            description: 'We develop practical innovations that address real needs across agriculture, wellness, energy, and transport.'
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary to-primary-dark text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                            ABOUT SHAGUN
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Building a Better Tomorrow
                        </h1>
                        <p className="text-xl text-gray-200 leading-relaxed">
                            Shagun was founded with a vision to deliver practical, high-quality products that improve everyday life for Indian families and businesses. We believe in sustainable growth, customer loyalty, and innovative solutions that address real needs.
                        </p>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                                <Target className="w-4 h-4" />
                                OUR VISION
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                                Practical Products for Real Needs
                            </h2>
                            <p className="text-lg text-slate leading-relaxed mb-6">
                                Shagun was founded with a vision to deliver practical, high-quality products that improve everyday life for Indian families and businesses. We believe in sustainable growth, customer loyalty, and innovative solutions that address real needs.
                            </p>
                            <p className="text-lg text-slate leading-relaxed">
                                Our diverse product portfolio reflects our commitment to excellence across multiple sectors – from agriculture to wellness, energy efficiency to sustainable transport. Each product is carefully developed, thoroughly tested, and backed by genuine customer support.
                            </p>
                        </div>

                        <div className="bg-gradient-to-br from-primary/5 to-gold/5 rounded-2xl p-8 border-2 border-primary/20">
                            <h3 className="text-2xl font-bold text-slate-dark mb-6">Our Approach</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Quality First</div>
                                        <div className="text-slate">Every product undergoes rigorous testing and quality control</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Customer-Centric</div>
                                        <div className="text-slate">We listen to our customers and continuously improve</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Innovation Driven</div>
                                        <div className="text-slate">Combining traditional wisdom with modern technology</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                    <div>
                                        <div className="font-semibold text-slate-dark mb-1">Long-term Value</div>
                                        <div className="text-slate">Building relationships, not just transactions</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Company Values */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-xl text-slate max-w-3xl mx-auto">
                            The principles that guide everything we do at Shagun.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all">
                                <div className="w-14 h-14 bg-gradient-to-br from-primary to-gold rounded-lg flex items-center justify-center mb-4">
                                    <value.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-dark mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-slate leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Multi-sector Commitment */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-4">
                            Multi-Sector Excellence
                        </h2>
                        <p className="text-xl text-slate">
                            Our diverse product portfolio reflects our commitment to excellence across multiple sectors.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                            <h3 className="text-lg font-bold text-slate-dark mb-2">Agriculture</h3>
                            <p className="text-slate">Milkish herbal feed for dairy farming excellence</p>
                        </div>

                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
                            <h3 className="text-lg font-bold text-slate-dark mb-2">Wellness</h3>
                            <p className="text-slate">Eletrowave ionizer for family health</p>
                        </div>

                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                            <h3 className="text-lg font-bold text-slate-dark mb-2">Energy Efficiency</h3>
                            <p className="text-slate">Smart switches for intelligent power management</p>
                        </div>

                        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-200">
                            <h3 className="text-lg font-bold text-slate-dark mb-2">Sustainable Transport</h3>
                            <p className="text-slate">Vira electric scooter for eco-friendly commuting</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                        Our Impact
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StatsCounter
                            targetNumber={10000}
                            label="Customers Served"
                            suffix="+"
                            icon={Users}
                        />
                        <StatsCounter
                            targetNumber={28}
                            label="States Covered"
                            suffix=""
                            icon={MapPin}
                        />
                        <StatsCounter
                            targetNumber={5000}
                            label="Farmers Helped"
                            suffix="+"
                            icon={TrendingUp}
                        />
                    </div>
                </div>
            </section>

            {/* Token Ecosystem */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-6">
                        Building Lasting Relationships
                    </h2>
                    <p className="text-xl text-slate mb-8 leading-relaxed">
                        By combining quality products with our unique token reward system, we've created an ecosystem where customers benefit continuously. We're not just selling products; we're building lasting relationships and supporting our customers' growth alongside our own.
                    </p>
                    <p className="text-lg text-slate mb-8">
                        Headquartered in India with a nationwide presence, Shagun continues to expand our product range and service network. We're proud to serve farmers, families, and entrepreneurs who trust us to deliver value, reliability, and innovation.
                    </p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-gold-dark to-gold text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Join Our Growing Community
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Become part of the Shagun family and experience quality products with rewarding benefits.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/products" variant="primary" size="large">
                            Explore Products
                        </CTAButton>
                        <CTAButton to="/contact" variant="outline" size="large">
                            Get in Touch
                        </CTAButton>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
