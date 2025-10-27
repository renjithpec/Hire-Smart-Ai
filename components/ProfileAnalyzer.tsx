import React, { useState, useRef } from 'react';
import { analyzeLinkedInProfile } from '../services/geminiService';

export const ProfileAnalyzer: React.FC = () => {
  const [profileText, setProfileText] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileText(e.target?.result as string);
      };
      reader.onerror = () => {
        setError('Error reading file. Please try again.');
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileText.trim()) {
      setError('Please paste your LinkedIn profile text.');
      return;
    }
    setError('');
    setIsLoading(true);
    setAnalysisResult('');
    try {
      const result = await analyzeLinkedInProfile(profileText);
      setAnalysisResult(result);
    } catch (err) {
      setError('An error occurred while analyzing your profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-16 bg-base-100 dark:bg-dark-base-100 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light">LinkedIn Profile Analyzer</h1>
          <p className="mt-4 text-lg text-base-content/80 dark:text-dark-base-content/80">
            Optimize your LinkedIn profile headline and summary to attract more opportunities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 max-w-4xl mx-auto grid grid-cols-1 gap-8">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="profile-text" className="block text-lg font-semibold">Your Profile / Resume Text</label>
              <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".txt,.md"
              />
              <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1 text-sm font-semibold text-primary bg-primary/10 hover:bg-primary/20 rounded-full transition-colors"
              >
                  Upload File
              </button>
            </div>
            <textarea
              id="profile-text"
              rows={12}
              value={profileText}
              onChange={(e) => setProfileText(e.target.value)}
              placeholder="Paste your 'About' section and current headline here..."
              className="w-full p-4 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
            />
          </div>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <div className="text-center">
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3 text-lg font-semibold text-white bg-primary rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 transform hover:scale-105 disabled:bg-primary/50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Analyzing...
                </div>
              ) : 'Analyze My Profile'}
            </button>
          </div>
        </form>

        {analysisResult && (
          <div className="mt-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Optimized Profile Suggestions</h2>
            <div className="p-8 bg-base-200 dark:bg-dark-base-200 rounded-lg prose dark:prose-invert max-w-none prose-h3:text-primary dark:prose-h3:text-primary-light">
               <pre className="whitespace-pre-wrap font-poppins">{analysisResult}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};