
import React from 'react';
import type { SetViewProps } from '../types';

const tools = [
  {
    view: 'resumeOptimizer' as const,
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>,
    title: 'Resume & Cover Letter Optimizer',
    description: 'Enhance your resume and generate compelling cover letters that stand out to recruiters.'
  },
  {
    view: 'interviewSimulator' as const,
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
    title: 'Interview Simulator',
    description: 'Practice common and role-specific questions with an AI interviewer and get instant feedback.'
  },
  {
    view: 'jobFinder' as const,
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4.879-4.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242z" /></svg>,
    title: 'Job Role Finder',
    description: 'Discover career paths that match your skills and experience. Get suggestions and learning paths.'
  },
  {
    view: 'profileAnalyzer' as const,
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    title: 'LinkedIn Profile Analyzer',
    description: 'Optimize your LinkedIn profile headline and summary to attract more opportunities.'
  },
];

export const AITools: React.FC<SetViewProps> = ({ setCurrentView }) => {
  return (
    <section className="py-20 bg-base-200 dark:bg-dark-base-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content dark:text-dark-base-content">Our Suite of AI Tools</h2>
          <p className="mt-4 text-lg text-base-content/70 dark:text-dark-base-content/70 max-w-2xl mx-auto">
            Everything you need to land your dream job, powered by advanced AI.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((tool, index) => (
            <div key={index} className="bg-base-100 dark:bg-dark-base-100 p-8 rounded-2xl shadow-lg transition-all duration-300 flex flex-col">
                <div className="flex items-center mb-4">
                    <div className="p-3 rounded-full bg-primary/10 text-primary">{tool.icon}</div>
                    <h3 className="text-xl font-bold ml-4">{tool.title}</h3>
                </div>
                <p className="text-base-content/80 dark:text-dark-base-content/80 flex-grow mb-6">{tool.description}</p>
                <button
                    onClick={() => setCurrentView(tool.view)}
                    className="mt-auto self-start text-primary dark:text-primary-light font-semibold hover:underline flex items-center group"
                >
                    Try Now 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
