// Centralization des images de portfolio
import netflixImage from "figma:asset/6b695e684c1c4a45fe4105b811f32387e6b6844d.png";
import monturaImage from "figma:asset/bdc32b8ec891c3d9231f190348f55d72c44d8c91.png";
import kaonStudioImage from "figma:asset/b870c8b2529f4500d701d597554262fc08dc7eab.png";
import elevateImage from "figma:asset/9d869d214c01a45c9ad2805ae1b537b3c28d4ade.png";
import memoirImage from "figma:asset/3b7ea54b2562bf20372d219e9f64292419734513.png";

// Export des images pour utilisation dans les composants
export const portfolioImages = {
  netflix: netflixImage,
  montura: monturaImage,
  kaonStudio: kaonStudioImage,
  elevate: elevateImage,
  memoir: memoirImage,
};

// Configuration des projets avec leurs vraies images
export const portfolioProjects = [
  {
    id: 1,
    title: "Interface Netflix - Sidebar",
    category: "UX UI",
    description: "Refonte moderne de la barre latérale Netflix avec navigation intuitive et effets de transparence.",
    image: portfolioImages.netflix,
    tags: ["UI/UX", "Interface", "Streaming"],
    featured: true
  },
  {
    id: 2,
    title: "Montura",
    category: "E-commerce",
    description: "Site e-commerce d'équipement outdoor avec expérience utilisateur optimisée pour les conversions.",
    image: portfolioImages.montura,
    tags: ["E-commerce", "Outdoor", "Conversion"],
    featured: false
  },
  {
    id: 3,
    title: "Kaon Studio",
    category: "Landing page",
    description: "Landing page créative pour agence digitale avec formes 3D organiques et animations fluides.",
    image: portfolioImages.kaonStudio,
    tags: ["Landing", "Studio", "Créatif"],
    featured: false
  },
  {
    id: 4,
    title: "Elevate",
    category: "UX UI",
    description: "Application mobile de fitness avec suivi des performances et découverte de lieux d'entraînement.",
    image: portfolioImages.elevate,
    tags: ["Mobile", "Fitness", "Sport"],
    featured: false
  },
  {
    id: 5,
    title: "Memoir",
    category: "UX UI",
    description: "Application mobile de productivité avec gestion de projets et planification intelligente.",
    image: portfolioImages.memoir,
    tags: ["Mobile", "Productivité", "Planning"],
    featured: true
  }
];

// Fonction helper pour obtenir l'image d'un projet
export function getProjectImage(projectName: string) {
  switch (projectName.toLowerCase()) {
    case 'netflix':
    case 'interface netflix':
    case 'interface - netflix navbar':
      return portfolioImages.netflix;
    case 'montura':
      return portfolioImages.montura;
    case 'kaon studio':
      return portfolioImages.kaonStudio;
    case 'elevate':
      return portfolioImages.elevate;
    case 'memoir':
      return portfolioImages.memoir;
    default:
      return portfolioImages.netflix; // Fallback
  }
}

// Export par défaut pour faciliter l'import
export default portfolioImages;