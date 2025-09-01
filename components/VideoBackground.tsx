import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface VideoBackgroundProps {
  src: string;
  posterImage?: string;
  children: React.ReactNode;
  className?: string;
  overlay?: boolean;
  overlayOpacity?: number;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
}

export function VideoBackground({
  src,
  posterImage,
  children,
  className = "",
  overlay = true,
  overlayOpacity = 0.4,
  autoPlay = true,
  muted = true,
  loop = true
}: VideoBackgroundProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Vidéo de fond */}
      {!videoError && (
        <video
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          playsInline
          poster={posterImage}
          className="absolute inset-0 w-full h-full object-cover z-0"
          onLoadedData={() => setVideoLoaded(true)}
          onError={() => setVideoError(true)}
        >
          <source src={src} type="video/mp4" />
          <source src={src.replace('.mp4', '.webm')} type="video/webm" />
        </video>
      )}

      {/* Image de fallback si la vidéo ne charge pas */}
      {(videoError || !videoLoaded) && posterImage && (
        <div className="absolute inset-0 w-full h-full z-0">
          <ImageWithFallback
            src={posterImage}
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Overlay avec opacité personnalisable */}
      {overlay && (
        <div 
          className="absolute inset-0 bg-gray-dark z-10"
          style={{ opacity: overlayOpacity }}
        ></div>
      )}

      {/* Contenu par-dessus */}
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
}

// Variante avec dégradé de marque
export function VideoBackgroundBranded({
  src,
  posterImage,
  children,
  className = ""
}: {
  src: string;
  posterImage?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <VideoBackground
      src={src}
      posterImage={posterImage}
      className={className}
      overlay={false}
      children={
        <>
          {/* Overlay avec dégradé de marque */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-start/20 via-transparent to-violet-pastel/30 z-10"></div>
          <div className="relative z-20">
            {children}
          </div>
        </>
      }
    />
  );
}

// Variante pour section avec contrôles vidéo
export function VideoSection({
  src,
  posterImage,
  children,
  className = "",
  showControls = false
}: {
  src: string;
  posterImage?: string;
  children: React.ReactNode;
  className?: string;
  showControls?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Conteneur vidéo */}
      <div className="aspect-video bg-gray-light rounded-2xl overflow-hidden mb-8">
        <video
          controls={showControls}
          poster={posterImage}
          className="w-full h-full object-cover"
        >
          <source src={src} type="video/mp4" />
          <source src={src.replace('.mp4', '.webm')} type="video/webm" />
          Votre navigateur ne supporte pas les vidéos HTML5.
        </video>
      </div>
      
      {/* Contenu sous la vidéo */}
      {children}
    </div>
  );
}