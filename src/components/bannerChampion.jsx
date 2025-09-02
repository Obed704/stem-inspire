// components/Banner.js
import React from 'react';

const Banner = () => {
  // Data stored inside component
  const bannerData = {
    title: "Our Commitment",
    description: "STEM Inspires is a company committed to empowering teams to achieve excellence in STEM. With our roots in hands-on STEM education and competitions, we understand the importance of creating an inclusive and motivating environment for teams to learn, innovate, and excel. That’s why we work with schools and student groups to provide mentorship, resources, and guidance, helping teams develop their skills and reach championship-level performance.",
    image: "src/assets/newImages/gsob.JPG"
  };

  return (
    <section className="banner relative w-full h-screen overflow-hidden" id="home">
      <img 
        src={bannerData.image} 
        alt="Women in STEM" 
        className="w-full h-full object-cover object-center brightness-80 transition-filter duration-300 hover:brightness-90" 
      />
      <div className="banner-text absolute bottom-12 left-1/2 -translate-x-1/2 bg-white/90 text-center p-8 rounded-xl shadow-lg max-w-4xl w-[90%] animate-fadeInUp">
        <h3 className="text-3xl mb-6 text-purple-800 font-orbitron uppercase">{bannerData.title}</h3>
        <p className="text-lg text-gray-700">
          {bannerData.description}
        </p>
      </div>
    </section>
  );
};

export default Banner;