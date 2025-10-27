import React from 'react';

const blogPosts = [
  {
    title: '5 Common Resume Mistakes and How to Fix Them with AI',
    author: 'Jane Doe',
    date: 'Oct 26, 2023',
    excerpt: 'Your resume is your first impression. In today\'s competitive job market, even small mistakes can cost you an opportunity. Here\'s how AI can help you avoid common pitfalls...',
    imageUrl: 'https://picsum.photos/seed/blog1/400/250',
  },
  {
    title: 'Nailing the Virtual Interview: Tips from an AI Coach',
    author: 'John Smith',
    date: 'Oct 22, 2023',
    excerpt: 'Virtual interviews are the new norm. Are you prepared? Our AI interview simulator has analyzed thousands of interviews. Here are the top tips for success...',
    imageUrl: 'https://picsum.photos/seed/blog2/400/250',
  },
  {
    title: 'How to Use LinkedIn to Supercharge Your Job Search',
    author: 'Emily White',
    date: 'Oct 18, 2023',
    excerpt: 'LinkedIn is more than just an online resume. It\'s a powerful networking and job-searching tool. Learn how to optimize your profile to attract recruiters.',
    imageUrl: 'https://picsum.photos/seed/blog3/400/250',
  }
];

export const Blog: React.FC = () => {
  return (
    <div className="py-16 bg-base-100 dark:bg-dark-base-100 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light">Career Insights Blog</h1>
          <p className="mt-4 text-lg text-base-content/80 dark:text-dark-base-content/80">
            Articles, tips, and tricks to help you advance your career.
          </p>
        </div>
        <div className="mt-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="bg-base-200 dark:bg-dark-base-200 rounded-2xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                <p className="text-sm text-base-content/70 dark:text-dark-base-content/70 mb-4">
                  By {post.author} on {post.date}
                </p>
                <p className="text-base-content/90 dark:text-dark-base-content/90 flex-grow mb-4">{post.excerpt}</p>
                <a href="#" className="mt-auto self-start text-primary dark:text-primary-light font-semibold hover:underline">Read More &rarr;</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
