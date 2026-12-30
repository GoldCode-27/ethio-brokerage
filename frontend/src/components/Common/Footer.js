// src/components/Common/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-indigo-900 text-white py-10">
            <div className="container mx-auto px-4 text-center">
                <p className="mb-5 text-lg font-bold">ETHIO-BROKER-M4S</p>
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-6">
                    <Link to="/about" className="text-blue-100 hover:text-white transition duration-150 ease-in-out">About Us</Link>
                    <Link to="/contact" className="text-blue-100 hover:text-white transition duration-150 ease-in-out">Contact</Link>
                    <Link to="/privacy" className="text-blue-100 hover:text-white transition duration-150 ease-in-out">Privacy Policy</Link>
                    <Link to="/terms" className="text-blue-100 hover:text-white transition duration-150 ease-in-out">Terms of Service</Link>
                </div>
                <p className="text-white/60 text-sm">
                    &copy; {new Date().getFullYear()} ETHIO-BROKER-M4S. All rights reserved. Developed by Mengistu.
                </p>
            </div>
        </footer>
    );
};

export default Footer;