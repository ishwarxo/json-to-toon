import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <Navbar />
            <main className="flex-grow">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">About Us</h1>
                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-8 prose prose-indigo dark:prose-invert max-w-none transition-colors duration-300">
                        <p className="lead">
                            Welcome to <strong>JSON2TOON</strong>, the premier tool for developers and data scientists working with Large Language Models.
                        </p>
                        <p>
                            Our mission is simple: to make data more efficient for the AI era. As LLMs become central to modern software, the need for token-efficient data formats has never been greater. Standard JSON, while excellent for traditional web APIs, is verbose and token-heavy.
                        </p>
                        <h2>Why TOON?</h2>
                        <p>
                            TOON (Token-Oriented Object Notation) was designed to solve the "token tax" of JSON. By removing redundant syntax like repeated keys in arrays and excessive punctuation, TOON reduces payload sizes by 30-60% without sacrificing human readability.
                        </p>
                        <h2>Our Story</h2>
                        <p>
                            We started as a small team of AI engineers frustrated by the cost and latency of sending large JSON blobs to models like GPT-4 and Claude. We realized that a significant portion of our tokens were just braces, brackets, and quotes. We built this converter to scratch our own itch, and now we're sharing it with the world.
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
