import { ReactNode } from "react";

interface SphericalBackgroundProps {
  children: ReactNode;
  className?: string;
}

export function SphericalBackground({ children, className = "" }: SphericalBackgroundProps) {
  return (
    <section className={`relative overflow-hidden ${className}`}>
      {/* Grande sphère bleue animée en arrière-plan */}
      <div className="absolute inset-0">
        {/* Sphère principale */}
        <div className="absolute top-1/2 left-1/2 w-[1200px] h-[1200px] -translate-x-1/2 -translate-y-1/2">
          <div 
            className="w-full h-full rounded-full"
            style={{
              background: `
                radial-gradient(
                  ellipse at 30% 30%, 
                  rgba(107, 158, 255, 0.6) 0%, 
                  rgba(163, 185, 255, 0.4) 40%, 
                  rgba(180, 169, 255, 0.3) 70%, 
                  rgba(30, 86, 255, 0.2) 100%
                )
              `,
              filter: "blur(3px)",
              boxShadow: `
                0 0 200px rgba(107, 158, 255, 0.4),
                inset 0 0 150px rgba(255, 255, 255, 0.1)
              `,
              animation: "float 12s ease-in-out infinite, sphere-pulse 8s ease-in-out infinite alternate"
            }}
          />
        </div>

        {/* Sphères secondaires pour plus de dynamisme */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96">
          <div 
            className="w-full h-full rounded-full animate-float-delay"
            style={{
              background: `
                radial-gradient(
                  ellipse at 40% 40%, 
                  rgba(180, 169, 255, 0.4) 0%, 
                  rgba(107, 158, 255, 0.2) 60%, 
                  transparent 100%
                )
              `,
              filter: "blur(2px)",
              animation: "float 16s ease-in-out infinite reverse"
            }}
          />
        </div>

        <div className="absolute bottom-1/3 right-1/4 w-64 h-64">
          <div 
            className="w-full h-full rounded-full animate-float-delay-2"
            style={{
              background: `
                radial-gradient(
                  ellipse at 60% 60%, 
                  rgba(30, 86, 255, 0.3) 0%, 
                  rgba(163, 185, 255, 0.2) 50%, 
                  transparent 100%
                )
              `,
              filter: "blur(1.5px)",
              animation: "float 14s ease-in-out infinite"
            }}
          />
        </div>

        {/* Particules flottantes */}
        <div className="absolute top-1/5 right-1/5 w-4 h-4 bg-blue-electric/30 rounded-full animate-float-delay opacity-60" />
        <div className="absolute bottom-1/4 left-1/5 w-6 h-6 bg-violet-pastel/40 rounded-full animate-float opacity-50" />
        <div className="absolute top-3/4 right-1/3 w-3 h-3 bg-blue-gradient-start/50 rounded-full animate-float-delay-2 opacity-70" />
      </div>

      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}

// Les styles d'animation sont définis dans globals.css