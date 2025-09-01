import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AnimatedBackgroundProps {
  images: string[];
  children: React.ReactNode;
  className?: string;
  animationDuration?: number;
}

export function AnimatedBackground({
  images,
  children,
  className = "",
  animationDuration = 5000
}: AnimatedBackgroundProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Images animées en arrière-plan */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <ImageWithFallback
            key={index}
            src={image}
            alt={`Background ${index + 1}`}
            className="absolute inset-0 w-full h-full object-cover animate-fade-in-out"
            style={{
              animationDelay: `${index * animationDuration}ms`,
              animationDuration: `${animationDuration * images.length}ms`
            }}
          />
        ))}
      </div>

      {/* Overlay avec dégradé de marque */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-start/20 via-transparent to-violet-pastel/30 z-10"></div>

      {/* Contenu par-dessus */}
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
}

// Alternative avec parallax simple
export function ParallaxBackground({
  backgroundImage,
  children,
  className = ""
}: {
  backgroundImage: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Image de fond avec effet parallax */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-fixed transform scale-110"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          willChange: 'transform'
        }}
      ></div>

      {/* Overlay animé */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-start/30 via-violet-pastel/20 to-blue-electric/40 animate-pulse z-10"></div>

      {/* Contenu */}
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
}