'use client';

import { useState } from 'react';
import { jsonToToon } from '@/lib/converter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Copy, Check, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    setError('');
    try {
      if (!input.trim()) {
        setOutput('');
        return;
      }
      const json = JSON.parse(input);
      const toon = jsonToToon(json);
      setOutput(toon);
    } catch (err) {
      setError('Invalid JSON format. Please check your input.');
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
              Convert JSON to <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">TOON</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Optimize your data for LLMs with Token-Oriented Object Notation. Reduce token usage by up to 50% while maintaining readability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col h-[600px] transition-colors duration-300">
              <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <h2 className="font-semibold text-gray-700 dark:text-gray-200">JSON Input</h2>
                <button
                  onClick={handleClear}
                  className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors flex items-center text-sm"
                >
                  <Trash2 className="w-4 h-4 mr-1" /> Clear
                </button>
              </div>
              <div className="flex-grow relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Paste your JSON here... e.g. {"key": "value"}'
                  className="w-full h-full p-6 resize-none focus:outline-none font-mono text-sm text-gray-800 dark:text-gray-200 bg-transparent placeholder-gray-400 dark:placeholder-gray-600"
                  spellCheck={false}
                />
              </div>
            </div>

            {/* Controls (Mobile only) */}
            <div className="lg:hidden flex justify-center">
              <button
                onClick={handleConvert}
                className="bg-indigo-600 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:bg-indigo-700 transition-transform active:scale-95 flex items-center"
              >
                Convert <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>

            {/* Output Section */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col h-[600px] transition-colors duration-300">
              <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <h2 className="font-semibold text-gray-700 dark:text-gray-200">TOON Output</h2>
                <div className="flex space-x-2">
                  <button
                    onClick={handleConvert}
                    className="hidden lg:flex bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors items-center mr-2"
                  >
                    Convert
                  </button>
                  <button
                    onClick={handleCopy}
                    disabled={!output}
                    className={`flex items-center text-sm px-3 py-1.5 rounded-lg transition-colors ${copied
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed'
                      }`}
                  >
                    {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
              <div className="flex-grow relative bg-gray-50/50 dark:bg-gray-950/50">
                <AnimatePresence mode="wait">
                  {error ? (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center text-red-500 dark:text-red-400 p-6 text-center"
                    >
                      {error}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={output ? "output" : "empty"}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full"
                    >
                      <textarea
                        readOnly
                        value={output}
                        placeholder="TOON output will appear here..."
                        className="w-full h-full p-6 resize-none focus:outline-none font-mono text-sm text-gray-800 dark:text-gray-200 bg-transparent placeholder-gray-400 dark:placeholder-gray-600"
                        spellCheck={false}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Token Efficient</h3>
              <p className="text-gray-600 dark:text-gray-400">Reduce token usage by 30-60% compared to standard JSON, saving costs on LLM API calls.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/30 rounded-xl flex items-center justify-center text-violet-600 dark:text-violet-400 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Human Readable</h3>
              <p className="text-gray-600 dark:text-gray-400">Clean, indented syntax that removes unnecessary brackets and quotes, making data easier to scan.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Lossless</h3>
              <p className="text-gray-600 dark:text-gray-400">Preserves all data structure and types, allowing for perfect reconstruction back to JSON.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
