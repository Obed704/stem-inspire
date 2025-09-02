// src/components/MainContent.jsx
import React from "react";

const Fll = () => {
  return (
    <main className="pt-36 px-4 pb-20 space-y-16 max-w-7xl mx-auto">
      {/* Main Card */}
      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden w-full p-10 space-y-10">
        {/* Heading + Logo */}
        <div className="flex items-center justify-center gap-4 flex-wrap text-center md:text-left">
          {/* Logo */}
          <img
            src="src/assets/newImages/FIRST LEGO League.jpeg"
            alt="FIRST LEGO League Logo"
            className="w-20 md:w-24 h-auto object-contain"
          />

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight">
            <span className="text-black">FIRST</span>{" "}
            <span className="text-red-600">LEGO</span>{" "}
            <span className="text-black">League</span>
          </h1>
        </div>

        {/* Body Text */}
        <div className="text-center space-y-6 px-4 md:px-10">
          <p className="text-lg leading-relaxed">
            <span className="font-medium text-black">FIRST </span>
            <span className="font-medium text-red-600">LEGO </span>
            <span className="font-medium text-black"> League</span> introduces
            science, technology, engineering, and math (STEM) to children ages
            9–16 through fun and exciting hands-on learning. Participants gain
            real-world problem-solving experiences through a guided, global
            robotics program, helping today&apos;s students and teachers build a
            better future together.
          </p>

          <p className="text-xl font-semibold text-black">
            We are bringing this to central Africa!
          </p>

          <p className="text-lg font-medium text-black">
            Check out the schools we are connecting:
          </p>
        </div>
      </div>

      {/* Map Section */}
      <section className="bg-white py-16 px-6 md:px-20 rounded-3xl shadow-md">
        <div className="text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Schools We&apos;re Connecting
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here&apos;s where we&apos;re bringing the FIRST LEGO League program
            across Central Africa. Explore the locations of participating
            schools.
          </p>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d99642.9608912537!2d29.791343107579258!3d-1.940278384031062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dcea3b9c1ec041%3A0x6243c9cc7ebd90d6!2sRwanda!5e0!3m2!1sen!2srw!4v1690050000000!5m2!1sen!2srw"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Schools Map"
          ></iframe>
        </div>
      </section>
    </main>
  );
};

export default Fll;
