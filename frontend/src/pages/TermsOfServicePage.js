import React from 'react';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';

const TermsOfServicePage = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow">
                <div className="bg-blue-600 text-white py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
                        <p className="text-xl opacity-90">
                            Terms and conditions governing your use of our platform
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
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                                <p className="text-gray-600">
                                    By accessing and using ETHIO-BROKER-M4S ("the Platform"), you accept and agree 
                                    to be bound by the terms and provision of this agreement. If you do not agree 
                                    to these terms, please do not use our Platform.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. User Accounts</h2>
                                <p className="text-gray-600 mb-4">
                                    To access certain features of the Platform, you must register for an account. 
                                    You agree to:
                                </p>
                                <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                                    <li>Provide accurate, current, and complete information during registration</li>
                                    <li>Maintain and promptly update your account information</li>
                                    <li>Maintain the security of your password and accept all risks of unauthorized access</li>
                                    <li>Notify us immediately of any unauthorized use of your account</li>
                                    <li>Be responsible for all activities that occur under your account</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Property Listings</h2>
                                <p className="text-gray-600 mb-4">
                                    When listing properties on our Platform, you agree to:
                                </p>
                                <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                                    <li>Provide accurate and complete property information</li>
                                    <li>Only list properties you have the legal right to sell or rent</li>
                                    <li>Not list fraudulent, misleading, or illegal properties</li>
                                    <li>Respond promptly to legitimate inquiries about your listings</li>
                                    <li>Update or remove listings when properties are no longer available</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Prohibited Activities</h2>
                                <p className="text-gray-600 mb-4">You agree not to:</p>
                                <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                                    <li>Use the Platform for any illegal purpose</li>
                                    <li>Harass, abuse, or harm another person</li>
                                    <li>Submit false or misleading information</li>
                                    <li>Upload or transmit viruses or malicious code</li>
                                    <li>Collect or track personal information of others</li>
                                    <li>Interfere with or disrupt the integrity of the Platform</li>
                                    <li>Attempt to gain unauthorized access to the Platform</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Intellectual Property</h2>
                                <p className="text-gray-600">
                                    The Platform and its original content, features, and functionality are owned by 
                                    ETHIO-BROKER-M4S and are protected by international copyright, trademark, patent, 
                                    trade secret, and other intellectual property laws.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Termination</h2>
                                <p className="text-gray-600">
                                    We may terminate or suspend your account and bar access to the Platform immediately, 
                                    without prior notice or liability, under our sole discretion, for any reason whatsoever 
                                    and without limitation, including but not limited to a breach of the Terms.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
                                <p className="text-gray-600">
                                    In no event shall ETHIO-BROKER-M4S, nor its directors, employees, partners, agents, 
                                    suppliers, or affiliates, be liable for any indirect, incidental, special, consequential 
                                    or punitive damages, including without limitation, loss of profits, data, use, goodwill, 
                                    or other intangible losses, resulting from your access to or use of or inability to access 
                                    or use the Platform.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Governing Law</h2>
                                <p className="text-gray-600">
                                    These Terms shall be governed and construed in accordance with the laws of Ethiopia, 
                                    without regard to its conflict of law provisions.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to Terms</h2>
                                <p className="text-gray-600">
                                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                                    By continuing to access or use our Platform after those revisions become effective, 
                                    you agree to be bound by the revised terms.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
                                <p className="text-gray-600">
                                    If you have any questions about these Terms, please contact us at:
                                </p>
                                <p className="text-gray-600 mt-2">
                                    Email: legal@ethio-broker.com<br />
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

export default TermsOfServicePage;