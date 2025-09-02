// SponsorsSection.jsx
import React from "react";

const sponsorsData = [
  {
    id: 1,
    name: "Creativity Lab",
    description: "Leading Creativity Solutions",
    img: "src/assets/img/sponsors/sponsor-creativity-lab.avif",
    gradient: "from-blue-900 to-blue-700",
    btnColor: "text-blue-500 hover:bg-blue-100",
  },
  {
    id: 2,
    name: "Codelina",
    description: "Codelina Technologies",
    img: "src/assets/img/sponsors/codelina11.png",
    gradient: "from-yellow-900 to-yellow-700",
    btnColor: "text-yellow-500 hover:bg-yellow-100",
  },
  {
    id: 3,
    name: "Stella",
    description: "Stella Innovative AI Systems",
    img: "src/assets/img/sponsors/sponsor-stella.avif",
    gradient: "from-pink-900 to-pink-700",
    btnColor: "text-pink-500 hover:bg-pink-100",
  },
  {
    id: 4,
    name: "Teach Rwanda",
    description: "Teach Rwanda --",
    img: "src/assets/img/sponsors/sponsor-teach-rwanda.avif",
    gradient: "from-blue-900 to-pink-700",
    btnColor: "text-purple-500 hover:bg-purple-100",
  },
  {
    id: 5,
    name: "UNESCO",
    description: "Powering Education Systems",
    img: "src/assets/img/sponsors/sponsor-unesco.avif",
    gradient: "from-pink-900 to-pink-700",
    btnColor: "text-pink-500 hover:bg-pink-100",
  },
  {
    id: 6,
    name: "Wolfpack Machina",
    description: "wolfpackmachina.com",
    img: "src/assets/img/sponsors/sponsor.avif",
    gradient: "from-pink-900 to-pink-700",
    btnColor: "text-pink-500 hover:bg-pink-100",
  },
  {
    id: 7,
    name: "seme city",
    description: "A committed community",
    img: "src/assets/img/sponsors/seme city logo_JPG.avif",
    gradient: "from-green-900 to-green-700",
    btnColor: "text-green-500 hover:bg-green-100",
  },
  {
    id: 8,
    name: "Rwanda Education Board",
    description: "Powering Education Systems",
    img: "src/assets/img/sponsors/REB Logo_jfif.avif",
    gradient: "from-pink-900 to-pink-700",
    btnColor: "text-pink-500 hover:bg-pink-100",
  },
  {
    id: 9,
    name: "tonny robbins foundation",
    description: "tonny robins",
    img: "src/assets/img/sponsors/tony robbins foundation_JPG.avif",
    gradient: "from-indigo-900 to-indigo-700",
    btnColor: "text-indigo-500 hover:bg-indigo-100",
  },
];


const SponsorsSection = () => {
  return (
    <section className="p-16 px-4 md:px-28 max-w-7xl mx-auto bg-gray-200">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        🌟 Our Sponsors
      </h2>

      <div className="grid gap-2 grid-cols-3 md:grid-cols-7 md:px-16">
        {sponsorsData.map((sponsor) => (
          <div
            key={sponsor.id}
            className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer max-w-x group"
          >
            <img
              src={sponsor.img}
              alt={sponsor.name}
              className="w-full h-40 object-cover block transition-opacity duration-300"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-br ${sponsor.gradient} text-white md:p-6 flex flex-col justify-center items-center space-y-2 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300`}
            >
              <h3 className="text-lg font-semibold">{sponsor.name}</h3>
              <p className="text-xs opacity-90">{sponsor.description}</p>
              <button
                className={`mt-2 px-4 py-1 bg-white font-semibold rounded-full text-xs ${sponsor.btnColor} transition duration-300`}
              >
                See Partner
              </button>
            </div>
            {/* <h3 className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center font-semibold text-black text-sm sm:text-base">
              {sponsor.name}
            </h3> */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default SponsorsSection;
