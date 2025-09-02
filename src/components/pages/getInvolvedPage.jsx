// components/GetInvolved.jsx

const involvementCards = [
  {
    id: 1,
    title: "Sharing Skills",
    description: "Do you have cool ideas for this year's LEGO League theme?",
    linkText: "Share them with our teams!",
    linkHref: "#",
    image: "src/assets/img/sharing skills.avif",
    alt: "Person sharing skills with students",
  },
  {
    id: 2,
    title: "Sending Used Pieces",
    description: "Have retired LEGO devices or tools? Contact us via the",
    linkText: "form",
    linkHref: "#",
    image: "src/assets/img/pieces.avif",
    alt: "Used LEGO pieces",
  },
  {
    id: 3,
    title: "Helping Hand",
    description: "Live in Rwanda? Join us on site and help build with the team.",
    linkText: "Let us know!",
    linkHref: "#",
    image: "src/assets/img/helping hand.avif",
    alt: "Helping hand on building site",
  },
];

const GetInvolved = () => {
  return (
    <>
      <section className="bg-gradient-to-br from-blue-200 to-blue-100 py-24 px-6" id="involved">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
            support
          </h1>
          <h2 className="text-blue-800 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Collaboration is at the heart of STEM Inspires. Here’s how you can contribute:
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {involvementCards.map((card) => (
            <div
              key={card.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform duration-500 hover:scale-[1.03] flex flex-col items-center p-8"
            >
              {/* Image */}
              <div className="relative w-32 h-32 mb-6">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="w-full h-full object-cover rounded-full border-4 border-yellow-400 shadow-md group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-yellow-500 transition-colors duration-300">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed mb-4 text-center">
                {card.description}{" "}
                <a
                  href={card.linkHref}
                  className="text-blue-600 hover:text-yellow-500 font-semibold underline transition-colors duration-300"
                >
                  {card.linkText}
                </a>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default GetInvolved;
