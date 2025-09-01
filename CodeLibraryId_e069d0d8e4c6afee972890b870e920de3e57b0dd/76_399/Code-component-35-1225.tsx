import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layers, ShoppingBag, Globe } from "lucide-react";

export default function GlassmorphismCards({
  backgroundColor = "rgba(255, 255, 255, 0.7)",
  animationDuration = 0.6,
  cardBorderRadius = 15
}) {
  const [flipped, setFlipped] = useState([false, false, false]);

  const toggleFlip = (index) => {
    const newFlipped = [...flipped];
    newFlipped[index] = !newFlipped[index];
    setFlipped(newFlipped);
  };

  const cardData = [
    {
      number: "01",
      icon: <Layers size={28} />,
      title: "Design UX/UI",
      description: "Je crée des interfaces intuitives, esthétiques et centrées sur l'utilisateur, pour offrir une expérience digitale fluide et mémorable."
    },
    {
      number: "02",
      icon: <ShoppingBag size={28} />,
      title: "E-commerce",
      description: "Je conçois des boutiques en ligne performantes qui allient design impactant et stratégie de conversion efficace."
    },
    {
      number: "03",
      icon: <Globe size={28} />,
      title: "Création de site",
      description: "Je développe des sites web modernes, responsive et optimisés, pensés pour refléter votre identité et atteindre vos objectifs."
    }
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-6 font-['Epilogue']">
      <div className="w-full flex flex-wrap justify-center gap-4 sm:gap-6">
        {cardData.map((card, index) => (
          <div 
            key={index}
            className="perspective-1000 w-full sm:w-[calc(33.333%-1rem)] min-w-[220px] h-64 sm:h-72 md:h-[360px] cursor-pointer"
            onClick={() => toggleFlip(index)}
          >
            <motion.div
              className="w-full h-full relative preserve-3d"
              initial={false}
              animate={{ rotateY: flipped[index] ? 180 : 0 }}
              transition={{ duration: animationDuration, ease: "easeInOut" }}
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              {/* Card Front */}
              <div
                className="absolute w-full h-full flex flex-col justify-between p-6 backface-hidden"
                style={{
                  backgroundColor,
                  borderRadius: `${cardBorderRadius}px`,
                  boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.18)"
                }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-2xl sm:text-3xl font-bold text-gray-800/80 font-['Epilogue']">{card.number}</span>
                  <div className="text-gray-700">
                    {card.icon}
                  </div>
                </div>
                <div className="flex items-center justify-center flex-grow">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-800 font-['Epilogue']">{card.title}</h2>
                </div>
                <div className="flex items-center justify-center pt-4">
                  <span className="text-xs sm:text-sm text-gray-600 font-medium font-['Epilogue']">Clique pour découvrir</span>
                </div>
              </div>
              
              {/* Card Back */}
              <div
                className="absolute w-full h-full flex flex-col justify-center p-6 backface-hidden"
                style={{
                  borderRadius: `${cardBorderRadius}px`,
                  transform: "rotateY(180deg)",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                }}
              >
                <p className="text-center text-gray-800 text-base sm:text-lg leading-relaxed font-medium font-['Epilogue']">
                  {card.description}
                </p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
      
      <style jsx>{`@import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;700;800&display=swap');
        * {
          font-family: 'Epilogue', sans-serif;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
}

//defineProperties(GlassmorphismCards, {
//  backgroundColor: {
//    label: "Couleur de fond",
//    type: "string",
//    defaultValue: "rgba(255, 255, 255, 0.7)"
//  },
//  animationDuration: {
//    label: "Durée d'animation",
//    type: "number",
//    defaultValue: 0.6
//  },
//  cardBorderRadius: {
//    label: "Rayon des bords",
//    type: "number",
//    control: "slider",
//    min: 0,
//    max: 30,
//    step: 1,
//    defaultValue: 15
//  }
//});

//function defineProperties(GlassmorphismCards: ({ backgroundColor, animationDuration, cardBorderRadius }: { backgroundColor?: string | undefined; animationDuration?: number | undefined; cardBorderRadius?: number | undefined; }) => any, arg1: { backgroundColor: { label: string; type: string; defaultValue: string; }; animationDuration: { label: string; type: string; defaultValue: number; }; cardBorderRadius: { label: string; type: string; control: string; min: number; max: number; step: number; defaultValue: number; }; }) {
//  throw new Error("Function not implemented.");
//}
