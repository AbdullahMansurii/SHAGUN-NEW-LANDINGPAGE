import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ProductCard = ({ name, description, benefits, linkTo, imageColor, image }) => {
    return (
        <div className="group relative">
            {/* Glow effect on hover */}
            <div className="absolute -inset-0.5 bg-gradient-primary rounded-2xl opacity-0 group-hover:opacity-75 blur transition-all duration-500"></div>

            <div className="relative glass-card rounded-2xl overflow-hidden hover:bg-white/15 transition-all duration-500 h-full">
                {/* Image/Gradient Section */}
                <div
                    className={`h-48 ${imageColor || 'bg-gradient-primary'} flex items-center justify-center relative overflow-hidden`}
                >
                    {image ? (
                        <img src={image} alt={name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-white text-6xl font-bold opacity-20">
                            {name.charAt(0)}
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent"></div>

                    {/* Floating particles effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-float"></div>
                        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-white rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
                        <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-white rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                    <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:bg-gradient-to-r group-hover:from-primary-light group-hover:to-secondary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                        {name}
                    </h3>
                    <p className="text-gray-400 mb-4 leading-relaxed">
                        {description}
                    </p>

                    {/* Benefits */}
                    {benefits && benefits.length > 0 && (
                        <ul className="space-y-2 mb-6">
                            {benefits.slice(0, 3).map((benefit, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-primary mt-1.5 flex-shrink-0 group-hover:shadow-glow transition-all"></div>
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Learn More Button */}
                    <Link
                        to={linkTo}
                        className="inline-flex items-center gap-2 text-primary-light font-semibold hover:gap-3 transition-all group/btn"
                    >
                        Learn More
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
