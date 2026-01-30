import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTAButton = ({
    children,
    variant = 'primary',
    size = 'medium',
    icon,
    onClick,
    href,
    to,
    className = ''
}) => {
    const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 hover:scale-105 relative overflow-hidden group';

    const variants = {
        primary: 'bg-gradient-primary text-white shadow-glow hover:shadow-glow-pink',
        secondary: 'bg-gradient-secondary text-white shadow-glow-pink hover:shadow-glow-cyan',
        accent: 'bg-gradient-accent text-white shadow-glow-cyan hover:shadow-glow',
        outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white hover:border-transparent shadow-glow',
        glass: 'glass-card text-white hover:bg-white/20',
    };

    const sizes = {
        small: 'px-4 py-2 text-sm',
        medium: 'px-6 py-3 text-base',
        large: 'px-8 py-4 text-lg',
    };

    const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

    const Icon = icon || ArrowRight;

    const content = (
        <>
            <span className="relative z-10 flex items-center gap-2">
                {children}
                <Icon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            {variant === 'primary' && (
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
            {variant === 'secondary' && (
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
            {variant === 'accent' && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
        </>
    );

    if (to) {
        return (
            <Link to={to} className={classes}>
                {content}
            </Link>
        );
    }

    if (href) {
        return (
            <a href={href} className={classes}>
                {content}
            </a>
        );
    }

    return (
        <button onClick={onClick} className={classes}>
            {content}
        </button>
    );
};

export default CTAButton;
