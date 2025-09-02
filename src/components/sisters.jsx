import React from "react";

const sisters = [
  {
    name: "Amelia Wyler",
    img: "src/assets/img/team/Amelia Wyler.avif",
  },
  {
    name: "Vienna Wyler",
    img: "src/assets/img/team/vienna wyler.avif",
  },
];

const SistersCard = () => {
  return (
    <section className="sisters-card max-w-5xl mx-auto my-32 p-10 bg-white rounded-2xl shadow-lg border border-gray-200">
      {/* Main container */}
      <div className="flex flex-col items-center gap-4">

        {/* Images row */}
        <div className="flex flex-row gap-4">
          {sisters.map((sister, index) => (
            <div
              key={index}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden shadow-md hover:scale-105 transition-transform duration-300"
            >
              <img
                src={sister.img}
                alt={sister.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700 text-center mt-4 lg:mt-0">
          sisters in stem
        </h2>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-base md:text-lg leading-relaxed text-justify max-w-3xl mx-auto mt-8">
        <strong>Amelia and Vienna</strong> started STEM Inspires when we moved
        to <strong>Rwanda in 2022</strong> after visiting Kigali often in our
        childhood. Having been involved with FIRST since primary school, we have
        first-hand experience with not just the method and quality of
        engineering education, but also the competitive fun FIRST offers.{" "}
        <strong>
          Together, we're inspiring students to embrace the challenge, power,
          and FUN of STEM.
        </strong>
      </p>
    </section>
  );
};

export default SistersCard;
