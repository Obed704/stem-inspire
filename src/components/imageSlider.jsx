import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

const imageData = [
  { id: 1, src: "src/assets/OUR PROJECT PAGE/SLIDE/1.jpg", alt: "Students in Robotics Class", caption: "Excited students learning robotics" },
  { id: 2, src: "src/assets/OUR PROJECT PAGE/SLIDE/2.jpg", alt: "Robotics Competition", caption: "Participating in a robotics competition" },
  { id: 3, src: "src/assets/OUR PROJECT PAGE/SLIDE/3.jpg", alt: "Building Robots", caption: "Team collaborating on a robot" },
  { id: 4, src: "src/assets/OUR PROJECT PAGE/SLIDE/4.JPG", alt: "Presentation", caption: "Presenting their project" },
  { id: 5, src: "src/assets/OUR PROJECT PAGE/SLIDE/5.jpg", alt: "Students in Robotics Class", caption: "Excited students learning robotics" },
  { id: 6, src: "src/assets/OUR PROJECT PAGE/SLIDE/6.jpg", alt: "Robotics Competition", caption: "Participating in a robotics competition" },
  { id: 7, src: "src/assets/OUR PROJECT PAGE/SLIDE/7.JPG", alt: "Building Robots", caption: "Team collaborating on a robot" },
  // { id: 8, src: "src/assets/newImages/team-6.JPG", alt: "Presentation", caption: "Presenting their project" },
  // { id: 9, src: "src/assets/newImages/team-7.JPG", alt: "Students in Robotics Class", caption: "Excited students learning robotics" },
  // { id: 10, src: "src/assets/newImages/team-8.JPG", alt: "Robotics Competition", caption: "Participating in a robotics competition" },
  // { id: 11, src: "src/assets/newImages/team-9.JPG", alt: "Building Robots", caption: "Team collaborating on a robot" },
  // { id: 12, src: "src/assets/newImages/team-10.JPG", alt: "Presentation", caption: "Presenting their project" },
];

const ThumbnailCarouselFullScreen = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="w-full h-screen relative p-20">
      {/* Main Carousel */}
      <Swiper
        spaceBetween={10}
        navigation
        autoplay={{ delay: 4000 }}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[Navigation, Thumbs, Autoplay]}
        className="h-full"
      >
        {imageData.map((img) => (
          <SwiperSlide key={img.id}>
            <div className="relative w-full h-screen">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover" // ✅ No scale/hover effect
              />
              <p className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white text-lg bg-black bg-opacity-50 px-4 py-2 rounded">
                {img.caption}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnail Carousel */}
      <div className="absolute bottom-4 left-0 w-full px-4">
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={8}
          slidesPerView={6}
          freeMode={true}
          watchSlidesProgress
          modules={[Thumbs]}
          className="max-w-6xl mx-auto"
        >
          {imageData.map((img) => (
            <SwiperSlide key={img.id}>
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-20 object-cover rounded-lg border-2 border-transparent hover:border-blue-500 transition cursor-pointer" // ✅ only hover border, no scale
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ThumbnailCarouselFullScreen;
