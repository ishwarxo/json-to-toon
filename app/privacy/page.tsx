import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Privacy() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <Navbar />
            <main className="flex-grow">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Privacy Policy</h1>
                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-8 prose prose-indigo dark:prose-invert max-w-none transition-colors duration-300">
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. Introduction</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            At JSON2TOON, we respect your privacy and are committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit this website and our practices for collecting, using, maintaining, protecting, and disclosing that information.
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. Information We Collect</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            <strong>Usage Data:</strong> We may collect information on how the Service is accessed and used. This Usage Data may include information such as your computer's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            <strong>Input Data:</strong> The JSON data you paste into our converter is processed locally in your browser. We do not store or transmit your input data to our servers.
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. Cookies</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">4. Third-Party Services</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            We may employ third-party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, to perform Service-related services or to assist us in analyzing how our Service is used. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">5. Changes to This Privacy Policy</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
