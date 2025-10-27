import React, { useState, useRef } from 'react';
import { optimizeResume } from '../services/geminiService';

export const ResumeOptimizer: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [optimizedResume, setOptimizedResume] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setResumeText(e.target?.result as string);
      };
      reader.onerror = () => {
        setError('Error reading file. Please try again.');
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError('Please fill in both your resume and the job description.');
      return;
    }
    setError('');
    setIsLoading(true);
    setOptimizedResume('');
    try {
      const result = await optimizeResume(resumeText, jobDescription);
      setOptimizedResume(result);
    } catch (err) {
      setError('An error occurred while optimizing your resume. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-16 bg-base-100 dark:bg-dark-base-100 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light">Smart Resume Optimizer</h1>
          <p className="mt-4 text-lg text-base-content/80 dark:text-dark-base-content/80">
            Paste your resume and a target job description to get an AI-powered, optimized version in seconds.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 max-w-4xl mx-auto grid grid-cols-1 gap-8">
          <div>
            <div className="flex justify-between items-center mb-2">
                <label htmlFor="resume-text" className="block text-lg font-semibold">Your Resume</label>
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
                    Upload Resume
                </button>
            </div>
            <textarea
              id="resume-text"
              rows={10}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume content here..."
              className="w-full p-4 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
            />
          </div>
          <div>
            <label htmlFor="job-description" className="block text-lg font-semibold mb-2">Target Job Description</label>
            <textarea
              id="job-description"
              rows={10}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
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
                  Optimizing...
                </div>
              ) : 'Optimize My Resume'}
            </button>
          </div>
        </form>

        {optimizedResume && (
          <div className="mt-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Your Optimized Resume</h2>
            <div className="p-8 bg-base-200 dark:bg-dark-base-200 rounded-lg prose dark:prose-invert max-w-none prose-h3:text-primary dark:prose-h3:text-primary-light">
               <pre className="whitespace-pre-wrap font-poppins">{optimizedResume}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};