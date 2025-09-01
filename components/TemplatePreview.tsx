import { Button } from "./ui/button";
import templatePreviewImage from "figma:asset/e48e8c80d2af8b7d56de44455b1beeb4b8d9fd72.png";
import { ModernSphereBackground } from "./ModernSphereBackground";

interface TemplatePreviewProps {
  onPageChange: (page: string) => void;
}

export function TemplatePreview({ onPageChange }: TemplatePreviewProps) {
  return (
    <ModernSphereBackground 
      className="py-20 bg-gradient-to-br from-gray-light/30 to-violet-pastel/10"
      intensity="strong"
      pattern="scattered"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glassmorphism-enhanced rounded-3xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content Side */}
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
                Des Templates?
              </h2>
              
              <p className="text-gray-dark/80 leading-relaxed">
                Mes templates allient originalité, esthétique et stratégie. Chaque template est conçu pour capter l'attention, mettre en valeur votre contenu et maximiser vos conversions. Passez à la vitesse supérieure avec un site qui attire et transforme vos visiteurs en clients.
              </p>
              
              <div className="pt-4">
                <Button 
                  onClick={() => onPageChange("templates")}
                  size="lg"
                  className="bg-gray-dark hover:bg-gray-dark/90 text-white-pure px-12 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  Voir
                </Button>
              </div>
            </div>

            {/* Image Side - Taille réduite */}
            <div className="relative flex justify-center">
              {/* Template preview image - Taille réduite */}
              <div className="w-80 aspect-[4/5] relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-300 group">
                <img
                  src={templatePreviewImage}
                  alt="Sidebar UI Template Preview"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Overlay subtil au hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-electric/20 to-violet-pastel/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </div>
              
              {/* Floating elements décoratifs */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-blue-electric to-violet-pastel rounded-xl opacity-80 animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-r from-violet-pastel to-blue-gradient-start rounded-full opacity-60 animate-float-delay"></div>
            </div>
          </div>
        </div>
      </div>
    </ModernSphereBackground>
  );
}