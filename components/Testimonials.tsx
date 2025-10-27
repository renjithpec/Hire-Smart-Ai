
import React from 'react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer at Google',
    image: 'https://picsum.photos/seed/priya/100/100',
    rating: 5,
    feedback: 'HireSmart AI Pro completely transformed my resume. The AI feedback was spot-on and helped me land my dream job. Highly recommended!'
  },
  {
    name: 'Rohan Verma',
    role: 'Product Manager at Microsoft',
    image: 'https://picsum.photos/seed/rohan/100/100',
    rating: 5,
    feedback: 'The interview simulator is a game-changer. I felt so much more confident after practicing with the AI. It\'s like having a personal career coach.'
  },
  {
    name: 'Anjali Singh',
    role: 'UX Designer at Adobe',
    image: 'https://picsum.photos/seed/anjali/100/100',
    rating: 4,
    feedback: 'I used the LinkedIn analyzer and got three interview calls within a week. The suggestions were simple but incredibly effective.'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-base-200 dark:bg-dark-base-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content dark:text-dark-base-content">Loved by Professionals Worldwide</h2>
          <p className="mt-4 text-lg text-base-content/70 dark:text-dark-base-content/70 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our users have to say.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-base-100 dark:bg-dark-base-100 p-8 rounded-2xl shadow-lg flex flex-col">
              <div className="flex items-center mb-4">
                <img src={testimonial.image} alt={testimonial.name} className="h-14 w-14 rounded-full" />
                <div className="ml-4">
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-base-content/70 dark:text-dark-base-content/70">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-base-300 dark:text-dark-base-300'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-base-content/80 dark:text-dark-base-content/80 italic">"{testimonial.feedback}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
