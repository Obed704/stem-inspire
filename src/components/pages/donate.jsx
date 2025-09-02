import React from "react";
import Navbar from "../Header";
import Footer from "../Footer";

// 🔹 Vertical Scroller (desktop)
const VerticalScroller = ({ images }) => (
  <div className="relative w-40 h-[500px] overflow-hidden rounded-lg shadow-lg">
    <div className="absolute animate-scroll-vertical space-y-4">
      {images.concat(images).map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt="donation"
          className="rounded-lg shadow w-full"
        />
      ))}
    </div>
  </div>
);

const HeaderImage = () => (
  <div className="bg-white shadow-md mt-12">
    <div className="max-w-7xl mx-auto py-2 px-4">
      <img
        src="src/assets/newImages/table.jpg"
        alt="Header Image"
        className="w-full h-64 object-cover rounded-md"
      />
    </div>
  </div>
);
const GradientBanner = () => (
  <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 py-10 text-center shadow-md">
    <h1 className="text-4xl font-extrabold text-white tracking-wide">
      Fund Their Future
    </h1>
  </div>
);
// 🔹 Horizontal Scroller (mobile)
const HorizontalScroller = ({ images }) => (
  <div className="relative h-32 w-full overflow-hidden rounded-lg shadow-lg">
    <div className="absolute flex animate-scroll-horizontal space-x-4">
      {images.concat(images).map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt="donation"
          className="h-32 w-auto rounded-lg shadow"
        />
      ))}
    </div>
  </div>
);

// 🔹 DonationForm
const DonationForm = () => (
  <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-xl shadow-2xl max-h-screen overflow-y-auto">
    <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
      Choose amount
    </h2>

    {/* Toggle Buttons */}
    <div className="flex justify-center gap-3 mb-6">
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        One-Time
      </button>
      <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition">
        Monthly
      </button>
    </div>

    <form className="space-y-4">
      {[
        { value: "10", label: "$10 - Provide Transport to Mentor Sessions" },
        { value: "100", label: "$100 - Fund a Student" },
        { value: "300", label: "$300 - Fund a Mentor" },
        { value: "510", label: '$510 - "Kit-Start" a Team' },
        { value: "1000", label: "$1,000 - Fund All Materials" },
        { value: "2000", label: "$2,000 - Fund a Team" },
      ].map((item, idx) => (
        <label
          key={idx}
          className="flex items-center border border-blue-300 rounded-lg px-4 py-1 cursor-pointer hover:bg-blue-50 transition"
        >
          <input
            type="radio"
            name="amount"
            value={item.value}
            className="mr-3 accent-blue-600"
          />
          {item.label}
        </label>
      ))}

      <textarea
        placeholder="Write us a comment"
        className="w-full mt-2 border border-gray-300 focus:ring-blue-300 focus:border-blue-500 rounded-lg px-4 py-3 transition"
      ></textarea>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition transform hover:scale-105"
      >
        Next
      </button>
    </form>
  </div>
);

// 🔹 Main Page (excluding Navbar & Footer)
const FundTheirFuture = () => {
  const leftImages = [
    "src/assets/DONATE/b.JPG",
    "src/assets/DONATE/a.JPG",
    "src/assets/DONATE/c.JPG",
    "src/assets/DONATE/d.JPG",
    "src/assets/DONATE/a.JPG",
    "src/assets/DONATE/c.JPG",
  ];
  const rightImages = [
    "src/assets/img/d1.avif",
    "src/assets/img/d2.avif",
    "src/assets/img/d3.avif",
    "src/assets/img/d4.avif",
    "src/assets/img/d5.avif",
    "src/assets/img/d6.avif",
  ];

  return (
    <>
      <Navbar bg="bg-black" />
      <HeaderImage />
      <GradientBanner />
      <div className="bg-gray-50 font-sans">
        {/* Inject CSS for scroll animations */}
        <style>{`
        @keyframes scroll-vertical {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        .animate-scroll-vertical {
          animation: scroll-vertical 20s linear infinite;
        }

        @keyframes scroll-horizontal {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-horizontal {
          animation: scroll-horizontal 20s linear infinite;
        }
      `}</style>

        {/* Desktop layout */}
        <div className="hidden md:flex items-center justify-center gap-8 p-6 min-h-screen bg-gray-100">
          <VerticalScroller images={leftImages} />
          <DonationForm />
          <VerticalScroller images={rightImages} />
        </div>

        {/* Mobile layout */}
        <div className="flex flex-col items-center gap-4 p-4 md:hidden">
          <HorizontalScroller images={leftImages} />
          <DonationForm />
          <HorizontalScroller images={rightImages} />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default FundTheirFuture;
