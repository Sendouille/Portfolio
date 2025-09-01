import { ExternalLink, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProjectCard, ProjectCardFullWidth } from "./ProjectCard";
import { useState } from "react";
import { portfolioImages } from "./PortfolioImages";
import { ModernSphereBackground } from "./ModernSphereBackground";

interface PortfolioPageProps {
  onPageChange: (page: string) => void;
}

export function PortfolioPage({ onPageChange }: PortfolioPageProps) {
  const projects = [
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
      description: "Site e-commerce complet avec système de panier avancé et expérience utilisateur optimisée.",
      image: portfolioImages.montura,
      tags: ["E-commerce", "Boutique", "Conversion"]
    },
    {
      id: 3,
      title: "Kaon Studio",
      category: "Landing page",
      description: "Landing page créative pour studio de design avec animations fluides et call-to-actions efficaces.",
      image: portfolioImages.kaonStudio,
      tags: ["Landing", "Studio", "Créatif"]
    },
    {
      id: 4,
      title: "Elevate",
      category: "UX UI",
      description: "Application mobile de fitness avec suivi des performances et découverte de lieux d'entraînement.",
      image: portfolioImages.elevate,
      tags: ["Mobile", "Fitness", "Sport"]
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

  const categories = ["Tous", "UX UI", "E-commerce", "Landing page"];
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredProjects = selectedCategory === "Tous" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Header Section */}
      <ModernSphereBackground 
        className="py-16 bg-gradient-to-br from-blue-gradient-start/10 via-violet-pastel/10 to-blue-electric/5"
        intensity="strong"
        pattern="focused"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Button
              variant="ghost"
              onClick={() => onPageChange("home")}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Button>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
              Mon travail
            </h1>
            <p className="text-lg sm:text-xl text-gray-dark/70 max-w-3xl mx-auto">
              Des créations qui allient design UX/UI, e-commerce et développement de sites 
              pour donner vie à des expériences digitales uniques.
            </p>
          </div>
        </div>
      </ModernSphereBackground>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-blue-electric text-white-pure shadow-lg"
                      : "bg-gray-light text-gray-dark hover:bg-gray-light/80 hover:text-blue-electric"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid - Uniform Layout */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                image={project.image}
                onClick={() => {}}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-dark mb-4">
            Prêt à donner vie à votre projet ?
          </h2>
          <p className="text-lg text-gray-dark/70 mb-8">
            Discutons de vos besoins et créons ensemble quelque chose d'exceptionnel
          </p>
          <Button 
            onClick={() => onPageChange("contact")}
            size="lg"
            className="px-8 py-3 rounded-xl bg-blue-electric text-white-pure hover:bg-blue-electric/90"
          >
            Démarrer un projet
          </Button>
        </div>
      </section>
    </div>
  );
}