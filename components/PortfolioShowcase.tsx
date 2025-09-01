import { portfolioImages } from "./PortfolioImages";
import { ProjectCard } from "./ProjectCard";

// Showcase des vrais projets portfolio
export function PortfolioShowcase() {
  const allProjects = [
    {
      id: 1,
      title: "Interface Netflix",
      category: "UX UI",
      description: "Design d'interface de navigation Netflix moderne et intuitive",
      image: portfolioImages.netflix,
      status: "✅ Mis à jour"
    },
    {
      id: 2,
      title: "Montura E-commerce",
      category: "E-commerce",
      description: "Site e-commerce d'équipement outdoor avec UX optimisée",
      image: portfolioImages.montura,
      status: "✅ Mis à jour"
    },
    {
      id: 3,
      title: "Kaon Studio",
      category: "Landing page",
      description: "Landing page créative pour agence digitale",
      image: portfolioImages.kaonStudio,
      status: "✅ Mis à jour"
    },
    {
      id: 4,
      title: "Elevate Fitness",
      category: "UX UI",
      description: "Application mobile de fitness et découverte de parcs sportifs",
      image: portfolioImages.elevate,
      status: "🆕 Nouveau"
    },
    {
      id: 5,
      title: "Memoir Productivity",
      category: "UX UI", 
      description: "Application mobile de productivité et gestion de projets",
      image: portfolioImages.memoir,
      status: "🆕 Nouveau"
    }
  ];

  return (
    <div className="p-8 space-y-8 bg-gradient-to-br from-gray-light/50 to-violet-pastel/10">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
          Portfolio Complet
        </h2>
        <p className="text-lg text-gray-dark/70 max-w-2xl mx-auto">
          Showcase de tous vos projets avec leurs vraies captures d'écran
        </p>
      </div>

      {/* Grille des projets */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allProjects.map((project) => (
          <div key={project.id} className="space-y-4">
            <div className="relative">
              <ProjectCard
                title={project.title}
                category={project.category}
                image={project.image}
                onClick={() => {}}
              />
              <div className="absolute top-4 right-4 bg-white-pure/90 backdrop-filter backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-sm font-medium">{project.status}</span>
              </div>
            </div>
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-dark/80">{project.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Récapitulatif des changements */}
      <div className="bg-white-pure p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-dark mb-4">📋 Récapitulatif des mises à jour</h3>
        <div className="grid md:grid-cols-2 gap-6">
          
          <div className="space-y-3">
            <h4 className="font-medium text-blue-electric">Images mises à jour</h4>
            <ul className="space-y-2 text-sm text-gray-dark/80">
              <li>✅ Interface Netflix → Design navigation moderne</li>
              <li>✅ Montura → Site e-commerce outdoor</li>
              <li>✅ Kaon Studio → Landing page agence</li>
              <li>🆕 Elevate → Application fitness mobile</li>
              <li>🆕 Memoir → Application productivité</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-violet-pastel">Fichiers mis à jour</h4>
            <ul className="space-y-2 text-sm text-gray-dark/80">
              <li>• PortfolioImages.tsx - Centralisé</li>
              <li>• HomePage.tsx - Section portfolio</li>
              <li>• PortfolioPage.tsx - Grille projets</li>
              <li>• Descriptions mises à jour</li>
              <li>• Tags et catégories ajustés</li>
            </ul>
          </div>
          
        </div>
      </div>

      {/* Stats du portfolio */}
      <div className="grid grid-cols-3 gap-6">
        <div className="text-center bg-blue-electric/10 p-4 rounded-xl">
          <div className="text-2xl font-bold text-blue-electric">{allProjects.length}</div>
          <div className="text-sm text-gray-dark/70">Projets total</div>
        </div>
        <div className="text-center bg-violet-pastel/10 p-4 rounded-xl">
          <div className="text-2xl font-bold text-violet-pastel">3</div>
          <div className="text-sm text-gray-dark/70">Catégories</div>
        </div>
        <div className="text-center bg-gray-light p-4 rounded-xl">
          <div className="text-2xl font-bold text-gray-dark">100%</div>
          <div className="text-sm text-gray-dark/70">Images réelles</div>
        </div>
      </div>
    </div>
  );
}

// Export par défaut
export default PortfolioShowcase;