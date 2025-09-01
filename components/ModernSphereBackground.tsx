interface ModernSphereBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  intensity?: 'light' | 'medium' | 'strong';
  pattern?: 'scattered' | 'focused' | 'gradient';
}

export function ModernSphereBackground({ 
  className = "", 
  children, 
  intensity = 'medium',
  pattern = 'scattered'
}: ModernSphereBackgroundProps) {
  
  // Configuration des tailles selon l'intensité
  const sizes = {
    light: { large: 400, medium: 280, small: 180 },
    medium: { large: 600, medium: 400, small: 250 },
    strong: { large: 800, medium: 550, small: 350 }
  };
  
  const currentSizes = sizes[intensity];
  
  // Styles de positionnement selon le pattern
  const patterns = {
    scattered: [
      { size: 'large', position: 'top-1/4 right-1/4', opacity: 0.4 },
      { size: 'medium', position: 'bottom-1/3 left-1/4', opacity: 0.5 },
      { size: 'small', position: 'top-1/2 right-1/3', opacity: 0.3 },
      { size: 'medium', position: 'bottom-1/4 right-1/2', opacity: 0.4 },
      { size: 'small', position: 'top-1/3 left-1/3', opacity: 0.35 }
    ],
    focused: [
      { size: 'large', position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2', opacity: 0.3 },
      { size: 'medium', position: 'top-1/4 right-1/4', opacity: 0.4 },
      { size: 'medium', position: 'bottom-1/4 left-1/4', opacity: 0.4 }
    ],
    gradient: [
      { size: 'large', position: 'top-0 right-0 translate-x-1/4 -translate-y-1/4', opacity: 0.35 },
      { size: 'large', position: 'bottom-0 left-0 -translate-x-1/4 translate-y-1/4', opacity: 0.35 },
      { size: 'medium', position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2', opacity: 0.25 }
    ]
  };

  const currentPattern = patterns[pattern];

  return (
    <div className={`relative ${className}`}>
      {/* Background spheres */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {currentPattern.map((sphere, index) => (
          <div
            key={index}
            className={`absolute ${sphere.position}`}
            style={{
              width: `${currentSizes[sphere.size as keyof typeof currentSizes]}px`,
              height: `${currentSizes[sphere.size as keyof typeof currentSizes]}px`,
              background: `radial-gradient(circle, 
                rgba(30, 86, 255, ${sphere.opacity}) 0%, 
                rgba(107, 158, 255, ${sphere.opacity * 0.8}) 35%, 
                rgba(163, 185, 255, ${sphere.opacity * 0.6}) 60%,
                transparent 80%
              )`,
              borderRadius: '50%',
              filter: 'blur(2px)',
              animation: `float ${8 + index * 2}s ease-in-out infinite ${index % 2 === 0 ? '' : 'reverse'}`,
              transform: sphere.position.includes('translate') 
                ? sphere.position.split(' ').slice(-2).join(' ')
                : 'none'
            }}
          />
        ))}
        
        {/* Sphères additionnelles pour plus de profondeur */}
        <div
          className="absolute top-1/6 left-1/6"
          style={{
            width: `${currentSizes.small * 0.6}px`,
            height: `${currentSizes.small * 0.6}px`,
            background: `radial-gradient(circle, 
              rgba(180, 169, 255, 0.4) 0%, 
              rgba(107, 158, 255, 0.3) 50%, 
              transparent 70%
            )`,
            borderRadius: '50%',
            filter: 'blur(3px)',
            animation: 'float 12s ease-in-out infinite reverse'
          }}
        />
        
        <div
          className="absolute bottom-1/6 right-1/6"
          style={{
            width: `${currentSizes.small * 0.8}px`,
            height: `${currentSizes.small * 0.8}px`,
            background: `radial-gradient(circle, 
              rgba(30, 86, 255, 0.5) 0%, 
              rgba(180, 169, 255, 0.4) 40%, 
              transparent 70%
            )`,
            borderRadius: '50%',
            filter: 'blur(1.5px)',
            animation: 'float 10s ease-in-out infinite'
          }}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}