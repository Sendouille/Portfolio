import {
  ArrowRight,
  Sparkles,
  Palette,
  ShoppingCart,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProfileImageHome } from "./ProfileImage";
import { portfolioImages } from "./PortfolioImages";
import { SpecialtyCard } from "./SpecialtyCard";
import { TemplatePreview } from "./TemplatePreview";
import {
  ProjectCard,
  ProjectCardFullWidth,
} from "./ProjectCard";
import { SphericalBackground } from "./SphericalBackground";
import { ModernSphereBackground } from "./ModernSphereBackground";
import { VimeoBackgroundBranded } from "./VimeoBackground";

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section avec fond vidéo Vimeo */}
      <VimeoBackgroundBranded
        videoId="1114699001"
        className="h-screen flex items-center"
      >
        {/* Content - Left Aligned */}
        <div className="w-full">
          <div className="max-w-2xl">
            {/* Content sans animation de background */}
            <div className="glassmorphism-static rounded-none p-8 lg:p-10 space-y-8 min-h-screen flex flex-col justify-center">
              <div className="space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-dark leading-tight text-left">
                  Design UI/UX qui{" "}
                  <span className="relative">
                    convertit
                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-electric to-violet-pastel rounded-full animate-pulse"></div>
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-gray-dark/80 text-left">
                  Freelance spécialisé en création d'expériences
                  digitales qui allient beauté, performance et
                  stratégie pour maximiser vos conversions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onPageChange("portfolio")}
                  size="lg"
                  className="px-8 py-4 rounded-xl"
                >
                  Voir mon travail
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => onPageChange("contact")}
                  variant="ghost"
                  size="lg"
                  className="text-blue-electric hover:bg-blue-electric/10 px-8 py-4 rounded-xl transition-all duration-200"
                >
                  Me contacter
                </Button>
              </div>
            </div>
          </div>
        </div>
      </VimeoBackgroundBranded>

      {/* Services Preview Section - Fond blanc */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-dark mb-4">
              Mes spécialités
            </h2>
            <p className="text-lg text-gray-dark/70 max-w-2xl mx-auto">
              Des solutions complètes pour donner vie à vos
              projets digitaux
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <SpecialtyCard
              number="01"
              title="Design UX/UI"
              description="Interfaces modernes et intuitives"
              backDescription="Je crée des interfaces intuitives, esthétiques et centrées sur l'utilisateur, pour offrir une expérience digitale fluide et mémorable."
              icon={Palette}
            />

            <SpecialtyCard
              number="02"
              title="E-commerce"
              description="Sites marchands performants"
              backDescription="Je conçois des boutiques en ligne performantes qui allient design impactant et stratégie de conversion efficace."
              icon={ShoppingCart}
            />

            <SpecialtyCard
              number="03"
              title="Création de site"
              description="Sites web rapides et responsive"
              backDescription="Je développe des sites web modernes, responsive et optimisés, pensés pour refléter votre identité et atteindre vos objectifs."
              icon={Sparkles}
            />
          </div>
        </div>
      </section>

      {/* Template Preview Section */}
      <TemplatePreview onPageChange={onPageChange} />

      {/* Portfolio Preview Section - Fond blanc */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-dark mb-4">
              Mon travail
            </h2>
            <p className="text-lg text-gray-dark/70 max-w-2xl mx-auto">
              Découvrez quelques-uns de mes projets récents
            </p>
          </div>

          {/* First Row - Two Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <ProjectCard
              title="Interface - Netflix NavBar"
              category="UX UI"
              image={portfolioImages.netflix}
              onClick={() => onPageChange("portfolio")}
            />
            <ProjectCard
              title="Kaon Studio"
              category="Landing page"
              image={portfolioImages.kaonStudio}
              onClick={() => onPageChange("portfolio")}
            />
          </div>

          {/* Second Row - Two Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <ProjectCard
              title="Montura"
              category="E-commerce"
              image={portfolioImages.montura}
              onClick={() => onPageChange("portfolio")}
            />
            <ProjectCard
              title="Elevate"
              category="UX UI"
              image={portfolioImages.elevate}
              onClick={() => onPageChange("portfolio")}
            />
          </div>

          {/* Third Row - Full Width Card */}
          <div className="mb-12">
            <ProjectCardFullWidth
              title="Memoir"
              category="UX UI"
              image={portfolioImages.memoir}
              onClick={() => onPageChange("portfolio")}
            />
          </div>

          <div className="text-center">
            <Button
              onClick={() => onPageChange("portfolio")}
              size="lg"
              className="bg-blue-electric hover:bg-blue-electric/90 text-white-pure px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Voir tous mes projets
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <ModernSphereBackground
        className="py-20 bg-gradient-to-br from-blue-gradient-start/15 via-violet-pastel/10 to-blue-electric/5"
        intensity="medium"
        pattern="gradient"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glassmorphism-enhanced p-10 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
                  À propos de moi
                </h2>
                <p className="text-lg text-gray-dark/80 leading-relaxed">
                  Je suis passionné par la création de sites
                  alliant esthétique et performance. Mon
                  objectif ? Vous aider à développer un site qui
                  vend, qui vit et qui vous ressemble. Diplômé
                  en e-commerce, je mets mon expertise à votre
                  service pour transformer vos idées en projets
                  concrets et performants.
                </p>
              </div>

              {/* Right Content - Profile Image */}
              <div className="relative">
                <ProfileImageHome />
              </div>
            </div>
          </div>
        </div>
      </ModernSphereBackground>
    </div>
  );
}