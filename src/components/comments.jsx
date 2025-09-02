// TestimonialsCards.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    text: "I had no idea how robots worked when I first joined the robotics team, but now I can put up a program and run it myself or with my team.",
    name: "Celestine Ineza",
    role: "Student of STEM Inspires",
    font: "'Dancing Script', cursive",
    borderColor: "#facc15", // yellow
    textColor: "#fef08a",
  },
  {
    id: 2,
    text: "Robotics education is a critical component of STEM education in Rwanda, preparing students for a digital future, fostering innovation and creativity...",
    name: "Sandra Kayitaba",
    role: "Writer for the Digital Transformation Center of Rwanda",
    font: "'Pacifico', cursive",
    borderColor: "#60a5fa", // blue
    textColor: "#bfdbfe",
  },
  {
    id: 3,
    text: "The enthusiasm and dedication shown by the participating teams are a testament to the potential of the young people in Africa.",
    name: "Olajide Ade Ajayi",
    role: "Regional Coordinator of FLL, Founder of Coderina",
    font: "'Shadows Into Light', cursive",
    borderColor: "#34d399", // green
    textColor: "#bbf7d0",
  },
];

const TestimonialCard = ({ t }) => (
  <div
    className="p-8 rounded-3xl bg-blue-950"
    style={{
      border: `3px solid ${t.borderColor}`,
      boxShadow: `0 0 5px ${t.borderColor}, 0 0 5px ${t.borderColor}`,
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    }}
  >
    <p
      style={{
        fontFamily: t.font,
        color: t.textColor,
        fontStyle: "italic",
        lineHeight: 1.6,
        fontSize: "1.2rem",
      }}
      className="mb-6"
    >
      “{t.text}”
    </p>
    <h3
      style={{
        fontFamily: t.font,
        color: t.textColor,
        fontSize: "1.5rem",
        fontWeight: "bold",
      }}
    >
      {t.name}
    </h3>
    <p style={{ color: t.textColor, opacity: 0.9 }}>{t.role}</p>
  </div>
);

const TestimonialsCards = () => {
  return (
    <section className="py-16 bg-blue-900 flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
        What People Say About STEM Inspires
      </h2>

      {/* Desktop grid only on large screens and up */}
<div className="hidden lg:grid grid-cols-3 gap-8 w-full max-w-6xl px-6">
  {testimonials.map((t) => (
    <TestimonialCard key={t.id} t={t} />
  ))}
</div>

{/* Swiper on mobile + tablets (below lg) */}
<div className="w-full max-w-2xl px-6 lg:hidden">
  <Swiper
    modules={[Navigation, Pagination]}
    spaceBetween={20}
    slidesPerView={1}
    navigation
    pagination={{ clickable: true }}
    className="pb-12"
  >
    {testimonials.map((t) => (
      <SwiperSlide key={t.id}>
        <TestimonialCard t={t} />
      </SwiperSlide>
    ))}
  </Swiper>
</div>

    </section>
  );
};

export default TestimonialsCards;
