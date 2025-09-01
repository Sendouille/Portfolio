import { SphericalBackground } from "./SphericalBackground";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

// Showcase du nouveau background sphérique du hero
export function HeroBackgroundShowcase() {
  return (
    <div className="space-y-8">
      
      {/* Démonstration du nouveau hero */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-dark mb-6">Nouveau Hero avec Background Sphérique</h2>
        
        {/* Aperçu miniature du hero */}
        <div className="relative h-96 rounded-xl overflow-hidden border-2 border-gray-light">
          <SphericalBackground className="h-full flex items-center bg-white-pure">
            <div className="w-full px-8">
              <div className="max-w-lg">
                <div className="glassmorphism-static rounded-xl p-6 space-y-4">
                  <h1 className="text-2xl font-bold text-gray-dark">
                    Design UI/UX qui{" "}
                    <span className="relative">
                      convertit
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-electric to-violet-pastel rounded-full"></div>
                    </span>
                  </h1>
                  <p className="text-sm text-gray-dark/80">
                    Freelance spécialisé en création d'expériences digitales...
                  </p>
                  <div className="flex gap-3">
                    <Button size="sm" className="text-xs px-4">
                      Voir mon travail
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-xs text-blue-electric">
                      Me contacter
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SphericalBackground>
        </div>
      </div>

      {/* Récapitulatif des changements */}
      <div className="bg-gradient-to-br from-blue-electric/10 to-violet-pastel/10 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-gray-dark mb-4">📋 Changements apportés au Hero</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          
          <div className="space-y-3">
            <h4 className="font-medium text-blue-electric">✅ Supprimé</h4>
            <ul className="space-y-2 text-sm text-gray-dark/80">
              <li>• Background vidéo Vimeo</li>
              <li>• Image de fallback</li>
              <li>• Formes organiques multiples</li>
              <li>• Éléments géométriques dispersés</li>
              <li>• Animations complexes en arrière-plan</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-violet-pastel">🆕 Ajouté</h4>
            <ul className="space-y-2 text-sm text-gray-dark/80">
              <li>• Grande sphère bleue animée (1200x1200px)</li>
              <li>• Sphères secondaires pour la profondeur</li>
              <li>• Particules flottantes minimalistes</li>
              <li>• Glassmorphism statique sans animation</li>
              <li>• Background blanc pur pour contraste</li>
            </ul>
          </div>
          
        </div>
      </div>

      {/* Détails techniques */}
      <div className="bg-gray-light p-6 rounded-xl">
        <h4 className="font-semibold text-gray-dark mb-4">⚙️ Détails techniques</h4>
        
        <div className="grid md:grid-cols-3 gap-4">
          
          <div className="bg-white p-4 rounded-lg">
            <h5 className="font-medium text-blue-electric mb-2">Sphère principale</h5>
            <ul className="text-sm text-gray-dark/80 space-y-1">
              <li>• Taille: 1200x1200px</li>
              <li>• Gradient radial bleu</li>
              <li>• Animation float + pulse</li>
              <li>• Blur de 3px</li>
              <li>• Box-shadow lumineuse</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h5 className="font-medium text-violet-pastel mb-2">Sphères secondaires</h5>
            <ul className="text-sm text-gray-dark/80 space-y-1">
              <li>• Tailles: 384px et 256px</li>
              <li>• Gradients dégradés</li>
              <li>• Animations inversées</li>
              <li>• Blur plus léger</li>
              <li>• Positionnement stratégique</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h5 className="font-medium text-gray-dark mb-2">Glassmorphism</h5>
            <ul className="text-sm text-gray-dark/80 space-y-1">
              <li>• Classe glassmorphism-static</li>
              <li>• Background rgba(255,255,255,0.3)</li>
              <li>• Backdrop-blur: 25px</li>
              <li>• Border blanc translucide</li>
              <li>• Ombres douces</li>
            </ul>
          </div>
          
        </div>
      </div>

      {/* Avantages du nouveau design */}
      <div className="bg-white p-6 rounded-xl border-l-4 border-blue-electric">
        <h4 className="font-semibold text-gray-dark mb-3">💡 Avantages du design sphérique</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-sm text-gray-dark/80">
            <li>✅ Performance améliorée (pas de vidéo)</li>
            <li>✅ Chargement instantané</li>
            <li>✅ Design plus épuré et moderne</li>
            <li>✅ Focus sur le contenu</li>
          </ul>
          <ul className="space-y-2 text-sm text-gray-dark/80">
            <li>✅ Animation fluide et légère</li>
            <li>✅ Compatibilité mobile optimale</li>
            <li>✅ Maintenance simplifiée</li>
            <li>✅ Identité visuelle renforcée</li>
          </ul>
        </div>
      </div>

    </div>
  );
}

export default HeroBackgroundShowcase;