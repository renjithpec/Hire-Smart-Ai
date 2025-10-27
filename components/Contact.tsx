import React from 'react';

export const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you shortly.');
  };

  return (
    <div className="py-16 bg-base-100 dark:bg-dark-base-100 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light">Get In Touch</h1>
          <p className="mt-4 text-lg text-base-content/80 dark:text-dark-base-content/80">
            Have questions or feedback? We'd love to hear from you.
          </p>
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-base-200 dark:bg-dark-base-200 p-8 rounded-2xl shadow-lg space-y-6">
            <div>
              <label htmlFor="name" className="block text-lg font-semibold mb-2">Full Name</label>
              <input
                type="text"
                id="name"
                placeholder="John Doe"
                className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-100 dark:bg-dark-base-100 focus:ring-2 focus:ring-primary focus:outline-none transition"
                required
              />
            </div>
            <div>
              <label htmlFor="email-contact" className="block text-lg font-semibold mb-2">Email Address</label>
              <input
                type="email"
                id="email-contact"
                placeholder="you@example.com"
                className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-100 dark:bg-dark-base-100 focus:ring-2 focus:ring-primary focus:outline-none transition"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-lg font-semibold mb-2">Message</label>
              <textarea
                id="message"
                rows={6}
                placeholder="Your message here..."
                className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-100 dark:bg-dark-base-100 focus:ring-2 focus:ring-primary focus:outline-none transition"
                required
              />
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="px-8 py-3 text-lg font-semibold text-white bg-primary rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
