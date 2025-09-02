// components/ChampionsSection.js
import React from 'react';
import ChampionCard from './championsCard.jsx';

const ChampionsSection = () => {
  const GradientBanner = () => (
    <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 py-10 text-center shadow-md">
      <h1 className="text-4xl font-extrabold text-white tracking-wide">
        Champions
      </h1>
    </div>
  );

  // Data stored inside component
  const championsData = [
    {
      id: 1,
      title: "G.S.O.B | 2025",
      season: "Submerged – 2025",
      description:
        "GSOB Indatwa n’Inkesha is the oldest and one of the most prestigious secondary schools in Rwanda, located in Huye District. It is well known for its strong academic performance and national significance.",
      roadToVictory:
        "Started at district level, promoted to province as no. 5, and finally ended up winning the national competition with an outstanding robot design.",
      image: "src/assets/newImages/gsob.JPG",
      alt: "gsob 2025",
      showHeader: true,
    },
    {
      id: 2,
      title: "Christ Loix | 2024",
      season: "Masterpiece – 2024",
      description:
        "Collège du Christ-Roi de Nyanza is a Catholic school and government-aided. It is located in Butare Diocese, in Southern Province, Nyanza District, Kristu-Umwami Parish. It was started by the Butare Diocese in 1956.",
      roadToVictory:
        "After securing second place at the district level, they advanced to province as underdogs and later shocked everyone by lifting the national championship trophy.",
      image: "src/assets/img/crlx-img.jpg",
      alt: "Champion Woman in STEM",
      showHeader: true,
    },
    {
      id: 3,
      title: "Maranyundo | 2023",
      season: "Energize – 2023",
      description:
        "Maranyundo Girls School is a leading Rwandan boarding school offering science-focused education rooted in respect, responsibility, and leadership. It serves over 400 girls, many from underserved communities, with half on scholarships.",
      roadToVictory:
        "They rose from being ranked fourth at district level, promoted to province as no. 2, and ended up dominating nationals with teamwork and innovation.",
      image: "src/assets/img/maranyundo.jpg",
      alt: "Champion Woman in STEM",
      showHeader: true,
    },
  ];

  return (
    <>
      <GradientBanner />
      {championsData.map((champion) => (
        <ChampionCard key={champion.id} champion={champion} />
      ))}
    </>
  );
};

export default ChampionsSection;
