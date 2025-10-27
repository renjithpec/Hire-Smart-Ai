
import React from 'react';
import type { SetViewProps } from '../types';

export const Hero: React.FC<SetViewProps> = ({ setCurrentView }) => {
  return (
    <section className="relative overflow-hidden bg-base-100 dark:bg-dark-base-100 pt-20 pb-24 sm:pt-24 sm:pb-32">
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
            <div className="w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full bg-primary/10 dark:bg-primary/20 blur-3xl"></div>
        </div>
         <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2">
            <div className="w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-secondary/10 dark:bg-secondary/20 blur-3xl"></div>
        </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-base-content dark:text-dark-base-content">
              Get Hired <span className="text-primary dark:text-primary-light">Faster</span> with AI.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-base-content/80 dark:text-dark-base-content/80 max-w-xl mx-auto lg:mx-0">
              Your personal AI coach for resumes, interviews, and career success.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => setCurrentView('resumeOptimizer')}
                className="w-full sm:w-auto px-8 py-3 text-lg font-semibold text-white bg-primary rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 transform hover:scale-105 ring-2 ring-primary/50"
              >
                Start Free
              </button>
              <button className="w-full sm:w-auto px-8 py-3 text-lg font-semibold text-primary dark:text-primary-light bg-base-100 dark:bg-dark-base-200 border border-primary/50 dark:border-primary-light/50 rounded-full shadow-lg hover:bg-primary/5 transition-all duration-300 transform hover:scale-105">
                View Demo
              </button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/hiresmart-pro/600/600" 
              alt="Confident professional" 
              className="rounded-full shadow-2xl animate-float border-8 border-white/20 dark:border-dark-base-200/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
