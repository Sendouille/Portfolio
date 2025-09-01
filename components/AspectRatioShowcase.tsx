import { TemplatePreview } from "./TemplatePreview";
import { ProjectCard, ProjectCardFullWidth } from "./ProjectCard";
import { TemplateCard, TemplateCardFeatured } from "./TemplateCard";
import { portfolioImages } from "./PortfolioImages";
import { templateData } from "./TemplateImages";

// Showcase des nouveaux ratios d'aspect
export function AspectRatioShowcase() {
  return (
    <div className="space-y-12 p-8 bg-gray-light/20">
      
      {/* Titre principal */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
          Nouveaux Ratios d'Images
        </h2>
        <p className="text-lg text-gray-dark/70 max-w-2xl mx-auto">
          Hauteurs ajustées pour un meilleur affichage des images
        </p>
      </div>

      {/* Section Template Preview */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">🎨 Section "Des Templates?" - Ratio 10:14 (1.4x plus haut)</h3>
        
        {/* Miniature du nouveau ratio */}
        <div className="max-w-md mx-auto mb-6">
          <div className="bg-gradient-to-br from-blue-electric/10 to-violet-pastel/10 p-4 rounded-xl">
            <div className="aspect-[10/14] relative overflow-hidden rounded-xl shadow-lg bg-gray-light">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 bg-blue-electric/20 rounded-lg mx-auto"></div>
                  <p className="text-sm text-gray-dark/60">Image Template</p>
                  <p className="text-xs text-gray-dark/40">10:14 ratio</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparatif ratios */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          
          <div className="text-center space-y-2">
            <div className="aspect-video bg-red-100 rounded-lg border-2 border-red-300 flex items-center justify-center">
              <span className="text-xs text-red-600">16:9</span>
            </div>
            <p className="text-xs text-gray-dark/60">Avant (Video)</p>
          </div>

          <div className="text-center space-y-2">
            <div className="aspect-[10/14] bg-green-100 rounded-lg border-2 border-green-300 flex items-center justify-center">
              <span className="text-xs text-green-600">10:14</span>
            </div>
            <p className="text-xs text-gray-dark/60">Après (+1.4x)</p>
          </div>

          <div className="text-center space-y-2">
            <div className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-300 flex items-center justify-center">
              <span className="text-xs text-gray-600">1:1</span>
            </div>
            <p className="text-xs text-gray-dark/60">Référence</p>
          </div>
          
        </div>

        {/* Détails */}
        <div className="bg-blue-electric/10 p-4 rounded-lg mt-6">
          <h4 className="font-semibold text-gray-dark mb-2">📐 Ratio "Des Templates?"</h4>
          <ul className="text-sm text-gray-dark/80 space-y-1">
            <li>• <strong>Avant</strong> : aspect-video (16:9) - Largeur standard</li>
            <li>• <strong>Après</strong> : aspect-[10/14] - Hauteur augmentée de 1.4x</li>
            <li>• <strong>Avantage</strong> : Meilleur affichage des détails de l'image template</li>
            <li>• <strong>Visual</strong> : Plus de verticalité, format plus proche du portrait</li>
          </ul>
        </div>
      </div>

      {/* Section Portfolio Cards */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">📁 Cartes Portfolio - Ratio 4:3 (Légèrement plus haut)</h3>
        
        {/* Exemple des nouvelles cartes */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <ProjectCard
            title="Interface - Netflix NavBar"
            category="UX UI"
            image={portfolioImages.netflix}
          />
          <ProjectCard
            title="Kaon Studio"
            category="Landing page"
            image={portfolioImages.kaonStudio}
          />
        </div>

        {/* Carte pleine largeur */}
        <div className="max-w-md mx-auto mb-6">
          <ProjectCardFullWidth
            title="Memoir"
            category="UX UI"
            image={portfolioImages.memoir}
          />
        </div>

        {/* Comparatif ratios portfolio */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-6">
          
          <div className="text-center space-y-2">
            <div className="aspect-video bg-red-100 rounded-lg border-2 border-red-300 flex items-center justify-center">
              <span className="text-xs text-red-600">16:9</span>
            </div>
            <p className="text-xs text-gray-dark/60">Avant (Video)</p>
          </div>

          <div className="text-center space-y-2">
            <div className="aspect-[4/3] bg-green-100 rounded-lg border-2 border-green-300 flex items-center justify-center">
              <span className="text-xs text-green-600">4:3</span>
            </div>
            <p className="text-xs text-gray-dark/60">Après (Standard)</p>
          </div>

          <div className="text-center space-y-2">
            <div className="aspect-[5/4] bg-blue-100 rounded-lg border-2 border-blue-300 flex items-center justify-center">
              <span className="text-xs text-blue-600">5:4</span>
            </div>
            <p className="text-xs text-gray-dark/60">Full Width</p>
          </div>
          
        </div>

        {/* Détails */}
        <div className="bg-violet-pastel/10 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-dark mb-2">📐 Ratios Portfolio</h4>
          <ul className="text-sm text-gray-dark/80 space-y-1">
            <li>• <strong>ProjectCard</strong> : aspect-[4/3] - Plus de hauteur pour les détails</li>
            <li>• <strong>ProjectCardFullWidth</strong> : aspect-[5/4] - Proportion équilibrée</li>
            <li>• <strong>Avantage</strong> : Meilleure visibilité des interfaces et designs</li>
            <li>• <strong>Cohérence</strong> : Uniformité avec les templates</li>
          </ul>
        </div>
      </div>

      {/* Section Template Cards */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">🎨 Cartes Templates - Ratio 4:3 (Cohérence)</h3>
        
        {/* Template featured */}
        <div className="mb-8 flex justify-center">
          <div className="max-w-md">
            <TemplateCardFeatured template={templateData[0]} />
          </div>
        </div>

        {/* Grille des templates */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {templateData.slice(0, 2).map((template) => (
            <div key={template.id}>
              <TemplateCard template={template} />
            </div>
          ))}
        </div>

        {/* Détails */}
        <div className="bg-gray-light p-4 rounded-lg">
          <h4 className="font-semibold text-gray-dark mb-2">📐 Ratios Templates</h4>
          <ul className="text-sm text-gray-dark/80 space-y-1">
            <li>• <strong>TemplateCard</strong> : aspect-[4/3] - Aligné avec portfolio</li>
            <li>• <strong>TemplateCardFeatured</strong> : aspect-[4/3] - Cohérence visuelle</li>
            <li>• <strong>Badge prix</strong> : Maintenu en overlay sur l'image</li>
            <li>• <strong>Uniformité</strong> : Même ratio que les projets portfolio</li>
          </ul>
        </div>
      </div>

      {/* Récapitulatif des changements */}
      <div className="bg-gradient-to-br from-blue-gradient-start/10 to-violet-pastel/10 p-8 rounded-xl">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">📊 Récapitulatif des Ajustements</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="space-y-4">
            <h4 className="font-medium text-blue-electric">🔄 Changements Effectués</h4>
            <div className="bg-white p-4 rounded-lg space-y-2 text-sm">
              <p><strong>TemplatePreview :</strong> aspect-video → aspect-[10/14]</p>
              <p><strong>ProjectCard :</strong> aspect-video → aspect-[4/3]</p>
              <p><strong>ProjectCardFullWidth :</strong> aspect-[4/3] → aspect-[5/4]</p>
              <p><strong>TemplateCard :</strong> aspect-video → aspect-[4/3]</p>
              <p><strong>TemplateCardFeatured :</strong> aspect-video → aspect-[4/3]</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-violet-pastel">✨ Avantages</h4>
            <div className="bg-white p-4 rounded-lg space-y-2 text-sm">
              <p>✅ Meilleur affichage des détails d'images</p>
              <p>✅ Plus d'espace vertical pour les interfaces</p>
              <p>✅ Cohérence visuelle entre sections</p>
              <p>✅ Format plus adapté aux designs UI/UX</p>
              <p>✅ Proportions équilibrées et harmonieuses</p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Note technique */}
      <div className="bg-gray-dark text-white p-6 rounded-xl">
        <h4 className="font-semibold mb-3">⚙️ Notes Techniques</h4>
        <div className="text-sm space-y-2">
          <p><code>aspect-[10/14]</code> = Ratio personnalisé pour augmentation de 1.4x en hauteur</p>
          <p><code>aspect-[4/3]</code> = Ratio standard légèrement plus haut que 16:9</p>
          <p><code>aspect-[5/4]</code> = Ratio encore plus carré pour les cartes pleine largeur</p>
          <p className="text-blue-electric">Les images s'adaptent automatiquement avec <code>object-cover</code></p>
        </div>
      </div>

    </div>
  );
}

export default AspectRatioShowcase;