// GetInvolved.jsx
import React from "react";

const involvementData = [
  {
    id: 1,
    title: "Take FLL to Your School",
    description:
      "Interested in the FIRST LEGO League program but need help to participate? Contact us and a mentor will get in touch with you",
    img: "src/assets/img/first-lego-league-competition--kigali-16-march-2024_53591565575_o.jpg",
    buttonText: "Start a Team",
    buttonLink: "/contact",
    buttonColor: "bg-pink-400 hover:bg-blue-800",
  },
  {
    id: 2,
    title: "Grow the Vision",
    description:
      "Enable a new generation of aspiring engineers to start building. Support students by sponsoring a robotics team. Your contribution helps with kits, mentorship, and competition access.",
    img: "src/assets/newImages/axel.jpg",
    buttonText: "Become a Sponsor",
    buttonLink: "/donate",
    buttonColor: "bg-yellow-500 hover:bg-green-700",
  },
];

const GetInvolved = () => {
  return (
    <section className="bg-gray-100 py-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-blue-900">Get Involved</h2>
        <p className="mt-4 text-lg md:text-xl text-gray-700">
          You can make a difference by taking it further or supporting a team.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-stretch px-4 md:px-20">
  {involvementData.map((item) => (
    <div
      key={item.id}
      className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
    >
      <img
        src={item.img}
        alt={item.title}
        className="w-full h-48 md:h-64 object-cover"
      />
      <div className="p-8 flex flex-col flex-grow text-center">
        <h3 className="text-2xl font-bold text-blue-800 mb-4">{item.title}</h3>
        <p className="text-gray-600 text-sm md:text-base mb-6 flex-grow">{item.description}</p>
        <a
          href={item.buttonLink}
          className={`inline-block ${item.buttonColor} text-white px-6 py-3 rounded-full font-semibold transition`}
        >
          {item.buttonText}
        </a>
      </div>
    </div>
  ))}
</div>

    </section>
  );
};

export default GetInvolved;
