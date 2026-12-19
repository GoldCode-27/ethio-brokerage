// src/components/Common/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-8">
            <div className="container mx-auto px-4 text-center">
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-6">
                    <Link to="/about" className="text-gray-300 hover:text-white transition duration-150 ease-in-out">About Us</Link>
                    <Link to="/contact" className="text-gray-300 hover:text-white transition duration-150 ease-in-out">Contact</Link>
                    <Link to="/privacy" className="text-gray-300 hover:text-white transition duration-150 ease-in-out">Privacy Policy</Link>
                    <Link to="/terms" className="text-gray-300 hover:text-white transition duration-150 ease-in-out">Terms of Service</Link>
                </div>
                <p className="text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} ETHIO-BROKER-M4S. All rights reserved. Developed by Mengistu.
                </p>
            </div>
        </footer>
    );
};

export default Footer;