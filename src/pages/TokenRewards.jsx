import { ShoppingCart, Wallet, TrendingUp, Smartphone, Shield, CheckCircle } from 'lucide-react';
import CTAButton from '../components/CTAButton';

const TokenRewards = () => {
    const steps = [
        {
            number: '01',
            icon: ShoppingCart,
            title: 'Purchase Any Shagun Product',
            description: 'Buy Milkish, Eletrowave, Smart Switches, or Vira from our website or authorised dealers. Every product comes with complimentary Shagun Tokens based on purchase value.'
        },
        {
            number: '02',
            icon: Wallet,
            title: 'Receive Free Shagun Tokens',
            description: 'Your tokens are credited to your secure digital wallet immediately after purchase confirmation. Track your token balance anytime through our mobile app or website dashboard.'
        },
        {
            number: '03',
            icon: TrendingUp,
            title: 'Mine Monthly to Earn Rewards',
            description: 'Activate monthly mining through your account. Your tokens generate rewards each month, which can be accumulated, redeemed for product discounts, or withdrawn as per terms.'
        }
    ];

    const benefits = [
        {
            icon: TrendingUp,
            title: 'Loyalty Rewards That Grow',
            description: 'Your tokens appreciate over time, generating ongoing value month after month.'
        },
        {
            icon: Smartphone,
            title: 'Easy Tracking',
            description: 'Monitor your token balance and mining rewards through our mobile app and website dashboard.'
        },
        {
            icon: Shield,
            title: 'Transparent & Secure',
            description: 'Simple, transparent system designed to benefit long-term customers with secure digital wallets.'
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-gold-dark to-gold text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                            SHAGUN TOKEN REWARDS
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Buy Products, Earn Tokens, Mine Rewards
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Shagun Token is our way of saying thank you for choosing quality products. Every product purchase includes free Shagun Tokens that function as a loyalty reward. These tokens can be mined monthly, generating additional rewards that grow over time. It's simple, transparent, and designed to benefit long-term customers.
                        </p>
                    </div>
                </div>
            </section>

            {/* 3-Step Process */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark text-center mb-12">
                        How It Works
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                {/* Connector Line (hidden on mobile, shown on md+) */}
                                {index < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-gold to-gold-light z-0"></div>
                                )}

                                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all relative z-10">
                                    <div className="w-16 h-16 bg-gradient-to-br from-gold to-gold-light rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
                                        {step.number}
                                    </div>

                                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-gold rounded-lg flex items-center justify-center mx-auto mb-4">
                                        <step.icon className="w-6 h-6 text-white" />
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-dark text-center mb-3">
                                        {step.title}
                                    </h3>

                                    <p className="text-slate text-center leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-4">
                            Token Rewards Benefits
                        </h2>
                        <p className="text-xl text-slate">
                            More than just a purchase - it's an investment in ongoing value.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="bg-gradient-to-br from-gray-50 to-gold/5 rounded-xl p-8 border-2 border-gold/20 hover:border-gold/40 transition-all">
                                <div className="w-14 h-14 bg-gradient-to-br from-primary to-gold rounded-lg flex items-center justify-center mb-4">
                                    <benefit.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-dark mb-3">
                                    {benefit.title}
                                </h3>
                                <p className="text-slate leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                        What You Can Do With Your Tokens
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                            <CheckCircle className="w-10 h-10 mb-4" />
                            <h3 className="text-lg font-bold mb-2">Monthly Mining</h3>
                            <p className="text-white/80">Generate ongoing rewards each month</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                            <CheckCircle className="w-10 h-10 mb-4" />
                            <h3 className="text-lg font-bold mb-2">Accumulate Value</h3>
                            <p className="text-white/80">Let your rewards grow over time</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                            <CheckCircle className="w-10 h-10 mb-4" />
                            <h3 className="text-lg font-bold mb-2">Redeem for Discounts</h3>
                            <p className="text-white/80">Use tokens for product discounts</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                            <CheckCircle className="w-10 h-10 mb-4" />
                            <h3 className="text-lg font-bold mb-2">Withdraw Rewards</h3>
                            <p className="text-white/80">Withdraw as per terms and conditions</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How to Track */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                        <div className="text-center mb-8">
                            <Smartphone className="w-16 h-16 text-gold mx-auto mb-4" />
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mb-4">
                                Track Your Tokens Anytime
                            </h2>
                            <p className="text-xl text-slate">
                                Monitor your token balance, mining rewards, and transaction history through our mobile app and website dashboard. Everything is transparent and accessible 24/7.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-gradient-to-br from-primary/5 to-gold/5 rounded-xl p-6 border-2 border-primary/20">
                                <h3 className="font-bold text-slate-dark mb-2">Mobile App</h3>
                                <p className="text-slate">Download our app for iOS and Android to manage your tokens on the go</p>
                            </div>
                            <div className="bg-gradient-to-br from-primary/5 to-gold/5 rounded-xl p-6 border-2 border-primary/20">
                                <h3 className="font-bold text-slate-dark mb-2">Website Dashboard</h3>
                                <p className="text-slate">Access your account dashboard from any browser for full control</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-gold-dark to-gold text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Start Earning With Your First Purchase
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Every Shagun product comes with free tokens. The sooner you start, the more you earn.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <CTAButton to="/products" variant="primary" size="large">
                            View Products
                        </CTAButton>
                        <CTAButton to="/contact" variant="outline" size="large">
                            Learn More
                        </CTAButton>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TokenRewards;
