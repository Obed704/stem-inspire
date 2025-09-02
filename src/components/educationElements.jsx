import React from "react";

// Data for the cards
const educationElements = [
  {
    id: 1,
    title: "Build Excitement",
    description:
      "By visiting schools to showcase the FLL program we generate a vision for what's possible. We talk to heads of school, teachers, and students to make sure they are all ready to commit 100%.",
    img: "src/assets/OUR PROJECT PAGE/BUILDING EXICITEMENTS.jpg",
    alt: "Excited Children",
    borderColor: "border-blue-100",
  },
  {
    id: 2,
    title: "Build the Resource Base",
    description:
      "We donate starter kits, expansion sets, and competition mats to schools that are interested in the competition but can't afford it on their own.",
    img: "src/assets/img/resource-base.avif",
    alt: "Resources",
    borderColor: "border-gray-100",
  },
  {
    id: 3,
    title: "Build Engineers",
    description:
      "Continuous support helps teams reach their full potential. We host mentoring sessions, share online resources, and meet with the team on a weekly basis.",
    img: "src/assets/newImages/GROW THE VISION - axel.jpg",
    alt: "Engineers",
    borderColor: "border-gray-100",
  },
];

const EducationElements = () => {
  return (
    <section className="bg-gray-300 py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 uppercase tracking-tight">
          Elements of Education
        </h2>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
          There are three key parts we focus on to equip and educate our program
          participants for the best chances of commitment and success.
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-3 max-w-6xl mx-auto">
        {educationElements.map(({ id, title, description, img, alt, borderColor }) => (
          <div
            key={id}
            className="bg-gray-300 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition"
          >
            <img
              src={img}
              alt={alt}
              className={`w-44 h-44 object-cover rounded-full mx-auto mb-6 border-4 ${borderColor} shadow-md`}
            />
            <h3 className="text-xl font-semibold uppercase text-gray-800 mb-3">
              {title}
            </h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <a
          href="contact.html"
          className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-medium rounded-full shadow-md hover:bg-blue-700 transition duration-300"
        >
          Take It to Your School
        </a>
      </div>
    </section>
  );
};

export default EducationElements;
