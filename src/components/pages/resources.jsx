// components/DownloadsSection.jsx
import React from "react";
import Footer from "../Footer";
import Navbar from "../Header";


const downloads = [
  {
    id: 1,
    title: "Team Timeline",
    description:
      "Here is a week-by-week schedule to keep your team on track for developing your robot and project for the upcoming competition!",
    linkText: "Download pdf",
    linkHref:
      "https://www.steminspires.tech/_files/ugd/a25e75_440939e5f90d44dc8872b6974a8e61bd.pdf",
    fileType: "📄 PDF",
    fileSize: "1.2 MB",
    image: "src/assets/img/team timeline pic.avif",
    alt: "PDF",
  },
  {
    id: 2,
    title: "Weekly Schedule",
    description: "Here is a week-by-week schedule",
    linkText: "Explore",
    linkHref:
      "https://www.steminspires.tech/_files/ugd/a25e75_440939e5f90d44dc8872b6974a8e61bd.pdf",
    fileType: "📄 PDF",
    fileSize: "Google Docs",
    image: "src/assets/img/team timeline pic.avif",
    alt: "PDF",
  },
  {
    id: 3,
    title: "Programming App",
    description:
      'Click here to download the SPIKE Programming application or launch it on your web browser. Then click on the arrow next to "LAUNCH WEB APP" and click "Download - 2.0.8".',
    linkText: "Download",
    linkHref: "https://education.lego.com/en-us/downloads/spike-app/software",
    fileType: "📄 PDF",
    fileSize: "1.3 GB",
    image: "src/assets/img/spike.jpg",
    alt: "PDF",
  },
  {
    id: 4,
    title: "Basic Curriculum",
    description:
      "Here is the basic FLL curriculum to teach students how to build and program the robots: Competition Ready | SPIKE Prime Unit Plan | LEGO® Education.",
    linkText: "Take a look",
    linkHref: "https://education.lego.com/en-us/lessons/prime-competition-ready",
    fileType: "",
    fileSize: "",
    image: "src/assets/img/basic curriculum pic.avif",
    alt: "PDF",
  },
];

  const videos = [
    {
      id: 1,
      title: "Robot Design",
      description: "Learn about robot design concepts and techniques.",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=PL26PXKDQ0p1Sm-IrFsWuaBdXD1ixn9_q1",
    },
    {
      id: 2,
      title: "For Coach",
      description: "Guides and tips designed for coaches.",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=PL26PXKDQ0p1TDzfEC0fYH7y58cFqWYdlL",
    },
    {
      id: 3,
      title: "Innovation Project",
      description: "Showcase of creative innovation projects.",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=PL26PXKDQ0p1T_dbxuuyO2GFE7CbEDRoCh",
    },
    {
      id: 4,
      title: "For Programming",
      description: "Programming lessons and tutorials.",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=PL26PXKDQ0p1Td1cgPxx--skcPnbrMfBDu",
    },
    {
      id: 5,
      title: "For Robot Game",
      description: "Gameplay and strategies for robot competitions.",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=PL26PXKDQ0p1TvOHv3ERTtnqkt6aUW62rL",
    },
    {
      id: 6,
      title: "Building Attachments",
      description: "Learn how to build robot attachments.",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=PL26PXKDQ0p1TvOHv3ERTtnqkt6aUW62rL",
    },
  ];

const DownloadsSection = () => {
  return (
   <><Navbar/>
    <section className="max-w-full mx-auto px-6 py-32 bg-gray-800">
      <h2 className="text-3xl font-bold text-center text-primary dark:text-blue-400 mb-12">
        📥 Download Files
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
        {downloads.map((item) => (
          <div
            key={item.id}
            className="bg-gray-100 dark:bg-gray-800 rounded-2xl w-full max-w-[280px] border border-blue-500 dark:border-blue-600 hover:shadow-white shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.alt}
              className="w-full max-h-44 object-cover rounded-t-2xl"
            />
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-300 mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 flex-1">
                {item.description}
              </p>
              {item.fileType && item.fileSize && (
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <span>{item.fileType}</span>
                  <span>{item.fileSize}</span>
                </div>
              )}
              <a
                href={item.linkHref}
                download
                className="block bg-blue-500 text-center bg-primary text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition"
              >
                {item.linkText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
    <section className="max-w-full mx-auto px-6 pb-6 bg-gray-800">
      <h2 className="text-3xl font-bold text-center text-primary dark:text-blue-400 mb-12">
        🎥 Watch Our Playlists
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {videos.map((item) => (
          <div
            key={item.id}
            className="bg-gray-100 dark:bg-gray-800 rounded-2xl w-full max-w-[360px] border border-blue-500 dark:border-blue-600 hover:shadow-white shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden"
          >
            <div className="w-full h-52">
              <iframe
                src={item.embedUrl}
                title={item.title}
                className="w-full h-full rounded-t-2xl"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-300 mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                {item.description}
              </p>
              <a
                href={item.embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block bg-blue-500 text-center bg-primary text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition"
              >
                Open Playlist
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
    <Footer/></>
  );
};

export default DownloadsSection;
