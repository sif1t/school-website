import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <header className="bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg">
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                        <div className="mr-2">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                                <span className="text-blue-700 text-xl font-bold">BS</span>
                            </div>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Bengali School</h1>
                            <p className="text-xs text-blue-100">Excellence in Education Since 1995</p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:block">
                        <ul className="flex space-x-6">
                            <li><Link to="/" className="hover:text-blue-200 font-medium transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-blue-200 font-medium transition-colors">About</Link></li>
                            <li><Link to="/academics" className="hover:text-blue-200 font-medium transition-colors">Academics</Link></li>
                            <li><Link to="/contact" className="hover:text-blue-200 font-medium transition-colors">Contact</Link></li>
                        </ul>
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={toggleMobileMenu} className="focus:outline-none">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <nav className="mt-4 pb-4 md:hidden">
                        <ul className="flex flex-col space-y-3">
                            <li><Link to="/" className="block py-1 hover:bg-blue-600 px-2 rounded" onClick={toggleMobileMenu}>Home</Link></li>
                            <li><Link to="/about" className="block py-1 hover:bg-blue-600 px-2 rounded" onClick={toggleMobileMenu}>About</Link></li>
                            <li><Link to="/academics" className="block py-1 hover:bg-blue-600 px-2 rounded" onClick={toggleMobileMenu}>Academics</Link></li>
                            <li><Link to="/contact" className="block py-1 hover:bg-blue-600 px-2 rounded" onClick={toggleMobileMenu}>Contact</Link></li>
                        </ul>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;