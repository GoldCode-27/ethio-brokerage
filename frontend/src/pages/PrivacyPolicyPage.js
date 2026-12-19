import React from 'react';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';

const PrivacyPolicyPage = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow">
                <div className="bg-blue-600 text-white py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
                        <p className="text-xl opacity-90">
                            How we protect and handle your personal information
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
                        <div className="prose prose-lg max-w-none">
                            <p className="text-gray-600 mb-8">
                                Last updated: {new Date().toLocaleDateString()}
                            </p>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
                                <p className="text-gray-600 mb-4">
                                    We collect information that you provide directly to us when you:
                                </p>
                                <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                                    <li>Create an account on our platform</li>
                                    <li>List a property for sale or rent</li>
                                    <li>Contact us for support or inquiries</li>
                                    <li>Subscribe to our newsletter</li>
                                    <li>Participate in surveys or promotions</li>
                                </ul>
                                <p className="text-gray-600">
                                    This may include your name, email address, phone number, property details, 
                                    and other information necessary to provide our services.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
                                <p className="text-gray-600 mb-4">We use the information we collect to:</p>
                                <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                                    <li>Provide, maintain, and improve our services</li>
                                    <li>Process transactions and send related information</li>
                                    <li>Send you technical notices and support messages</li>
                                    <li>Respond to your comments and questions</li>
                                    <li>Communicate with you about products and services</li>
                                    <li>Monitor and analyze trends and usage</li>
                                    <li>Detect, prevent, and address technical issues</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Information Sharing</h2>
                                <p className="text-gray-600 mb-4">
                                    We do not sell, trade, or rent your personal identification information to others. 
                                    We may share generic aggregated demographic information not linked to any personal 
                                    identification information regarding visitors and users with our business partners 
                                    and trusted affiliates.
                                </p>
                                <p className="text-gray-600">
                                    We may share your information in the following circumstances:
                                </p>
                                <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                                    <li>With your consent</li>
                                    <li>To comply with legal obligations</li>
                                    <li>To protect and defend our rights and property</li>
                                    <li>With service providers who assist in our operations</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h2>
                                <p className="text-gray-600">
                                    We implement appropriate security measures to protect your personal information 
                                    against unauthorized access, alteration, disclosure, or destruction. However, 
                                    no method of transmission over the Internet or electronic storage is 100% secure, 
                                    and we cannot guarantee absolute security.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Your Rights</h2>
                                <p className="text-gray-600 mb-4">You have the right to:</p>
                                <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                                    <li>Access and receive a copy of your personal data</li>
                                    <li>Rectify or update your personal data</li>
                                    <li>Delete your personal data</li>
                                    <li>Restrict or object to our processing of your personal data</li>
                                    <li>Data portability</li>
                                    <li>Withdraw consent at any time</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies</h2>
                                <p className="text-gray-600">
                                    We use cookies and similar tracking technologies to track activity on our service 
                                    and hold certain information. Cookies are files with a small amount of data which 
                                    may include an anonymous unique identifier.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Changes to This Policy</h2>
                                <p className="text-gray-600">
                                    We may update our Privacy Policy from time to time. We will notify you of any changes 
                                    by posting the new Privacy Policy on this page and updating the "Last updated" date.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Us</h2>
                                <p className="text-gray-600">
                                    If you have any questions about this Privacy Policy, please contact us at:
                                </p>
                                <p className="text-gray-600 mt-2">
                                    Email: privacy@ethio-broker.com<br />
                                    Phone: +251 911 234 567
                                </p>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default PrivacyPolicyPage;