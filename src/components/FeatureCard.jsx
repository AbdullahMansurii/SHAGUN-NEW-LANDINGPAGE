const FeatureCard = ({ icon: Icon, title, description, link }) => {
    return (
        <div className="group relative">
            {/* Glow effect */}
            <div className="absolute -inset-0.5 bg-gradient-accent rounded-xl opacity-0 group-hover:opacity-75 blur transition-all duration-500"></div>

            <div className="relative glass-card rounded-xl p-6 hover:bg-white/15 transition-all duration-500 h-full">
                {Icon && (
                    <div className="relative mb-4">
                        <div className="absolute inset-0 bg-gradient-primary rounded-lg blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-pink group-hover:scale-110 transition-all duration-300">
                            <Icon className="w-7 h-7 text-white" />
                        </div>
                    </div>
                )}

                <h3 className="text-xl font-bold text-white mb-3 group-hover:bg-gradient-to-r group-hover:from-primary-light group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-4">
                    {description}
                </p>

                {link && (
                    <a
                        href={link}
                        className="text-primary-light font-semibold hover:text-secondary transition-colors inline-flex items-center gap-1 group/link"
                    >
                        Learn more
                        <span className="group-hover/link:translate-x-1 transition-transform inline-block">→</span>
                    </a>
                )}
            </div>
        </div>
    );
};

export default FeatureCard;
