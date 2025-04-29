import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-blue-600 py-4'}`}>
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isScrolled ? 'bg-blue-600' : 'bg-white'} shadow-lg transform transition-transform duration-300 hover:scale-110`}>
                            <span className={`text-xl font-bold ${isScrolled ? 'text-white' : 'text-blue-700'} font-serif`}>PAE</span>
                        </div>
                        <div>
                            <h1 className={`text-2xl font-bold ${isScrolled ? 'text-blue-600' : 'text-white'} font-serif tracking-wide`}>
                                Pathways Academy
                                <span className="text-yellow-400 ml-1">of Excellence</span>
                            </h1>
                            <p className={`text-xs hidden md:block ${isScrolled ? 'text-gray-600' : 'text-blue-100'} italic`}>Nurturing Minds, Inspiring Futures Since 1995</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-1">
                        <Link
                            to="/"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/')
                                ? (isScrolled ? 'text-blue-600 bg-blue-50' : 'text-white bg-blue-700')
                                : (isScrolled ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' : 'text-blue-100 hover:text-white hover:bg-blue-700')
                                }`}
                        >
                            Home
                        </Link>
                        <Link
                            to="/about"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/about')
                                ? (isScrolled ? 'text-blue-600 bg-blue-50' : 'text-white bg-blue-700')
                                : (isScrolled ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' : 'text-blue-100 hover:text-white hover:bg-blue-700')
                                }`}
                        >
                            About Us
                        </Link>
                        <Link
                            to="/academics"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/academics')
                                ? (isScrolled ? 'text-blue-600 bg-blue-50' : 'text-white bg-blue-700')
                                : (isScrolled ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' : 'text-blue-100 hover:text-white hover:bg-blue-700')
                                }`}
                        >
                            Academics
                        </Link>
                        <Link
                            to="/teaching-methods"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/teaching-methods')
                                ? (isScrolled ? 'text-blue-600 bg-blue-50' : 'text-white bg-blue-700')
                                : (isScrolled ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' : 'text-blue-100 hover:text-white hover:bg-blue-700')
                                }`}
                        >
                            Teaching Methods
                        </Link>
                        <Link
                            to="/admission"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/admission')
                                ? (isScrolled ? 'text-blue-600 bg-blue-50' : 'text-white bg-blue-700')
                                : (isScrolled ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' : 'text-blue-100 hover:text-white hover:bg-blue-700')
                                }`}
                        >
                            Admission
                        </Link>
                        <Link
                            to="/contact"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/contact')
                                ? (isScrolled ? 'text-blue-600 bg-blue-50' : 'text-white bg-blue-700')
                                : (isScrolled ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' : 'text-blue-100 hover:text-white hover:bg-blue-700')
                                }`}
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* Top Right Info */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className={`flex items-center ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                            </svg>
                            <span className="text-sm">+880 1234 567890</span>
                        </div>
                        <Link
                            to="/admission"
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${isScrolled
                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                : 'bg-white text-blue-600 hover:bg-blue-50'
                                }`}
                        >
                            Apply for Admission
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className={`p-2 rounded-md focus:outline-none ${isScrolled ? 'text-blue-600 hover:bg-blue-50' : 'text-white hover:bg-blue-700'}`}
                        >
                            <svg
                                className={`h-6 w-6 ${isMenuOpen ? 'hidden' : 'block'}`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                            <svg
                                className={`h-6 w-6 ${isMenuOpen ? 'block' : 'hidden'}`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-screen opacity-100 py-4' : 'max-h-0 opacity-0'}`}>
                    <div className={`rounded-lg p-4 mt-2 shadow-lg ${isScrolled ? 'bg-white' : 'bg-blue-700'}`}>
                        <nav className="flex flex-col space-y-2">
                            <Link
                                to="/"
                                className={`px-3 py-2 rounded-md text-base font-medium ${isActive('/')
                                    ? (isScrolled ? 'bg-blue-50 text-blue-600' : 'bg-blue-800 text-white')
                                    : (isScrolled ? 'text-gray-700 hover:bg-blue-50' : 'text-blue-100 hover:bg-blue-800')
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                to="/about"
                                className={`px-3 py-2 rounded-md text-base font-medium ${isActive('/about')
                                    ? (isScrolled ? 'bg-blue-50 text-blue-600' : 'bg-blue-800 text-white')
                                    : (isScrolled ? 'text-gray-700 hover:bg-blue-50' : 'text-blue-100 hover:bg-blue-800')
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                About Us
                            </Link>
                            <Link
                                to="/academics"
                                className={`px-3 py-2 rounded-md text-base font-medium ${isActive('/academics')
                                    ? (isScrolled ? 'bg-blue-50 text-blue-600' : 'bg-blue-800 text-white')
                                    : (isScrolled ? 'text-gray-700 hover:bg-blue-50' : 'text-blue-100 hover:bg-blue-800')
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Academics
                            </Link>
                            <Link
                                to="/teaching-methods"
                                className={`px-3 py-2 rounded-md text-base font-medium ${isActive('/teaching-methods')
                                    ? (isScrolled ? 'bg-blue-50 text-blue-600' : 'bg-blue-800 text-white')
                                    : (isScrolled ? 'text-gray-700 hover:bg-blue-50' : 'text-blue-100 hover:bg-blue-800')
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Teaching Methods
                            </Link>
                            <Link
                                to="/admission"
                                className={`px-3 py-2 rounded-md text-base font-medium ${isActive('/admission')
                                    ? (isScrolled ? 'bg-blue-50 text-blue-600' : 'bg-blue-800 text-white')
                                    : (isScrolled ? 'text-gray-700 hover:bg-blue-50' : 'text-blue-100 hover:bg-blue-800')
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Admission
                            </Link>
                            <Link
                                to="/contact"
                                className={`px-3 py-2 rounded-md text-base font-medium ${isActive('/contact')
                                    ? (isScrolled ? 'bg-blue-50 text-blue-600' : 'bg-blue-800 text-white')
                                    : (isScrolled ? 'text-gray-700 hover:bg-blue-50' : 'text-blue-100 hover:bg-blue-800')
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contact
                            </Link>
                            <div className="pt-4 border-t border-blue-800">
                                <div className={`flex items-center ${isScrolled ? 'text-gray-700' : 'text-white'} mb-3`}>
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                    </svg>
                                    <span className="text-sm">+880 1234 567890</span>
                                </div>
                                <Link
                                    to="/admission"
                                    className={`block w-full text-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${isScrolled
                                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                                        : 'bg-white text-blue-600 hover:bg-blue-50'
                                        }`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Apply for Admission
                                </Link>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;