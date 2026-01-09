import { useEffect } from "react";

const GoogleReviews = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://apps.elfsight.com/p/platform.js";
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-semibold text-white mb-3">
          What Our Customers Say
        </h2>
        <p className="text-slate-300 mb-10">
          Real Google reviews from our satisfied customers ⭐
        </p>

        {/* Review Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-4 md:p-6 shadow-2xl transition-transform duration-300 hover:-translate-y-2">
          {/* Google Reviews Widget */}
          <div className="elfsight-app-3e02fdfe-b02f-4417-9b66-196d9fd62c56"></div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
