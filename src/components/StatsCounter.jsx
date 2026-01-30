import { useState, useEffect, useRef } from 'react';

const StatsCounter = ({ targetNumber, label, suffix = '', icon: Icon }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => {
            if (counterRef.current) {
                observer.unobserve(counterRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        const duration = 2000;
        const steps = 60;
        const increment = targetNumber / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= targetNumber) {
                setCount(targetNumber);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [isVisible, targetNumber]);

    return (
        <div ref={counterRef} className="text-center group">
            {Icon && (
                <div className="flex justify-center mb-4">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-primary rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow group-hover:shadow-glow-pink group-hover:scale-110 transition-all duration-300">
                            <Icon className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>
            )}

            <div className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary-light via-secondary to-accent bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                {count.toLocaleString()}{suffix}
            </div>

            <div className="text-gray-400 font-medium text-lg">
                {label}
            </div>
        </div>
    );
};

export default StatsCounter;
