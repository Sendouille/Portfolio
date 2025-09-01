import { ProjectCard, ProjectCardFullWidth } from "./ProjectCard";
import { TemplateCard, TemplateCardFeatured } from "./TemplateCard";
import { TemplatePreview } from "./TemplatePreview";
import { portfolioImages } from "./PortfolioImages";
import { templateData } from "./TemplateImages";

// Showcase des nouveaux layouts de cartes
export function CardLayoutShowcase() {
  return (
    <div className="space-y-12 p-8 bg-gray-light/30">
      
      {/* Titre principal */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
          Nouveau Layout des Cartes
        </h2>
        <p className="text-lg text-gray-dark/70 max-w-2xl mx-auto">
          Design épuré sans fond gris, images pleine largeur et textes repositionnés en dessous
        </p>
      </div>

      {/* Section Portfolio Cards */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">📁 Cartes Portfolio</h3>
        
        {/* Grille des projets */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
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
        <div className="mb-6">
          <ProjectCardFullWidth
            title="Memoir"
            category="UX UI"
            image={portfolioImages.memoir}
          />
        </div>

        {/* Changements */}
        <div className="bg-blue-electric/10 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-dark mb-2">✅ Améliorations Portfolio</h4>
          <ul className="text-sm text-gray-dark/80 space-y-1">
            <li>• Suppression du background gris (bg-gray-light)</li>
            <li>• Images avec coins arrondis et ombres directes</li>
            <li>• Titre et catégorie repositionnés sous l'image</li>
            <li>• Espacement optimisé avec padding-top</li>
            <li>• Effets hover maintenus sur l'image uniquement</li>
          </ul>
        </div>
      </div>

      {/* Section Template Cards */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">🎨 Cartes Templates</h3>
        
        {/* Template featured */}
        <div className="mb-8 flex justify-center">
          <TemplateCardFeatured template={templateData[0]} />
        </div>

        {/* Grille des templates */}
        <div className="grid md:grid-cols-2 gap-8 mb-6">
          {templateData.map((template) => (
            <div key={template.id}>
              <TemplateCard template={template} />
            </div>
          ))}
        </div>

        {/* Changements */}
        <div className="bg-violet-pastel/10 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-dark mb-2">✅ Améliorations Templates</h4>
          <ul className="text-sm text-gray-dark/80 space-y-1">
            <li>• Suppression des composants Card (bg-white)</li>
            <li>• Nouveau composant TemplateCard dédié</li>
            <li>• Badge prix maintenu en overlay sur l'image</li>
            <li>• Informations détaillées sous l'image</li>
            <li>• Version TemplateCardFeatured pour la vedette</li>
          </ul>
        </div>
      </div>

      {/* Section Template Preview */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">🖼️ Aperçu Template (Section "Des Templates?")</h3>
        
        {/* Miniature du template preview */}
        <div className="relative max-w-md mx-auto mb-6">
          <div className="aspect-video relative overflow-hidden rounded-xl shadow-lg">
            <img 
              src="figma:asset/e48e8c80d2af8b7d56de44455b1beeb4b8d9fd72.png"
              alt="Template Preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Changements */}
        <div className="bg-gray-light p-4 rounded-lg">
          <h4 className="font-semibold text-gray-dark mb-2">✅ Améliorations Template Preview</h4>
          <ul className="text-sm text-gray-dark/80 space-y-1">
            <li>• Image fournie intégrée directement</li>
            <li>• Suppression du container avec background dégradé</li>
            <li>• Ratio aspect-video plus adapté</li>
            <li>• Effet hover avec overlay coloré</li>
            <li>• Import direct de l'image (figma:asset)</li>
          </ul>
        </div>
      </div>

      {/* Comparatif Avant/Après */}
      <div className="bg-gradient-to-br from-blue-electric/10 to-violet-pastel/10 p-8 rounded-xl">
        <h3 className="text-xl font-semibold text-gray-dark mb-6">📊 Comparatif Avant/Après</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="space-y-4">
            <h4 className="font-medium text-red-600">❌ Avant</h4>
            <div className="bg-white p-4 rounded-lg space-y-2 text-sm">
              <p>• Containers avec background gris/blanc</p>
              <p>• Textes dans le container sous l'image</p>
              <p>• Séparation visuelle forte image/texte</p>
              <p>• Effet de "boîte" trop prononcé</p>
              <p>• Utilisation de composants Card par défaut</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-green-600">✅ Après</h4>
            <div className="bg-white p-4 rounded-lg space-y-2 text-sm">
              <p>• Images directement avec ombres</p>
              <p>• Textes espacés sous l'image (pt-4)</p>
              <p>• Continuité visuelle fluide</p>
              <p>• Focus sur le contenu visuel</p>
              <p>• Composants dédiés et optimisés</p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Récapitulatif technique */}
      <div className="bg-gray-dark text-white p-8 rounded-xl">
        <h3 className="text-xl font-semibold mb-6">⚙️ Récapitulatif Technique</h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-blue-electric mb-2">Fichiers modifiés :</h4>
            <ul className="text-sm space-y-1 text-gray-light">
              <li>• <code>ProjectCard.tsx</code> - Layout des cartes portfolio</li>
              <li>• <code>TemplateCard.tsx</code> - Nouveau composant pour templates</li>
              <li>• <code>TemplatesPage.tsx</code> - Utilisation des nouveaux composants</li>
              <li>• <code>TemplatePreview.tsx</code> - Image fournie intégrée</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-violet-pastel mb-2">Classes CSS principales :</h4>
            <ul className="text-sm space-y-1 text-gray-light">
              <li>• <code>aspect-video</code> - Ratio d'image cohérent</li>
              <li>• <code>rounded-2xl shadow-lg</code> - Images avec style direct</li>
              <li>• <code>pt-4</code> - Espacement entre image et texte</li>
              <li>• <code>group-hover:scale-110</code> - Effet zoom sur image</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}

export default CardLayoutShowcase;