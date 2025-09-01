import { portfolioImages, portfolioProjects } from "./PortfolioImages";

// Guide pour la gestion des images de portfolio
export function PortfolioImageGuide() {
  return (
    <div className="p-8 space-y-8 bg-gray-light">
      <h2 className="text-2xl font-bold text-gray-dark">Guide des images de portfolio</h2>
      
      <div className="bg-white-pure p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">Images disponibles</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Netflix */}
          <div className="space-y-3">
            <div className="aspect-video bg-gray-light rounded-lg overflow-hidden">
              <img 
                src={portfolioImages.netflix} 
                alt="Interface Netflix"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold">Interface Netflix</h4>
              <p className="text-sm text-gray-dark/70">Design d'interface navigation</p>
              <code className="text-xs bg-gray-light px-2 py-1 rounded">portfolioImages.netflix</code>
            </div>
          </div>

          {/* Montura */}
          <div className="space-y-3">
            <div className="aspect-video bg-gray-light rounded-lg overflow-hidden">
              <img 
                src={portfolioImages.montura} 
                alt="Site Montura"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold">Montura E-commerce</h4>
              <p className="text-sm text-gray-dark/70">Site de vente équipement outdoor</p>
              <code className="text-xs bg-gray-light px-2 py-1 rounded">portfolioImages.montura</code>
            </div>
          </div>

          {/* Kaon Studio */}
          <div className="space-y-3">
            <div className="aspect-video bg-gray-light rounded-lg overflow-hidden">
              <img 
                src={portfolioImages.kaonStudio} 
                alt="Kaon Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold">Kaon Studio</h4>
              <p className="text-sm text-gray-dark/70">Landing page agence créative</p>
              <code className="text-xs bg-gray-light px-2 py-1 rounded">portfolioImages.kaonStudio</code>
            </div>
          </div>

          {/* Elevate */}
          <div className="space-y-3">
            <div className="aspect-video bg-gray-light rounded-lg overflow-hidden">
              <img 
                src={portfolioImages.elevate} 
                alt="App Elevate"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold">Elevate Fitness</h4>
              <p className="text-sm text-gray-dark/70">Application mobile de fitness</p>
              <code className="text-xs bg-gray-light px-2 py-1 rounded">portfolioImages.elevate</code>
            </div>
          </div>

          {/* Memoir */}
          <div className="space-y-3">
            <div className="aspect-video bg-gray-light rounded-lg overflow-hidden">
              <img 
                src={portfolioImages.memoir} 
                alt="App Memoir"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold">Memoir Productivity</h4>
              <p className="text-sm text-gray-dark/70">Application de productivité</p>
              <code className="text-xs bg-gray-light px-2 py-1 rounded">portfolioImages.memoir</code>
            </div>
          </div>
          
        </div>
      </div>

      <div className="bg-blue-electric/10 p-6 rounded-xl">
        <h4 className="font-semibold text-gray-dark mb-4">📋 Comment utiliser</h4>
        
        <div className="space-y-4">
          
          <div>
            <h5 className="font-medium text-gray-dark">1. Import des images</h5>
            <code className="block text-sm bg-white p-2 rounded mt-1">
              {`import { portfolioImages } from "./PortfolioImages";`}
            </code>
          </div>

          <div>
            <h5 className="font-medium text-gray-dark">2. Utilisation dans un composant</h5>
            <code className="block text-sm bg-white p-2 rounded mt-1">
              {`<ProjectCard 
  title="Interface Netflix"
  image={portfolioImages.netflix}
  category="UX UI"
/>`}
            </code>
          </div>

          <div>
            <h5 className="font-medium text-gray-dark">3. Utilisation des projets pré-configurés</h5>
            <code className="block text-sm bg-white p-2 rounded mt-1">
              {`import { portfolioProjects } from "./PortfolioImages";

// Dans votre composant
{portfolioProjects.map(project => (
  <ProjectCard key={project.id} {...project} />
))}`}
            </code>
          </div>
          
        </div>
      </div>

      <div className="bg-violet-pastel/10 p-6 rounded-xl">
        <h4 className="font-semibold text-gray-dark mb-2">✨ Avantages</h4>
        <ul className="space-y-1 text-sm text-gray-dark/80">
          <li>• Images centralisées dans un seul fichier</li>
          <li>• Changement facile pour tous les composants</li>
          <li>• Évite la duplication des imports</li>
          <li>• Configuration des projets réutilisable</li>
          <li>• TypeScript-friendly avec auto-complétion</li>
        </ul>
      </div>
      
    </div>
  );
}

// Exemples d'utilisation dans différents contextes
export const PORTFOLIO_IMAGE_EXAMPLES = {
  projectCard: `
  import { portfolioImages } from "./PortfolioImages";
  
  <ProjectCard 
    title="Interface Netflix" 
    image={portfolioImages.netflix}
    category="UX UI"
  />
  `,
  
  galleryGrid: `
  import { portfolioProjects } from "./PortfolioImages";
  
  <div className="grid md:grid-cols-2 gap-6">
    {portfolioProjects.map(project => (
      <ProjectCard key={project.id} {...project} />
    ))}
  </div>
  `,
  
  heroShowcase: `
  import { portfolioImages } from "./PortfolioImages";
  
  <div className="hero-image">
    <img src={portfolioImages.netflix} alt="Featured Work" />
  </div>
  `
};