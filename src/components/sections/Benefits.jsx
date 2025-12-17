// components/sections/Benefits.jsx
import { ShieldCheck, Zap, Globe, Lock } from 'lucide-react';

const Benefits = () => {
  const features = [
    {
      title: "Bank-grade Security",
      desc: "We use 256-bit encryption to ensure your data is never compromised.",
      icon: <ShieldCheck size={32} />
    },
    {
      title: "Instant Transfers",
      desc: "Send money to anyone, anywhere in the world within seconds.",
      icon: <Zap size={32} />
    },
    {
      title: "Global Payments",
      desc: "Accepted in over 120+ countries with real-time currency conversion.",
      icon: <Globe size={32} />
    },
    {
      title: "Total Privacy",
      desc: "Your financial data belongs to you. We never sell your information.",
      icon: <Lock size={32} />
    }
  ];

  return (
    <section className="py-20 container mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Faster, easier, and more secure.
        </h2>
        <p className="text-slate-500">
          We built Nova to handle the complexities of modern finance so you don't have to.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {features.map((feature, idx) => (
          <div key={idx} className="flex gap-5 p-6 rounded-2xl hover:bg-slate-50 transition duration-300">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
              {feature.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Benefits;