// components/sections/TrustedBy.jsx
const TrustedBy = () => {
  const brands = ["Stripe", "Spotify", "Dropbox", "Slack", "Zoom"];
  return (
    <section className="bg-slate-900 py-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
           {brands.map((brand, index) => (
             <span key={index} className="text-2xl font-bold text-white mx-4">{brand}</span>
           ))}
        </div>
      </div>
    </section>
  );
};
export default TrustedBy;