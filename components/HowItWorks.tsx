
import React from 'react';

const steps = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>,
    title: 'Upload Resume',
    description: 'Simply upload your current resume or paste the text to get started.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
    title: 'Select Target Job',
    description: 'Provide a job description or title you are aiming for to tailor the feedback.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    title: 'Get Personalized AI Feedback',
    description: 'Receive actionable insights to improve your resume, practice for interviews, and more.'
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 bg-base-100 dark:bg-dark-base-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content dark:text-dark-base-content">How It Works</h2>
          <p className="mt-4 text-lg text-base-content/70 dark:text-dark-base-content/70 max-w-2xl mx-auto">
            A simple and intuitive process to kickstart your career advancement.
          </p>
        </div>
        <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-14 h-1/2 w-px bg-base-300 dark:bg-dark-base-300 hidden md:block"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {steps.map((step, index) => (
                <div key={index} className="relative">
                     <div className="absolute left-1/2 -translate-x-1/2 -top-4 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-bold hidden md:flex">{index + 1}</div>
                    <div className="flex justify-center text-primary dark:text-primary-light mb-6 mt-8 md:mt-0">{step.icon}</div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-base-content/80 dark:text-dark-base-content/80">{step.description}</p>
                </div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
};
