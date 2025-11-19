import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <Navbar />
            <main className="flex-grow">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Get in Touch</h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400">We'd love to hear from you. Reach out to us through any of the following channels.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Email</h3>
                                <a href="mailto:support@json2toon.com" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                    support@json2toon.com
                                </a>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Office</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    123 Tech Plaza<br />
                                    San Francisco, CA 94105
                                </p>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Phone</h3>
                                <a href="tel:+15551234567" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                    +1 (555) 123-4567
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
