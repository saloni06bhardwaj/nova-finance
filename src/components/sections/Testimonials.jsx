import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Jenkins",
      role: "Freelance Designer",
      text: "Nova completely transformed how I manage my freelance income. The tax estimation feature alone is worth the download.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Michael Chen",
      role: "Small Business Owner",
      text: "I used to dread the end of the month. Now, paying my team and tracking expenses takes me literally minutes. Incredible UI.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    }
  ];

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Hear from our users</h2>
          <p className="text-slate-500">Join over 600,000+ users worldwide who trust Nova.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 border border-slate-100">
              <Quote className="text-blue-200 mb-4 w-10 h-10" />
              <p className="text-slate-700 text-lg mb-6 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <span className="text-sm text-slate-500">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;