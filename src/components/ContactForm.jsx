import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const ContactForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        productInterest: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const productOptions = [
        'Milkish Herbal Feed',
        'Eletrowave Ionizer',
        'Smart Auto Switches',
        'Vira Electric 2-Wheeler',
        'Token Information',
        'General Inquiry'
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone is required';
        } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Phone must be 10 digits';
        }
        if (!formData.productInterest) newErrors.productInterest = 'Please select a product interest';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            if (onSubmit) onSubmit(formData);
            setTimeout(() => {
                setFormData({ name: '', email: '', phone: '', productInterest: '', message: '' });
                setIsSuccess(false);
            }, 3000);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="glass-card border-2 border-primary rounded-xl p-8 text-center animate-scale-in">
                <div className="relative inline-block mb-4">
                    <div className="absolute inset-0 bg-gradient-primary rounded-full blur-lg opacity-75"></div>
                    <CheckCircle className="relative w-20 h-20 text-primary-light" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent mb-2">
                    Thank You!
                </h3>
                <p className="text-gray-400">
                    Your message has been sent successfully. We'll get back to you soon!
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
                <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                    Name <span className="text-secondary">*</span>
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 glass-card border-2 rounded-xl focus:outline-none focus:border-primary focus:shadow-glow transition-all text-white placeholder-gray-500 ${errors.name ? 'border-secondary' : 'border-white/20'
                        }`}
                    placeholder="Your full name"
                />
                {errors.name && <p className="text-secondary text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                    Email <span className="text-secondary">*</span>
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 glass-card border-2 rounded-xl focus:outline-none focus:border-primary focus:shadow-glow transition-all text-white placeholder-gray-500 ${errors.email ? 'border-secondary' : 'border-white/20'
                        }`}
                    placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-secondary text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                    Phone <span className="text-secondary">*</span>
                </label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 glass-card border-2 rounded-xl focus:outline-none focus:border-primary focus:shadow-glow transition-all text-white placeholder-gray-500 ${errors.phone ? 'border-secondary' : 'border-white/20'
                        }`}
                    placeholder="10-digit mobile number"
                />
                {errors.phone && <p className="text-secondary text-sm mt-1">{errors.phone}</p>}
            </div>

            {/* Product Interest */}
            <div>
                <label htmlFor="productInterest" className="block text-sm font-semibold text-white mb-2">
                    Product Interest <span className="text-secondary">*</span>
                </label>
                <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 glass-card border-2 rounded-xl focus:outline-none focus:border-primary focus:shadow-glow transition-all text-white ${errors.productInterest ? 'border-secondary' : 'border-white/20'
                        }`}
                >
                    <option value="" className="bg-dark text-gray-400">Select a product...</option>
                    {productOptions.map((option) => (
                        <option key={option} value={option} className="bg-dark text-white">
                            {option}
                        </option>
                    ))}
                </select>
                {errors.productInterest && <p className="text-secondary text-sm mt-1">{errors.productInterest}</p>}
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                    Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 glass-card border-2 border-white/20 rounded-xl focus:outline-none focus:border-primary focus:shadow-glow transition-all resize-none text-white placeholder-gray-500"
                    placeholder="Tell us more about your requirements..."
                ></textarea>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-primary text-white py-4 rounded-xl font-semibold hover:shadow-glow-pink transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 relative overflow-hidden group"
            >
                <span className="relative z-10 flex items-center gap-2">
                    {isSubmitting ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Sending...
                        </>
                    ) : (
                        <>
                            Send Message
                            <Send className="w-5 h-5" />
                        </>
                    )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
        </form>
    );
};

export default ContactForm;
