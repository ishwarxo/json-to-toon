import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Disclaimer() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <Navbar />
            <main className="flex-grow">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Disclaimer</h1>
                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-8 prose prose-indigo dark:prose-invert max-w-none transition-colors duration-300">
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. General Information</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            The information provided by JSON2TOON ("we," "us," or "our") on this website is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. No Professional Advice</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            The use of our converter tool does not constitute professional advice. While we strive for accuracy in our conversion algorithms, data structures can be complex and varied. You should verify the output of any conversion before using it in production systems or critical applications.
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. Data Security</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            We process your data locally in your browser whenever possible. However, we cannot guarantee the absolute security of data transmitted over the internet. You are responsible for ensuring that you do not input sensitive, confidential, or personally identifiable information (PII) into the converter unless you are comfortable with the inherent risks of web-based tools.
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">4. Limitation of Liability</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            In no event shall we be liable to you or any third party for any special, punitive, incidental, indirect, or consequential damages of any kind, or any damages whatsoever, including, without limitation, those resulting from loss of use, data, or profits, whether or not we have been advised of the possibility of such damages, and on any theory of liability, arising out of or in connection with the use of this site or of any web site referenced or linked to from this site.
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
