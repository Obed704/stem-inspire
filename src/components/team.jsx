// components/TeamSection.jsx
import React from "react";

const teamMembers = [
  {
    id: 1,
    name: "Amelia Wyler",
    role: "Founder",
    email: "amelia@steminspires.tech",
    image: "src/assets/img/team/Amelia Wyler.avif",
  },
  {
    id: 2,
    name: "Vienna Wyler",
    role: "Founder",
    email: "vienna@steminspires.tech",
    image: "src/assets/img/team/vienna wyler.avif",
  },
  {
    id: 3,
    name: "Happy Herman",
    role: "Human Resources Manager",
    email: "happy@steminspires.tech",
    image: "src/assets/img/team/happ herman.avif",
  },
  {
    id: 4,
    name: "Philemon Mucyo",
    role: "Robotics Trainer",
    email: "philemon@steminspires.tech",
    image: "src/assets/img/team/philemon_edited.avif",
  },
  {
    id: 5,
    name: "Prudence Ayivi",
    role: "STEM Coach",
    email: "prudence@steminspires.tech",
    image: "src/assets/img/team/Prudence Ayivi_edited.avif",
  },
  {
    id: 6,
    name: "Fidèle Manirafasha",
    role: "Robotics Trainer",
    email: null,
    image: "src/assets/img/team/Fidele Manirafasha_PNG.avif",
  },
  {
    id: 7,
    name: "Ismael Kaleeba",
    role: "Student Ambassador",
    email: null,
    image: "src/assets/img/team/ismael_edited.avif",
  },
  {
    id: 8,
    name: "Jeremie Habumugisha",
    role: "Student Mentor",
    email: null,
    image: "src/assets/img/team/jeremie.avif",
  },
  {
    id: 9,
    name: "Philemon Mucyo",
    role: "Robotics Trainer",
    email: "philemon@steminspires.tech",
    image:
      "images/first-lego-league-competition--kigali-16-march-2024_53591327468_o.jpg",
  },
  {
    id: 10,
    name: "Ishimwe Yves",
    role: "Student Ambassador",
    email: null,
    image: "src/assets/img/team/ishimwe karamage yves_edited.avif",
  },
  {
    id: 11,
    name: "Alma Power",
    role: "Robotics Trainer",
    email: null,
    image: "src/assets/img/team/Alma Power_edited_edited.avif",
  },
  {
    id: 12,
    name: "Owen Cooper",
    role: "Robotics Trainer",
    email: null,
    image: "src/assets/img/team/Owen Cooper_edited.avif",
  },
];

const TeamSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 bg-gray-100">
      <h2 className="text-3xl font-bold text-center text-primary dark:text-blue-400 mb-12">
        Our Team
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center p-5 flex flex-col items-center"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover mb-4 shadow-sm"
            />
            <h3 className="text-lg font-bold text-gray-800 mb-1 capitalize break-words text-center">
              {member.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 capitalize break-words text-center">
              {member.role}
            </p>
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                className="text-sm break-all text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 underline text-center"
              >
                {member.email}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
