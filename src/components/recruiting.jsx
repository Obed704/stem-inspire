import React from "react";

// Data for the process steps
const processSteps = [
  {
    id: 1,
    title: "Discovering Interest",
    description:
      "Sharing what FIRST LEGO League is about with schools, students and governments is the first step. When we tell people about our project, parents say their kids have been waiting for an opportunity like this at their school.\n\nWhy are they waiting?",
    img: "src/assets/newImages/discovering-interest.jpg",
    alt: "Classroom",
    highlight: "text-indigo-600",
  },
  {
    id: 2,
    title: "Addressing Roadblocks",
    description:
      "Whether they're located tens of miles from the city, don't have internet, or lack the resources to start a team, STEM Inspires fixes the problem. We also host capacity-building workshops for coaches to enhance their abilities to support the teams they manage.",
    img: "src/assets/img/d5.avif",
    alt: "School Building",
  },
  {
    id: 3,
    title: "Getting it Started",
    description:
      "STEM Inspires meets with students and presents to them the FIRST LEGO League. Highlights of the presentation include the learning and community experiences every member is sure to have if they join. You don't have to say much to gather excitement",
    img: "src/assets/img/d4.avif",
    alt: "Presentation",
  },
  {
    id: 4,
    title: "Continuous Support",
    description:
      "Learning how to build robots isn't easy. With direct communication with the team leaders, STEM Inspires supports the development, building, education, and management of the FIRST LEGO League teams for their first months of learning.",
    img: "src/assets/OUR PROJECT PAGE/continous support.jpg",
    alt: "Support",
  },
];

const RecruitingProcess = () => {
  return (
    <section className="bg-gray-200 py-20 px-6 md:px-24 font-sans">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-extrabold uppercase text-blue-700 tracking-wide">
          Recruiting Schools: The Process
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 max-w-7xl mx-auto text-center">
        {processSteps.map((step) => (
          <div key={step.id} className="flex flex-col items-center px-6">
            <img
              src={step.img}
              alt={step.alt}
              className="w-48 h-48 rounded-full object-cover mb-8 shadow-lg transition-transform duration-300 hover:scale-105"
            />
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
              {step.title}
            </h3>
            <p className="text-gray-600 leading-relaxed max-w-xs whitespace-pre-line">
              {step.description.split("\n").map((line, idx) => (
                <span
                  key={idx}
                  className={line.includes("Why are they waiting?") ? step.highlight : ""}
                >
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecruitingProcess;
