import { ArrowRight, Palette, ShoppingCart, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { ModernSphereBackground } from "./ModernSphereBackground";
import { SpecialtyCard } from "./SpecialtyCard";
import { ProjectCard } from "./ProjectCard";
import { portfolioImages } from "./PortfolioImages";
import templatePreviewImage from "figma:asset/e48e8c80d2af8b7d56de44455b1beeb4b8d9fd72.png";

// Showcase des améliorations de la page d'accueil
export function HomePageRefreshShowcase() {
  return (
    <div className="space-y-8 bg-white">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-electric to-violet-pastel text-white p-8 rounded-xl">
        <h1 className="text-3xl font-bold mb-4">🎨 Refonte Page d'Accueil</h1>
        <p className="text-lg opacity-90">
          Nouveaux backgrounds avec sphères bleues modernes, taille d'image optimisée et boutons mis à jour
        </p>
      </div>

      {/* Section Template Preview Améliorée */}
      <div className="bg-white p-6 rounded-xl shadow-lg border">
        <h2 className="text-2xl font-semibold text-gray-dark mb-6">📱 Section "Des Templates?" - Améliorée</h2>
        
        {/* Miniature de la nouvelle section */}
        <ModernSphereBackground 
          className="p-8 bg-gradient-to-br from-gray-light/30 to-violet-pastel/10 rounded-xl"
          intensity="medium"
          pattern="scattered"
        >
          <div className="glassmorphism-enhanced rounded-2xl p-6">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              
              {/* Content Side */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
                  Des Templates?
                </h3>
                <p className="text-gray-dark/80 text-sm">
                  Mes templates allient originalité, esthétique et stratégie...
                </p>
                <div className="pt-2">
                  <Button 
                    size="lg"
                    className="bg-gray-dark hover:bg-gray-dark/90 text-white-pure px-12 py-4 text-lg rounded-xl shadow-lg"
                  >
                    Voir
                  </Button>
                </div>
              </div>

              {/* Image Side - Taille réduite */}
              <div className="flex justify-center">
                <div className="w-48 aspect-[4/5] relative overflow-hidden rounded-xl shadow-xl">
                  <img
                    src={templatePreviewImage}
                    alt="Template Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
            </div>
          </div>
        </ModernSphereBackground>

        {/* Changements */}
        <div className="mt-6 bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">✅ Améliorations Templates</h4>
          <ul className="text-sm text-green-700 space-y-1">
            <li>• <strong>Image réduite</strong> - De aspect-[10/14] à w-80 aspect-[4/5]</li>
            <li>• <strong>Bouton agrandi</strong> - Size lg, px-12 py-4, text-lg</li>
            <li>• <strong>Background moderne</strong> - Sphères bleues dynamiques</li>
            <li>• <strong>Centrage image</strong> - Flex justify-center pour alignement</li>
          </ul>
        </div>
      </div>

      {/* Section Sphères Modernes */}
      <div className="bg-white p-6 rounded-xl shadow-lg border">
        <h2 className="text-2xl font-semibold text-gray-dark mb-6">🔵 Sphères Bleues Modernes - 3 Patterns</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pattern Scattered */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-dark text-center">Scattered (Services)</h4>
            <ModernSphereBackground
              className="h-32 bg-white-pure rounded-lg border-2 border-blue-electric/20"
              intensity="light"
              pattern="scattered"
            >
              <div className="h-full flex items-center justify-center">
                <Palette className="w-8 h-8 text-blue-electric" />
              </div>
            </ModernSphereBackground>
            <p className="text-xs text-gray-dark/60 text-center">Sphères dispersées</p>
          </div>

          {/* Pattern Focused */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-dark text-center">Focused (Portfolio)</h4>
            <ModernSphereBackground
              className="h-32 bg-gradient-to-br from-gray-light/50 to-violet-pastel/5 rounded-lg border-2 border-blue-electric/20"
              intensity="medium"
              pattern="focused"
            >
              <div className="h-full flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-blue-electric" />
              </div>
            </ModernSphereBackground>
            <p className="text-xs text-gray-dark/60 text-center">Sphères centralisées</p>
          </div>

          {/* Pattern Gradient */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-dark text-center">Gradient (About)</h4>
            <ModernSphereBackground
              className="h-32 bg-gradient-to-br from-blue-gradient-start/15 to-blue-electric/5 rounded-lg border-2 border-blue-electric/20"
              intensity="medium"
              pattern="gradient"
            >
              <div className="h-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-blue-electric" />
              </div>
            </ModernSphereBackground>
            <p className="text-xs text-gray-dark/60 text-center">Dégradé diagonal</p>
          </div>

        </div>

        {/* Spécifications techniques */}
        <div className="mt-6 bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">⚙️ Spécifications Sphères</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
            <div>
              <strong>Tailles (intensity: medium):</strong>
              <ul className="mt-1 space-y-1 ml-4">
                <li>• Large: 600px</li>
                <li>• Medium: 400px</li>
                <li>• Small: 250px</li>
              </ul>
            </div>
            <div>
              <strong>Couleurs bleues:</strong>
              <ul className="mt-1 space-y-1 ml-4">
                <li>• rgba(30, 86, 255, x) - Bleu électrique</li>
                <li>• rgba(107, 158, 255, x) - Bleu dégradé</li>
                <li>• rgba(163, 185, 255, x) - Bleu clair</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Section Boutons Mis à Jour */}
      <div className="bg-white p-6 rounded-xl shadow-lg border">
        <h2 className="text-2xl font-semibold text-gray-dark mb-6">🔘 Boutons Mis à Jour</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Bouton Template Preview */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-dark">Bouton "Des Templates?"</h4>
            
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Button 
                  size="sm"
                  className="bg-gray-dark hover:bg-gray-dark/90 text-white-pure px-6 py-2 rounded-xl opacity-50"
                >
                  Voir (Avant)
                </Button>
                <span className="text-gray-400">→</span>
                <Button 
                  size="lg"
                  className="bg-gray-dark hover:bg-gray-dark/90 text-white-pure px-12 py-4 text-lg rounded-xl shadow-lg"
                >
                  Voir (Après)
                </Button>
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg text-sm">
              <strong>Changements:</strong>
              <ul className="mt-1 space-y-1 text-gray-600">
                <li>• Size: défaut → lg</li>
                <li>• Padding: px-8 py-3 → px-12 py-4</li>
                <li>• Text: défaut → text-lg</li>
                <li>• Shadow: hover uniquement → permanent</li>
              </ul>
            </div>
          </div>

          {/* Bouton Portfolio */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-dark">Bouton "Voir tous mes projets"</h4>
            
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-2 border-blue-electric text-blue-electric px-6 py-2 rounded-xl opacity-50"
                >
                  Avant (Outline)
                </Button>
                <span className="text-gray-400">→</span>
                <Button
                  size="lg"
                  className="bg-blue-electric hover:bg-blue-electric/90 text-white-pure px-8 py-3 rounded-xl shadow-lg"
                >
                  Après (Filled)
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg text-sm">
              <strong>Changements:</strong>
              <ul className="mt-1 space-y-1 text-gray-600">
                <li>• Style: variant="outline" → fond bleu</li>
                <li>• Couleur: texte bleu → texte blanc</li>
                <li>• Effet: hover bg → shadow + scale</li>
                <li>• Consistance: Aligné avec brand</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Section Application Uniformisée */}
      <div className="bg-white p-6 rounded-xl shadow-lg border">
        <h2 className="text-2xl font-semibold text-gray-dark mb-6">🎯 Sections Uniformisées</h2>
        
        <div className="space-y-6">
          
          {/* Liste des sections */}
          <div className="grid md:grid-cols-2 gap-6">
            
            <div className="space-y-3">
              <h4 className="font-medium text-gray-dark">✅ Sections Mises à Jour</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-electric rounded-full"></div>
                  <span><strong>Services</strong> - ModernSphereBackground scattered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-electric rounded-full"></div>
                  <span><strong>Templates</strong> - ModernSphereBackground scattered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-electric rounded-full"></div>
                  <span><strong>Portfolio</strong> - focused pattern + bouton bleu</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-electric rounded-full"></div>
                  <span><strong>About Me</strong> - gradient pattern</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-dark">🎨 Hero Maintenu</h4>
              <div className="bg-yellow-50 p-3 rounded-lg text-sm">
                <p className="text-yellow-800">
                  <strong>SphericalBackground conservé</strong> pour le hero avec la grande sphère bleue animée. 
                  Seules les autres sections utilisent ModernSphereBackground pour l'uniformité.
                </p>
              </div>
            </div>

          </div>

          {/* Avantages */}
          <div className="bg-gradient-to-r from-blue-electric/10 to-violet-pastel/10 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-dark mb-2">🌟 Avantages de l'Uniformisation</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <strong className="text-blue-electric">Cohérence Visuelle</strong>
                <p className="text-gray-600 mt-1">Pattern uniforme avec variations subtiles</p>
              </div>
              <div>
                <strong className="text-violet-pastel">Performance</strong>
                <p className="text-gray-600 mt-1">Composant réutilisable, moins de CSS custom</p>
              </div>
              <div>
                <strong className="text-blue-gradient-start">Design Moderne</strong>
                <p className="text-gray-600 mt-1">Sphères plus grandes et plus bleues</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Récapitulatif Final */}
      <div className="bg-gradient-to-br from-gray-dark to-blue-electric text-white p-8 rounded-xl">
        <h2 className="text-2xl font-bold mb-4">📋 Récapitulatif Complet</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          
          <div>
            <h4 className="font-semibold mb-3 text-blue-gradient-end">🔧 Modifications Techniques</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>• <strong>ModernSphereBackground.tsx</strong> - Nouveau composant</li>
              <li>• <strong>TemplatePreview.tsx</strong> - Image réduite + bouton agrandi</li>
              <li>• <strong>HomePage.tsx</strong> - 4 sections uniformisées</li>
              <li>• <strong>Bouton portfolio</strong> - Style outline → filled</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-violet-pastel">🎨 Améliorations Design</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>• <strong>Sphères plus grandes</strong> - 600px vs 500px</li>
              <li>• <strong>Plus bleus</strong> - rgba(30, 86, 255) dominant</li>
              <li>• <strong>3 patterns</strong> - scattered, focused, gradient</li>
              <li>• <strong>Cohérence parfaite</strong> - Design système unifié</li>
            </ul>
          </div>

        </div>

        <div className="mt-6 bg-white/10 p-4 rounded-lg">
          <p className="text-center font-medium">
            🎯 <strong>Objectif atteint:</strong> Page d'accueil moderne, cohérente et optimisée 
            avec des sphères bleues dynamiques et des interactions améliorées
          </p>
        </div>
      </div>

    </div>
  );
}

export default HomePageRefreshShowcase;