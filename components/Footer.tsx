import { Instagram, Linkedin, Mail } from "lucide-react";

interface FooterProps {
  onPageChange: (page: string) => void;
}

export function Footer({ onPageChange }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-dark text-white-pure">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-gradient-start to-violet-pastel bg-clip-text text-transparent mb-4">
              Richard Dorian
            </h3>
            <p className="text-gray-400 mb-4 max-w-md">
              UI/UX Designer Freelance spécialisé en création d'expériences digitales 
              qui allient beauté, performance et stratégie.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/dorian-richard"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-light/20 hover:bg-blue-electric rounded-lg flex items-center justify-center transition-colors duration-200"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/dorian.ux"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-light/20 hover:bg-violet-pastel rounded-lg flex items-center justify-center transition-colors duration-200"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:dorianrichardpro@gmail.com"
                className="w-10 h-10 bg-gray-light/20 hover:bg-blue-gradient-start rounded-lg flex items-center justify-center transition-colors duration-200"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onPageChange("home")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange("portfolio")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange("templates")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Templates
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange("contact")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-medium mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Design UI/UX</li>
              <li>E-commerce</li>
              <li>Développement Web</li>
              <li>Templates</li>
              <li>Consultation</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Richard Dorian. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Mentions légales
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}