import { useState, useEffect, useCallback } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface VimeoBackgroundProps {
  videoId: string; // ID de votre vidéo Vimeo (ex: "123456789")
  posterImage?: string; // Image de fallback
  children: React.ReactNode;
  className?: string;
  overlay?: boolean;
  overlayOpacity?: number;
  quality?: 'auto' | '240p' | '360p' | '540p' | '720p' | '1080p';
  showControls?: boolean;
}

export function VimeoBackground({
  videoId,
  posterImage,
  children,
  className = "",
  overlay = true,
  overlayOpacity = 0.4,
  quality = 'auto',
  showControls = false
}: VimeoBackgroundProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Construction de l'URL Vimeo avec paramètres pour background
  const vimeoUrl = `https://player.vimeo.com/video/${videoId}?` +
    new URLSearchParams({
      background: showControls ? '0' : '1', // Mode background sans contrôles
      autoplay: '1',
      loop: '1',
      muted: '1',
      quality: quality,
      byline: '0', // Masquer les infos vidéo
      portrait: '0', // Masquer l'avatar
      title: '0', // Masquer le titre
      sidedock: '0', // Masquer la sidebar
      controls: showControls ? '1' : '0'
    }).toString();

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
  }, []);

  useEffect(() => {
    // Précharger la vidéo avec un délai
    const timer = setTimeout(() => {
      if (!hasError) {
        setIsLoaded(true);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [hasError]);

  // Si pas d'ID vidéo, afficher seulement l'image ou un gradient
  if (!videoId) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {posterImage ? (
          <div className="absolute inset-0 w-full h-full">
            <ImageWithFallback
              src={posterImage}
              alt="Background"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-start/20 via-violet-pastel/10 to-blue-electric/30" />
        )}
        
        {overlay && (
          <div 
            className="absolute inset-0 z-10"
            style={{
              background: `linear-gradient(135deg, rgba(107, 158, 255, ${overlayOpacity * 0.6}) 0%, rgba(180, 169, 255, ${overlayOpacity * 0.4}) 50%, rgba(30, 86, 255, ${overlayOpacity * 0.8}) 100%)`
            }}
          />
        )}
        
        <div className="relative z-20">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Vidéo Vimeo en arrière-plan */}
      {!hasError && (
        <div className="absolute inset-0 w-full h-full">
          <iframe
            src={vimeoUrl}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              minWidth: '100%',
              minHeight: '100%',
              width: '100vw',
              height: '56.25vw', // Ratio 16:9
              minHeight: '100vh',
              minWidth: '177.77vh', // Ratio 16:9
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              border: 'none',
              pointerEvents: showControls ? 'auto' : 'none'
            }}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            onLoad={handleLoad}
            onError={handleError}
            title="Background Video"
          />
        </div>
      )}

      {/* Image de fallback si erreur ou chargement */}
      {(hasError || !isLoaded) && posterImage && (
        <div className="absolute inset-0 w-full h-full">
          <ImageWithFallback
            src={posterImage}
            alt="Video Background"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Gradient de fallback si pas d'image */}
      {(hasError || !isLoaded) && !posterImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-start/20 via-violet-pastel/10 to-blue-electric/30" />
      )}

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

// Version simplifiée avec styles de marque intégrés
export function VimeoBackgroundBranded({
  videoId,
  posterImage,
  children,
  className = ""
}: {
  videoId: string;
  posterImage?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <VimeoBackground
      videoId={videoId}
      posterImage={posterImage}
      className={className}
      overlay={true}
      overlayOpacity={0.3}
      quality="720p"
    >
      {children}
    </VimeoBackground>
  );
}

// Composant pour une section avec vidéo Vimeo visible
export function VimeoSection({
  videoId,
  title,
  description,
  aspectRatio = "16/9",
  className = ""
}: {
  videoId: string;
  title?: string;
  description?: string;
  aspectRatio?: string;
  className?: string;
}) {
  const vimeoUrl = `https://player.vimeo.com/video/${videoId}?` +
    new URLSearchParams({
      autoplay: '0',
      loop: '0',
      muted: '0',
      quality: 'auto',
      byline: '1',
      portrait: '1',
      title: '1',
      controls: '1'
    }).toString();

  return (
    <div className={`space-y-4 ${className}`}>
      {title && (
        <h3 className="text-xl font-semibold text-gray-dark">{title}</h3>
      )}
      
      <div 
        className="relative bg-gray-light rounded-2xl overflow-hidden"
        style={{ aspectRatio }}
      >
        <iframe
          src={vimeoUrl}
          className="absolute inset-0 w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
      
      {description && (
        <p className="text-gray-dark/70">{description}</p>
      )}
    </div>
  );
}