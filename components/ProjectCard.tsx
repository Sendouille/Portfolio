import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  onClick?: () => void;
  className?: string;
}

export function ProjectCard({ title, category, image, onClick, className = "" }: ProjectCardProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-300 hover:scale-105 group ${className}`}
      onClick={onClick}
    >
      {/* Image Container - Hauteur légèrement augmentée */}
      <div className="aspect-[4/3] relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gray-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
      </div>
      
      {/* Text Content - En dessous de l'image */}
      <div className="pt-4 flex justify-between items-start">
        {/* Title - Left */}
        <div>
          <h3 className="text-gray-dark font-medium">
            {title}
          </h3>
        </div>
        
        {/* Category - Right */}
        <div>
          <span className="text-gray-dark/60 text-sm">
            {category}
          </span>
        </div>
      </div>
    </div>
  );
}

// Full width variant like in the Figma design
export function ProjectCardFullWidth({ title, category, image, onClick }: ProjectCardProps) {
  return (
    <div className="max-w-md mx-auto">
      <div 
        className="cursor-pointer transition-all duration-300 hover:scale-105 group"
        onClick={onClick}
      >
        {/* Image Container - Hauteur légèrement augmentée pour cohérence */}
        <div className="aspect-[5/4] relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gray-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
        </div>
        
        {/* Text Content - En dessous de l'image */}
        <div className="pt-4 flex justify-between items-start">
          {/* Title - Left */}
          <div>
            <h3 className="text-gray-dark font-medium">
              {title}
            </h3>
          </div>
          
          {/* Category - Right */}
          <div>
            <span className="text-gray-dark/60 text-sm">
              {category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}