import React, { useState, useCallback, useEffect } from 'react';
import { ArrowLeftRight, Copy, Trash2, Check } from 'lucide-react';
import { asciiToBinary, binaryToAscii, isValidAscii, isValidBinary } from '../utils/converter';

const Converter: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [mode, setMode] = useState<'asciiToBinary' | 'binaryToAscii'>('asciiToBinary');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const convert = useCallback((text: string, conversionMode: 'asciiToBinary' | 'binaryToAscii') => {
    if (!text.trim()) {
      setOutputText('');
      setError('');
      return;
    }

    try {
      if (conversionMode === 'asciiToBinary') {
        if (!isValidAscii(text)) {
          setError('Please enter only English characters');
          return;
        }
        const result = asciiToBinary(text);
        setOutputText(result);
        setError('');
      } else {
        if (!isValidBinary(text)) {
          setError('Please enter only binary digits (0 and 1)');
          return;
        }
        const result = binaryToAscii(text);
        setOutputText(result);
        setError('');
      }
    } catch (err) {
      setError('Conversion error occurred');
      setOutputText('');
    }
  }, []);

  useEffect(() => {
    convert(inputText, mode);
  }, [inputText, mode, convert]);

  const handleSwap = () => {
    const newMode = mode === 'asciiToBinary' ? 'binaryToAscii' : 'asciiToBinary';
    setMode(newMode);
    setInputText(outputText);
    setError('');
  };

  const handleCopy = async () => {
    if (outputText) {
      try {
        await navigator.clipboard.writeText(outputText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy text');
      }
    }
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setError('');
  };

  const getInputPlaceholder = () => {
    return mode === 'asciiToBinary' 
      ? 'Enter text to convert to binary...'
      : 'Enter binary to convert to text...';
  };

  const getCharacterCount = () => {
    if (mode === 'asciiToBinary') {
      return `${inputText.length} characters`;
    } else {
      const binaryGroups = inputText.replace(/\s+/g, ' ').trim().split(' ').filter(group => group);
      return `${binaryGroups.length} bytes`;
    }
  };

  const getOutputCount = () => {
    if (mode === 'asciiToBinary') {
      const binaryGroups = outputText.split(' ').filter(group => group);
      return `${binaryGroups.length} bytes`;
    } else {
      return `${outputText.length} characters`;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
          Binary Translator
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Convert text to binary and binary to text
        </p>
      </div>

      {/* Mode indicators */}
      <div className="flex items-center justify-center space-x-4">
        <div className="flex items-center space-x-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
            {mode === 'asciiToBinary' ? 'Text' : 'Binary'}
          </span>
        </div>
        <ArrowLeftRight className="w-5 h-5 text-gray-400" />
        <div className="flex items-center space-x-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
          <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
            {mode === 'asciiToBinary' ? 'Binary' : 'Text'}
          </span>
        </div>
      </div>

      {/* Converter Interface */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              {mode === 'asciiToBinary' ? 'English Text' : 'Binary Code'}
            </h3>
            <button
              onClick={handleClear}
              className="p-2 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
              title="Clear input"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={getInputPlaceholder()}
              className="w-full h-40 p-4 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white resize-none transition-all duration-200"
              spellCheck={false}
            />
            <div className="absolute bottom-2 right-2 text-xs text-gray-500 dark:text-gray-400">
              {inputText && getCharacterCount()}
            </div>
          </div>

          {error && (
            <div className="text-red-500 dark:text-red-400 text-sm flex items-center space-x-1">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Output Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              {mode === 'asciiToBinary' ? 'Binary Code' : 'ASCII Text'}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={handleCopy}
                disabled={!outputText}
                className="p-2 text-gray-500 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
          
          <div className="relative">
            <textarea
              value={outputText}
              readOnly
              placeholder="Converted text will appear here..."
              className="w-full h-40 p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 dark:text-white resize-none font-mono text-sm"
              spellCheck={false}
            />
            <div className="absolute bottom-2 right-2 text-xs text-gray-500 dark:text-gray-400">
              {outputText && getOutputCount()}
            </div>
          </div>
        </div>
      </div>

      {/* Swap Button */}
      <div className="flex justify-center">
        <button
          onClick={handleSwap}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 transform"
        >
          <ArrowLeftRight className="w-5 h-5" />
          <span>Swap</span>
        </button>
      </div>

      {/* Examples */}
      <div className="mt-12 p-6 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20 rounded-xl">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">Examples:</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-gray-700 dark:text-gray-300">Text to Binary:</p>
            <p className="text-gray-600 dark:text-gray-400">"Hello" → 01001000 01100101 01101100 01101100 01101111</p>
          </div>
          <div>
            <p className="font-medium text-gray-700 dark:text-gray-300">Binary to Text:</p>
            <p className="text-gray-600 dark:text-gray-400">01000001 → "A"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Converter;
