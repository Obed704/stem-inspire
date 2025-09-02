// components/Gallery.js
import React from "react";

const Gallery = () => {
  // Data stored inside component
  const galleryImages = [
    "src/assets/img/maranyundo.jpg",
    "src/assets/img/crlx-img.jpg",
    "src/assets/newImages/gsob.JPG",
    "src/assets/img/SLIDE/emilia-president-img.jpg",
    "src/assets/img/SLIDE/first-lego-league-competition--kigali-16-march-2024_53591327468_o.webp",
    "src/assets/img/WOMEN IN STEM/Congrats to the Maranyundo Girls School for winning the 1st Place Champions Award!!👏Because the.jpg",
    "src/assets/img/maranyundo.jpg",
    "src/assets/img/crlx-img.jpg",
    "src/assets/newImages/gsob.JPG"
   
  ];

  return (
    <section
      className="md:p-10 collage-container relative w-full max-w-6xl mx-auto aspect-[4/3] border-2 border-gray-300 rounded-xl overflow-hidden shadow-md"
      id="gallery"
    >
      <div className="image-grid grid grid-cols-3 grid-rows-3 grid gap-1 w-full h-full relative">
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className="image-item overflow-hidden relative cursor-pointer"
          >
            <img
              src={image}
              alt={`Woman in STEM ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
        ))}
        {/* <div className="center-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-sienna text-4xl font-bold text-shadow-md z-10 p-2.5 bg-white/70 rounded-md">
          INSPIRATION
        </div> */}
      </div>
    </section>
  );
};

export default Gallery;
