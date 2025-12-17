// components/sections/HowItWorks.jsx
import { Download, UserPlus, CreditCard } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      id: "01",
      title: "Download App",
      desc: "Get the Nova app from App Store or Google Play for free.",
      icon: <Download className="text-blue-400" size={24} />
    },
    {
      id: "02",
      title: "Create Account",
      desc: "Sign up in less than 3 minutes with your email and ID.",
      icon: <UserPlus className="text-blue-400" size={24} />
    },
    {
      id: "03",
      title: "Link Cards",
      desc: "Securely link your bank account and start transacting.",
      icon: <CreditCard className="text-blue-400" size={24} />
    }
  ];

  return (
    <section className="bg-slate-900 text-white py-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        
        {/* Left: Text Steps */}
        <div className="flex-1 space-y-12">
          <div className="space-y-4">
            <h4 className="text-blue-400 font-semibold tracking-wider uppercase">How it works</h4>
            <h2 className="text-3xl md:text-4xl font-bold">Your financial journey starts here.</h2>
          </div>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.id} className="flex gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition duration-300">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual */}
        <div className="flex-1">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
            <img 
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="People working" 
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition">
                <div className="ml-1 w-0 h-0 border-t-[10px] border-t-transparent border-l-[20px] border-l-blue-600 border-b-[10px] border-b-transparent"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
export default HowItWorks;