
import React from 'react';

const tiers = [
  {
    name: 'Free',
    price: '₹0',
    frequency: '/month',
    description: 'Get a taste of our AI power.',
    features: [
      '3 AI credits per month',
      'Basic resume analysis',
      'Limited interview questions',
      'Email support'
    ],
    cta: 'Start for Free',
    popular: false
  },
  {
    name: 'Pro',
    price: '₹299',
    frequency: '/month',
    description: 'Unlock your full potential.',
    features: [
      'Unlimited AI credits',
      'Advanced resume optimization',
      'Full interview simulator',
      'Cover letter generator',
      'LinkedIn profile analysis',
      'Priority support'
    ],
    cta: 'Get Started',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    frequency: '',
    description: 'For institutions and teams.',
    features: [
      'Everything in Pro',
      'Team dashboards',
      'Custom integrations',
      'Dedicated account manager',
      'Volume discounts'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

export const Pricing: React.FC = () => {
  return (
    <section className="py-20 bg-base-100 dark:bg-dark-base-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content dark:text-dark-base-content">Flexible Pricing for Everyone</h2>
          <p className="mt-4 text-lg text-base-content/70 dark:text-dark-base-content/70 max-w-2xl mx-auto">
            Choose a plan that fits your needs and accelerate your career journey.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div key={tier.name} className={`relative flex flex-col p-8 rounded-2xl border ${tier.popular ? 'border-primary dark:border-primary-light shadow-2xl' : 'border-base-300 dark:border-dark-base-300'}`}>
              {tier.popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 text-sm font-semibold text-white bg-primary rounded-full">Most Popular</div>}
              <h3 className="text-2xl font-bold">{tier.name}</h3>
              <p className="mt-4 text-base-content/70 dark:text-dark-base-content/70">{tier.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold">{tier.price}</span>
                <span className="text-base font-medium text-base-content/70 dark:text-dark-base-content/70">{tier.frequency}</span>
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <svg className="flex-shrink-0 h-6 w-6 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    <span className="ml-3 text-base-content/90 dark:text-dark-base-content/90">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`mt-10 w-full py-3 px-6 text-lg font-semibold rounded-lg transition-colors duration-300 ${tier.popular ? 'text-white bg-primary hover:bg-primary-dark' : 'text-primary bg-primary/10 hover:bg-primary/20'}`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
