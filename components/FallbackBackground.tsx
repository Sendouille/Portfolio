import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface FallbackBackgroundProps {
  posterImage?: string;
  children: React.ReactNode;
  className?: string;
  overlay?: boolean;
  overlayOpacity?: number;
}

// Composant de secours sans vidéo pour éviter les erreurs
export function FallbackBackground({
  posterImage,
  children,
  className = "",
  overlay = true,
  overlayOpacity = 0.4
}: FallbackBackgroundProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Image de fond ou gradient */}
      {posterImage ? (
        <div className="absolute inset-0 w-full h-full">
          <ImageWithFallback
            src={posterImage}
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-start/10 via-white-pure to-violet-pastel/15" />
      )}

      {/* Formes organiques 3D */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="organic-shape-brand-1 top-1/4 right-1/4"></div>
        <div className="organic-shape-brand-2 bottom-1/3 right-1/2"></div>
        <div className="organic-shape-brand-3 top-1/2 right-1/3"></div>
        
        {/* Additional geometric elements */}
        <div className="geometric-cube top-20 right-20"></div>
        <div className="geometric-sphere bottom-32 right-16"></div>
        <div className="absolute top-1/3 right-10 w-8 h-8 bg-gradient-to-r from-blue-electric to-violet-pastel rounded-full animate-float-delay-2 opacity-70"></div>
      </div>

      {/* Overlay avec dégradé de marque */}
      {overlay && (
        <div 
          className="absolute inset-0 z-10"
          style={{
            background: `linear-gradient(135deg, rgba(107, 158, 255, ${overlayOpacity * 0.6}) 0%, rgba(180, 169, 255, ${overlayOpacity * 0.4}) 50%, rgba(30, 86, 255, ${overlayOpacity * 0.8}) 100%)`,
            backdropFilter: 'blur(1px)'
          }}
        />
      )}

      {/* Contenu par-dessus */}
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
}

// Version avec les styles de marque intégrés
export function FallbackBackgroundBranded({
  posterImage,
  children,
  className = ""
}: {
  posterImage?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <FallbackBackground
      posterImage={posterImage}
      className={className}
      overlay={true}
      overlayOpacity={0.3}
    >
      {children}
    </FallbackBackground>
  );
}