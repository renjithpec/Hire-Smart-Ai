
import React from 'react';

const features = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: '24/7 AI Career Support',
    description: 'Get instant feedback and guidance anytime, anywhere. Our AI is always ready to help you.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
    title: 'Smart Resume Builder',
    description: 'Craft the perfect resume tailored to your dream job with AI-powered keyword optimization.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V7a2 2 0 012-2h2m8-4H5a2 2 0 00-2 2v10a2 2 0 002 2h11l4 4V7a2 2 0 00-2-2z" /></svg>,
    title: 'Real-Time Interview Practice',
    description: 'Boost your confidence with realistic mock interviews and get instant feedback on your answers.'
  }
];

const stats = [
    { value: '20K+', label: 'Users' },
    { value: '500+', label: 'Colleges' },
    { value: '1M+', label: 'Resume Improvements' }
]

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-base-200 dark:bg-dark-base-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content dark:text-dark-base-content">Why Choose Us?</h2>
          <p className="mt-4 text-lg text-base-content/70 dark:text-dark-base-content/70 max-w-2xl mx-auto">
            Empowering your job search with cutting-edge AI technology and personalized support.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-base-100 dark:bg-dark-base-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-base-content/80 dark:text-dark-base-content/80">{feature.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
                <div key={index}>
                    <p className="text-4xl font-extrabold text-primary dark:text-primary-light">{stat.value}</p>
                    <p className="mt-2 text-lg font-medium text-base-content/80 dark:text-dark-base-content/80">{stat.label}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};
