import React from "react";

// Data for Mission & Vision
const missionVisionData = {
  title: "Our Mission & Vision",
  cards: [
    {
      id: 1,
      title: "Our Mission",
      description:
        "We are bringing FIRST LEGO League (FLL) robotics to children ages 9 to 16 to teach the basics of robot design, programming, and problem solving all through a competitive and engaging hands-on learning experience.",
      borderColor: "border-blue-600",
      shadowColor: "hover:shadow-blue-400/50",
    },
    {
      id: 2,
      title: "Our Vision",
      description:
        "To create a world where young people dream big, develop confidence in STEM, and use robotics to innovate, solve real-world problems, and shape a better future.",
      borderColor: "border-green-500",
      shadowColor: "hover:shadow-yellow-400/50",
    },
  ],
};

const MissionVision = () => {
  // helper to color letters
  const renderColoredTitle = (text) => {
    const colors = ["text-blue-400", "text-yellow-400", "text-green-400"];
    return text.split("").map((char, i) => (
      <span key={i} className={colors[i % colors.length]}>
        {char}
      </span>
    ));
  };

  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      {/* Section Title */}
      <h2 className="text-4xl font-extrabold text-center mb-16 text-white ">
        {missionVisionData.title}
      </h2>

      {/* Cards container */}
      <div className="flex flex-col md:flex-row md:space-x-10 space-y-10 md:space-y-0 items-stretch">
        {missionVisionData.cards.map((card) => (
          <div
            key={card.id}
            className={`flex-1 h-full min-h-[360px] relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-10 shadow-xl ${card.borderColor} ${card.shadowColor} transition duration-500 ease-in-out hover:scale-[1.02] group flex flex-col justify-between`}
          >
            <div>
              {/* Colored title */}
              <h3 className="text-2xl font-semibold mb-4">
                {renderColoredTitle(card.title)}
              </h3>
              <p className="text-gray-300 leading-relaxed lg:leading-8">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MissionVision;
