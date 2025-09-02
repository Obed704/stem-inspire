// ChampionsSection.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

// Champions data
const championsData = [
  {
    id: 1,
    name: "G.S.O.B | 2025",
    description:
      "GSOB Indatwa n’Inkesha is the oldest and one of the most prestigious secondary schools in Rwanda, located in Huye District. It is well known for its strong academic performance and national significance.",
    image: "src/assets/newImages/gsob.JPG",
    to :"/champions"
  },
  {
    id: 2,
    name: "Christ Loix | 2024",
    description:
      "Collège du Christ-Roi de Nyanza is a Catholic school and government-aided. It is located in Butare Diocese, in Southern Province, Nyanza District, Kristu-Umwami Parish. It was started by the Butare Diocese in 1956.",
    image: "src/assets/img/crlx-img.jpg",
    to :"/champions"
  },
  {
    id: 3,
    name: "Maranyundo | 2023",
    description:
      "Maranyundo Girls School is a leading Rwandan boarding school offering science-focused education rooted in respect, responsibility, and leadership. It serves over 400 girls, many from underserved communities, with half on scholarships.",
    image: "src/assets/img/maranyundo.jpg",
    to :"/champions"
  },
  // Future champions can be added here
];

const ChampionsSection = () => {
  const [showModal, setShowModal] = useState(false);

  // For now, display first 3 champions
  const displayLimit = 3;
  const hasMore = championsData.length > displayLimit;
  const displayedChampions = championsData.slice(0, displayLimit);

  return (
    <section id="champions" className="py-16 bg-blue-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-800 mb-12">
          Champions in recent years
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {displayedChampions.map((champion) => (
            <div
              key={champion.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105"
            >
              <img
                src={champion.image}
                alt={champion.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">
                  {champion.name}
                </h3>
                <p className="text-gray-600 mb-4">{champion.description}</p>
              </div>
              <div className="text-blue-400 text-2xl font-bold mb-2 px-4"><Link to="champions">more</Link></div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        {hasMore && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-3 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition"
            >
              View More
            </button>
          </div>
        )}

        {/* Modal for extra champions */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl max-w-4xl w-full p-6 relative overflow-y-auto max-h-[80vh]">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 text-2xl"
              >
                &times;
              </button>

              <h3 className="text-2xl font-bold mb-6 text-center text-blue-700">
                All Champions
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {championsData.map((champion) => (
                  <div
                    key={champion.id}
                    className="bg-gray-100 rounded-xl overflow-hidden shadow p-4 flex flex-col"
                  >
                    <img
                      src={champion.image}
                      alt={champion.name}
                      className="w-full h-36 object-cover rounded-lg mb-4"
                    />
                    <h4 className="text-lg font-semibold text-blue-700 mb-2">
                      {champion.name}
                    </h4>
                    <p className="text-gray-700 text-sm">
                      {champion.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ChampionsSection;
