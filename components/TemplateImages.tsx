// Centralisation des images de templates
import sidebarTemplateImage from "figma:asset/e48e8c80d2af8b7d56de44455b1beeb4b8d9fd72.png";
import sportMobileAppImage from "figma:asset/d8dde89b3bf374b4c76aea034210abd9253ad5e8.png";

// Export des images pour utilisation dans les composants
export const templateImages = {
  sidebarUI: sidebarTemplateImage,
  sportMobileApp: sportMobileAppImage,
};

// Configuration des templates avec leurs vraies images
export const templateData = [
  {
    id: 1,
    title: "Sidebar UI Template",
    category: "Interface",
    description: "Interface sidebar élégante avec navigation collapsible, profil utilisateur et sections organisées.",
    image: templateImages.sidebarUI,
    tags: ["Interface", "Navigation", "Sidebar"],
    price: "Gratuit",
    featured: true,
    specs: {
      screens: "2 vues",
      components: "Navigation, Profil, Menu",
      style: "Dark theme moderne"
    }
  },
  {
    id: 2,
    title: "Sport Mobile App",
    category: "Mobile",
    description: "Kit UI complet de 12 écrans pour application sport avec design system cohérent et moderne.",
    image: templateImages.sportMobileApp,
    tags: ["Mobile", "Sport", "UI Kit"],
    price: "Gratuit",
    featured: true,
    specs: {
      screens: "12 écrans",
      components: "Dashboard, Profil, Stats",
      style: "Design system vert moderne"
    }
  }
];

// Fonction helper pour obtenir l'image d'un template
export function getTemplateImage(templateName: string) {
  switch (templateName.toLowerCase()) {
    case 'sidebar ui template':
    case 'sidebar':
    case 'sidebarui':
      return templateImages.sidebarUI;
    case 'sport mobile app':
    case 'sport':
    case 'mobile app':
      return templateImages.sportMobileApp;
    default:
      return templateImages.sidebarUI; // Fallback
  }
}

// Types TypeScript pour les templates
export interface Template {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  price: string;
  featured: boolean;
  specs?: {
    screens: string;
    components: string;
    style: string;
  };
}

// Export par défaut pour faciliter l'import
export default templateImages;