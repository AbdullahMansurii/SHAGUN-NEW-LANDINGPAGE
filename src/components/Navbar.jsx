import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProductsOpen, setIsProductsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const products = [
        { name: 'Milkish Herbal Feed', path: '/products/milkish' },
        { name: 'Eletrowave Ionizer', path: '/products/eletrowave' },
        { name: 'Smart Auto Switches', path: '/products/smart-switches' },
        { name: 'Vira Electric 2-Wheeler', path: '/products/vira' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled
                ? 'glass-card-dark shadow-lg'
                : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-primary rounded-xl blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <span className="text-2xl font-display font-bold bg-gradient-to-r from-white via-primary-light to-secondary bg-clip-text text-transparent">
                            Shagun
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className={`font-medium transition-all duration-300 hover:text-primary-light relative group ${location.pathname === '/' ? 'text-primary-light' : 'text-gray-300'
                                }`}
                        >
                            Home
                            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-primary transform origin-left transition-transform duration-300 ${location.pathname === '/' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}></span>
                        </Link>

                        {/* Products Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setIsProductsOpen(true)}
                            onMouseLeave={() => setIsProductsOpen(false)}
                        >
                            <button
                                className={`font-medium transition-all duration-300 hover:text-primary-light flex items-center gap-1 relative group ${location.pathname.includes('/products') ? 'text-primary-light' : 'text-gray-300'
                                    }`}
                            >
                                Products
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isProductsOpen ? 'rotate-180' : ''}`} />
                                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-primary transform origin-left transition-transform duration-300 ${location.pathname.includes('/products') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                    }`}></span>
                            </button>

                            {isProductsOpen && (
                                <div className="absolute top-full left-0 mt-4 w-64 glass-card-dark rounded-xl shadow-glow py-3 animate-slide-up">
                                    <Link
                                        to="/products"
                                        className="block px-5 py-3 text-white hover:bg-white/10 hover:text-primary-light font-semibold transition-all duration-300 border-b border-white/10"
                                    >
                                        All Products
                                    </Link>
                                    {products.map((product) => (
                                        <Link
                                            key={product.path}
                                            to={product.path}
                                            className="block px-5 py-3 text-gray-300 hover:bg-white/10 hover:text-primary-light transition-all duration-300"
                                        >
                                            {product.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Link
                            to="/token-rewards"
                            className={`font-medium transition-all duration-300 hover:text-primary-light relative group ${location.pathname === '/token-rewards' ? 'text-primary-light' : 'text-gray-300'
                                }`}
                        >
                            Token Rewards
                            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-primary transform origin-left transition-transform duration-300 ${location.pathname === '/token-rewards' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}></span>
                        </Link>

                        <Link
                            to="/about"
                            className={`font-medium transition-all duration-300 hover:text-primary-light relative group ${location.pathname === '/about' ? 'text-primary-light' : 'text-gray-300'
                                }`}
                        >
                            About
                            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-primary transform origin-left transition-transform duration-300 ${location.pathname === '/about' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}></span>
                        </Link>

                        <Link
                            to="/contact"
                            className={`font-medium transition-all duration-300 hover:text-primary-light relative group ${location.pathname === '/contact' ? 'text-primary-light' : 'text-gray-300'
                                }`}
                        >
                            Contact
                            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-primary transform origin-left transition-transform duration-300 ${location.pathname === '/contact' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}></span>
                        </Link>

                        <Link
                            to="/contact"
                            className="relative group bg-gradient-primary text-white px-6 py-2.5 rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:scale-105 shadow-glow hover:shadow-glow-pink"
                        >
                            <span className="relative z-10">Get Started</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden glass-card-dark border-t border-white/10 animate-slide-up">
                    <div className="px-4 py-4 space-y-3">
                        <Link to="/" className="block py-3 text-white hover:text-primary-light font-medium transition-colors">
                            Home
                        </Link>

                        <div>
                            <button
                                onClick={() => setIsProductsOpen(!isProductsOpen)}
                                className="flex items-center justify-between w-full py-3 text-white hover:text-primary-light font-medium transition-colors"
                            >
                                Products
                                <ChevronDown className={`w-4 h-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isProductsOpen && (
                                <div className="pl-4 space-y-2 mt-2 animate-slide-up">
                                    <Link to="/products" className="block py-2 text-gray-300 hover:text-primary-light transition-colors">
                                        All Products
                                    </Link>
                                    {products.map((product) => (
                                        <Link
                                            key={product.path}
                                            to={product.path}
                                            className="block py-2 text-gray-300 hover:text-primary-light transition-colors"
                                        >
                                            {product.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Link to="/token-rewards" className="block py-3 text-white hover:text-primary-light font-medium transition-colors">
                            Token Rewards
                        </Link>

                        <Link to="/about" className="block py-3 text-white hover:text-primary-light font-medium transition-colors">
                            About
                        </Link>

                        <Link to="/contact" className="block py-3 text-white hover:text-primary-light font-medium transition-colors">
                            Contact
                        </Link>

                        <Link
                            to="/contact"
                            className="block text-center bg-gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-glow transition-all mt-4"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
