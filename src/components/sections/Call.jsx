import React from 'react';

const Call = () => {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="bg-blue-600 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
        
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500 opacity-20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold">Ready to transform your financial life?</h2>
          <p className="text-blue-100 text-lg">
            Join Nova today and get 3 months of premium features for free. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition shadow-lg">
              Download App
            </button>
            <button className="px-8 py-4 bg-blue-700 text-white border border-blue-500 rounded-xl font-bold hover:bg-blue-800 transition">
              View Pricing
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Call;