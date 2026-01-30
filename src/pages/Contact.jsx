import { Mail, Phone, Clock, MapPin } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
    const handleFormSubmit = (formData) => {
        console.log('Form submitted:', formData);
        // Here you would typically send the data to your backend
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary to-primary-dark text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Ready to Experience Shagun?
                        </h1>
                        <p className="text-xl text-gray-200 leading-relaxed">
                            Discover how Shagun products can enhance your life or business whilst earning valuable rewards. Our team is ready to help you choose the right solution, answer questions, and guide you through the simple purchase process.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl shadow-xl p-8">
                            <h2 className="text-2xl font-bold text-slate-dark mb-6">
                                Send Us a Message
                            </h2>
                            <ContactForm onSubmit={handleFormSubmit} />
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-dark mb-6">
                                    Contact Information
                                </h2>
                                <p className="text-slate mb-8">
                                    Have questions? We're here to help! Reach out to us through any of the following channels.
                                </p>
                            </div>

                            {/* Contact Cards */}
                            <div className="space-y-4">
                                {/* Email */}
                                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-gold rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-dark mb-1">Email Us</h3>
                                            <a
                                                href="mailto:info@shagun.co.in"
                                                className="text-primary hover:text-primary-dark transition-colors"
                                            >
                                                info@shagun.co.in
                                            </a>
                                            <p className="text-sm text-slate mt-1">
                                                We'll respond within 24 hours
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-gold rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-dark mb-1">Call Us</h3>
                                            <a
                                                href="tel:1800-SHAGUN-1"
                                                className="text-primary hover:text-primary-dark transition-colors"
                                            >
                                                1800-SHAGUN-1
                                            </a>
                                            <p className="text-sm text-slate mt-1">
                                                Toll-free customer support
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Hours */}
                                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-gold rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Clock className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-dark mb-1">Business Hours</h3>
                                            <p className="text-slate">Monday to Saturday</p>
                                            <p className="text-primary font-semibold">9:00 AM – 6:00 PM</p>
                                            <p className="text-sm text-slate mt-1">
                                                Closed on Sundays and public holidays
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Service Coverage */}
                                <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-xl p-6 shadow-md">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1">Service Coverage</h3>
                                            <p className="text-white/90 text-lg font-semibold">
                                                Pan-India Delivery Available
                                            </p>
                                            <p className="text-sm text-white/80 mt-1">
                                                We deliver to all major cities and towns across India
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Info */}
                            <div className="bg-gold/10 border-2 border-gold/30 rounded-xl p-6">
                                <h3 className="font-bold text-slate-dark mb-3">
                                    Visit Our Website
                                </h3>
                                <p className="text-slate mb-4">
                                    Visit our website to browse products, read detailed specifications, check current offers, and place orders securely online. Delivery available pan-India.
                                </p>
                                <div className="flex gap-3">
                                    <a
                                        href="/products"
                                        className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-dark transition-colors text-sm"
                                    >
                                        Browse All Products
                                    </a>
                                    <a
                                        href="mailto:info@shagun.co.in"
                                        className="inline-flex items-center gap-2 bg-white text-primary border-2 border-primary px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors text-sm"
                                    >
                                        Email Us
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ or Additional CTA */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-slate-dark mb-4">
                        Have Questions About Our Products?
                    </h2>
                    <p className="text-xl text-slate mb-8">
                        Our team of experts is ready to help you find the perfect solution for your needs.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="tel:1800-SHAGUN-1"
                            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-dark transition-all hover:scale-105"
                        >
                            <Phone className="w-5 h-5" />
                            Call Now
                        </a>
                        <a
                            href="/token-rewards"
                            className="inline-flex items-center justify-center gap-2 bg-gold text-white px-8 py-4 rounded-lg font-semibold hover:bg-gold-dark transition-all hover:scale-105"
                        >
                            Learn About Rewards
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
