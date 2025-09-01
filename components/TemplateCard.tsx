import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { templateData } from "./TemplateImages";

interface TemplateCardProps {
  template: typeof templateData[0];
  className?: string;
  onClick?: () => void;
  showDetails?: boolean;
}

export function TemplateCard({ template, className = "", onClick, showDetails = true }: TemplateCardProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-300 hover:scale-105 group ${className}`}
      onClick={onClick}
    >
      {/* Image Container - Hauteur légèrement augmentée */}
      <div className="aspect-[4/3] relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
        <ImageWithFallback
          src={template.image}
          alt={template.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Badge prix en overlay */}
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-gray-dark backdrop-blur-sm">
            {template.price}
          </Badge>
        </div>
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gray-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
      </div>
      
      {/* Text Content - En dessous de l'image */}
      <div className="pt-4 space-y-3">
        {/* Titre et catégorie */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-dark">{template.title}</h3>
          <Badge variant="secondary" className="bg-blue-electric/10 text-blue-electric">
            {template.category}
          </Badge>
        </div>
        
        {/* Description et détails (optionnels) */}
        {showDetails && (
          <>
            <p className="text-gray-dark/70 text-sm">{template.description}</p>
            <div className="flex flex-wrap gap-2">
              {template.tags.map((tag) => (
                <span key={tag} className="inline-block px-2 py-1 bg-gray-light text-gray-dark text-xs rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Version simplifiée pour la section vedette
export function TemplateCardFeatured({ template, className = "", onClick }: TemplateCardProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-300 hover:scale-105 group max-w-md ${className}`}
      onClick={onClick}
    >
      {/* Image Container - Hauteur légèrement augmentée */}
      <div className="aspect-[4/3] relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
        <ImageWithFallback
          src={template.image}
          alt={template.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Badge prix */}
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-gray-dark backdrop-blur-sm">
            {template.price}
          </Badge>
        </div>
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gray-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
      </div>
      
      {/* Content complet en dessous */}
      <div className="pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-dark">{template.title}</h3>
          <Badge variant="secondary" className="bg-blue-electric/10 text-blue-electric">
            {template.category}
          </Badge>
        </div>
        <p className="text-gray-dark/70">{template.description}</p>
        <div className="flex flex-wrap gap-2">
          {template.tags.map((tag) => (
            <span key={tag} className="inline-block px-2 py-1 bg-gray-light text-gray-dark text-xs rounded-md">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}