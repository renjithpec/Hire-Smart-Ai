import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="py-16 bg-base-200 dark:bg-dark-base-200 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-base-100 dark:bg-dark-base-100 rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light">About HireSmart AI Pro</h1>
            <p className="mt-4 text-lg text-base-content/80 dark:text-dark-base-content/80">
              Empowering professionals to achieve their career goals with the power of artificial intelligence.
            </p>
          </div>
          <div className="mt-10 prose dark:prose-invert max-w-none text-base-content/90 dark:text-dark-base-content/90">
            <h2>Our Mission</h2>
            <p>
              At HireSmart AI Pro, our mission is to level the playing field in the job market. We believe that everyone deserves a fair chance to land their dream job, regardless of their background or connections. We leverage cutting-edge AI to provide personalized, data-driven tools that help job seekers build confidence, craft perfect application materials, and ace their interviews.
            </p>
            <h2>Our Story</h2>
            <p>
              Founded in 2023 by a team of career coaches, AI engineers, and HR professionals, HireSmart AI Pro was born from a shared passion for helping people succeed. We saw firsthand how stressful and opaque the job hunting process could be and knew that technology could provide a better way. After months of development and training our AI models on millions of successful resumes and interviews, HireSmart AI Pro was launched to the public.
            </p>
            <h2>Why AI?</h2>
            <p>
              Artificial intelligence allows us to provide scalable, affordable, and unbiased career coaching. Our tools can analyze your materials against millions of data points, providing insights that would be impossible for a human coach to replicate. From keyword optimization in your resume to analyzing the sentiment of your interview answers, our AI is your dedicated partner in the job search.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
