import { useState, useRef, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VideoBackground3DProps {
  children?: React.ReactNode;
  className?: string;
}

export function VideoBackground3D({ children, className = "" }: VideoBackground3DProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(true); // Force l'affichage de l'image par défaut
  const videoRef = useRef<HTMLVideoElement>(null);

  // Fallback image haute qualité avec formes 3D bleues
  const fallbackImage = "https://images.unsplash.com/photo-1724770160730-e9d46dc55002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGJsdWUlMjAzZCUyMGdlb21ldHJpYyUyMHNoYXBlcyUyMG1vZGVybnxlbnwxfHx8fDE3NTY2NzI3Mjd8MA&ixlib=rb-4.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

  // URLs de vidéos 3D bleues (exemples - remplacer par de vraies URLs)
  const videoSources = [
    // Vidéo Vimeo ou autre plateforme avec des formes 3D bleues animées
    "https://player.vimeo.com/external/418970661.hd.mp4?s=8c0c8b8c8b8c8b8c8b8c8b8c8b8c8b8c8b8c8b8c&profile_id=175", // Exemple
    // Fallback vers image si vidéo indisponible
  ];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => {
      setIsVideoLoaded(true);
    };

    const handleError = () => {
      console.log("Erreur de chargement vidéo, utilisation de l'image de fallback");
      setShowFallback(true);
    };

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);

    // Tentative de chargement avec timeout
    const timeoutId = setTimeout(() => {
      if (!isVideoLoaded) {
        console.log("Timeout vidéo, utilisation de l'image de fallback");
        setShowFallback(true);
      }
    }, 5000);

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
      clearInterval(timeoutId);
    };
  }, [isVideoLoaded]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background avec vidéo ou image de fallback */}
      <div className="absolute inset-0 z-0">
        {!showFallback ? (
          <>
            {/* Vidéo 3D bleue */}
            <video
              ref={videoRef}
              className={`video-background transition-opacity duration-1000 ${
                isVideoLoaded ? 'opacity-60' : 'opacity-0'
              }`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="https://player.vimeo.com/external/418970661.hd.mp4?s=example" type="video/mp4" />
              {/* Fallback vers image si vidéo ne se charge pas */}
            </video>
            
            {/* Preloader pendant le chargement */}
            {!isVideoLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-start via-violet-pastel to-blue-electric flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              </div>
            )}
          </>
        ) : (
          /* Image de fallback avec animation Ken Burns */
          <div className="absolute inset-0">
            <ImageWithFallback
              src={fallbackImage}
              alt="Formes 3D Géométriques Bleues Modernes"
              className="w-full h-full object-cover animate-ken-burns opacity-60"
            />
          </div>
        )}

        {/* Overlay animé avec dégradé bleu */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-electric/30 via-violet-pastel/20 to-blue-gradient-start/40 animate-gradient-shift"></div>
        
        {/* Sphères 3D animées en overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Grande sphère principale */}
          <div 
            className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full animate-sphere-pulse"
            style={{
              background: `radial-gradient(circle, 
                rgba(30, 86, 255, 0.6) 0%, 
                rgba(107, 158, 255, 0.4) 35%, 
                rgba(180, 169, 255, 0.3) 60%,
                transparent 80%
              )`,
              filter: 'blur(3px)',
              animation: 'float 12s ease-in-out infinite, sphere-pulse 8s ease-in-out infinite alternate'
            }}
          />
          
          {/* Sphères secondaires */}
          <div 
            className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full animate-float-delay"
            style={{
              background: `radial-gradient(circle, 
                rgba(180, 169, 255, 0.7) 0%, 
                rgba(107, 158, 255, 0.5) 50%,
                transparent 70%
              )`,
              filter: 'blur(2px)',
              animation: 'float 10s ease-in-out infinite reverse'
            }}
          />
          
          <div 
            className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full animate-float-delay-2"
            style={{
              background: `radial-gradient(circle, 
                rgba(30, 86, 255, 0.5) 0%, 
                rgba(163, 185, 255, 0.4) 40%,
                transparent 70%
              )`,
              filter: 'blur(1.5px)',
              animation: 'float 8s ease-in-out infinite'
            }}
          />
        </div>
      </div>

      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Animations CSS pour les effets 3D et dégradés
const videoBackground3DStyles = `
@keyframes gradient-shift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) translateX(0px);
  }
  33% {
    transform: translateY(-30px) translateX(10px);
  }
  66% {
    transform: translateY(-10px) translateX(-15px);
  }
}

@keyframes sphere-pulse {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.1);
    opacity: 0.6;
  }
}

@keyframes ken-burns {
  0% {
    transform: scale(1.1) translate(0, 0);
  }
  25% {
    transform: scale(1.2) translate(-1%, -1%);
  }
  50% {
    transform: scale(1.15) translate(1%, 0);
  }
  75% {
    transform: scale(1.25) translate(0, 1%);
  }
  100% {
    transform: scale(1.1) translate(0, 0);
  }
}

.animate-gradient-shift {
  background-size: 200% 200%;
  animation: gradient-shift 8s ease-in-out infinite;
}

.animate-ken-burns {
  animation: ken-burns 20s infinite ease-in-out;
}

.animate-sphere-pulse {
  animation: sphere-pulse 8s ease-in-out infinite alternate;
}

.animate-float-delay {
  animation: float 10s ease-in-out infinite reverse;
}

.animate-float-delay-2 {
  animation: float 8s ease-in-out infinite;
}
`;

// Injection du style dans le document
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = videoBackground3DStyles;
  document.head.appendChild(styleSheet);
}