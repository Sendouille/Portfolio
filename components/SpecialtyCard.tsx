import { useState } from "react";
import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface SpecialtyCardProps {
  number: string;
  title: string;
  description: string;
  backDescription: string;
  icon: LucideIcon;
}

export function SpecialtyCard({ 
  number, 
  title, 
  description, 
  backDescription, 
  icon: Icon
}: SpecialtyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div 
      className="w-full h-64 cursor-pointer perspective-1000"
      onClick={toggleFlip}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Front of card */}
        <div
          className="absolute w-full h-full flex flex-col justify-between items-center p-8 backface-hidden rounded-2xl glassmorphism-enhanced"
        >
          <div className="flex justify-between items-center w-full">
            <span className="text-2xl font-bold text-gray-dark/80">{number}</span>
            <div className="w-16 h-16 bg-gradient-to-r from-blue-electric to-violet-pastel rounded-2xl flex items-center justify-center">
              <Icon className="h-8 w-8 text-white-pure" />
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-gray-dark text-center">{title}</h3>
          
          <span className="text-xs text-gray-dark/60 font-medium">Clique pour découvrir</span>
        </div>

        {/* Back of card */}
        <div
          className="absolute w-full h-full flex flex-col justify-center p-6 md:p-8 backface-hidden rounded-2xl"
          style={{
            transform: "rotateY(180deg)",
            backgroundColor: "#ffffff",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mx-auto">
              <Icon className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed font-medium">
              {backDescription}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}