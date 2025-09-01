import { ImageWithFallback } from "./figma/ImageWithFallback";
import profileImage from "figma:asset/ba40ed26664561f20cfdb2a98a3726f8b2080b24.png";

interface ProfileImageProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  alt?: string;
  showHoverEffect?: boolean;
}

const sizeClasses = {
  sm: "w-16 h-16",
  md: "w-24 h-24", 
  lg: "w-32 h-32",
  xl: "w-48 h-48"
};

export function ProfileImage({
  size = "lg",
  className = "",
  alt = "Richard Dorian - Designer UI/UX",
  showHoverEffect = true
}: ProfileImageProps) {
  const hoverEffect = showHoverEffect 
    ? "grayscale hover:grayscale-0 transition-all duration-500"
    : "";

  return (
    <div className={`${sizeClasses[size]} ${className} relative overflow-hidden rounded-2xl`}>
      <ImageWithFallback
        src={profileImage}
        alt={alt}
        className={`w-full h-full object-cover rounded-2xl shadow-lg ${hoverEffect}`}
      />
      {showHoverEffect && (
        <div className="absolute inset-0 rounded-2xl ring-4 ring-white-pure/50 shadow-lg"></div>
      )}
    </div>
  );
}

// Version pour la page d'accueil (plus grande)
export function ProfileImageHome({ className = "" }: { className?: string }) {
  return (
    <div className={`aspect-square max-w-sm mx-auto bg-gradient-to-br from-gray-light to-violet-pastel/20 rounded-3xl relative overflow-hidden ${className}`}>
      <ImageWithFallback
        src={profileImage}
        alt="Richard Dorian - Designer UI/UX"
        className="w-full h-full object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-electric/10 to-transparent rounded-3xl"></div>
    </div>
  );
}

// Version pour la page de contact (plus petite, centrée)
export function ProfileImageContact({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-32 h-32 mx-auto ${className}`}>
      <ImageWithFallback
        src={profileImage}
        alt="Richard Dorian"
        className="w-full h-full object-cover rounded-2xl shadow-lg grayscale hover:grayscale-0 transition-all duration-500"
      />
      <div className="absolute inset-0 rounded-2xl ring-4 ring-white-pure/50 shadow-lg"></div>
    </div>
  );
}