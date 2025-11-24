import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router';
import { ShoppingBag, Search, Menu, User, X, Heart } from 'lucide-react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Effect to handle scroll animation
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const cartCount = 3; // Example data

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        { name: "About", path: "/About" },
        { name: "Contect", path: "/Contect" },
    ];

    return (
        <>
            {/* Main Floating Container */}
            <div className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${scrolled ? 'pt-2' : 'pt-6'}`}>
                
                {/* The "Island" */}
                <nav className={`
                    relative flex items-center justify-between px-6 
                    transition-all duration-300 ease-in-out
                    ${scrolled 
                        ? 'w-[95%] md:w-[90%] h-16 rounded-2xl bg-base-100/90 shadow-lg border border-base-200 backdrop-blur-xl' 
                        : 'w-[95%] md:w-[85%] h-20 rounded-3xl bg-base-100/60 shadow-md border border-white/20 backdrop-blur-md'
                    }
                `}>
                    
                    {/* 1. Logo Section - Gradient Text */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-2xl font-black tracking-tighter group flex items-center gap-1">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary group-hover:from-secondary group-hover:to-primary transition-all duration-500">
                                EASYMART
                            </span>
                            <div className="h-2 w-2 rounded-full bg-primary mt-3 animate-pulse"></div>
                        </Link>
                    </div>

                    {/* 2. Center Navigation - Desktop */}
                    <div className="hidden lg:flex items-center gap-1 bg-base-200/50 p-1.5 rounded-full border border-white/10">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => `
                                    px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
                                    ${isActive 
                                        ? 'bg-white shadow-sm text-black' 
                                        : 'text-base-content/70 hover:text-primary hover:bg-white/50'
                                    }
                                `}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* 3. Right Actions */}
                    <div className="flex items-center gap-2 md:gap-4">
                        
                        {/* Expandable Search Input */}
                        <div className="hidden md:flex items-center group relative">
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                className="input input-sm h-10 w-0 group-hover:w-40 focus:w-40 bg-transparent border-b border-transparent focus:border-primary transition-all duration-300 pl-0 focus:pl-2 outline-none"
                            />
                            <button className="btn btn-circle btn-ghost btn-sm">
                                <Search className="w-5 h-5 opacity-70" />
                            </button>
                        </div>

                        {/* Icons Group */}
                        <div className="flex items-center gap-2 border-l border-base-content/10 pl-4">
                            <button className="btn btn-ghost btn-circle btn-sm hidden sm:flex">
                                <Heart className="w-5 h-5 opacity-70 hover:text-red-500 transition-colors" />
                            </button>

                            <Link to="/carts" className="btn btn-ghost btn-circle btn-sm relative group">
                                <ShoppingBag className="w-5 h-5 opacity-70 group-hover:text-primary transition-colors" />
                                <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-base-100 transform group-hover:scale-125 transition-transform">
                                    {cartCount}
                                </span>
                            </Link>
                            
                            {/* Mobile Menu Toggle */}
                            <button 
                                className="btn btn-ghost btn-circle btn-sm lg:hidden"
                                onClick={() => setIsMobileMenuOpen(true)}
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </nav>
            </div>

            {/* 4. Full Screen Mobile Menu Overlay (Unique Animation) */}
            <div className={`fixed inset-0 z-[60] bg-base-100/95 backdrop-blur-3xl transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
                
                <div className="absolute top-6 right-6">
                    <button onClick={() => setIsMobileMenuOpen(false)} className="btn btn-circle btn-outline">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex flex-col items-center justify-center h-full gap-8">
                    {navLinks.map((link, idx) => (
                        <Link 
                            key={link.name}
                            to={link.path} 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-4xl font-bold hover:text-primary transition-colors hover:scale-110 transform duration-300"
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="flex gap-4 mt-8">
                        <button className="btn btn-wide btn-primary rounded-full">Login / Register</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;