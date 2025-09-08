import { Leaf, Zap, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
const heroImage1 = "/images/hero-eco-facility.jpg";
const heroImage2 = "/images/hero-biodigester.jpg";
const whatWeDoImage = "/images/what-we-do.jpg";

const Hero = () => {
  const benefits = [
    "Transformation des déchets en énergie verte",
    "Réduction des émissions de CO₂", 
    "Solutions adaptées aux communautés locales"
  ];

  // Images du slider Hero (uniquement l'image de fond change)
  // Utilise les images d'assets comme avant
  const heroImages = [heroImage1, heroImage2];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % heroImages.length);
    }, 5000); // change toutes les 5s
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        {/* Background Images (slider) */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt="Installation éco-responsable GazNika"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                active === idx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Overlay dégradé */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-secondary/70"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6 space-x-2">
            <Leaf className="w-6 h-6 text-secondary-light animate-float" />
            <span className="text-secondary-light font-medium">Énergie Verte</span>
            <Zap className="w-6 h-6 text-accent-light animate-float" />
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            Transformons les <span className="text-secondary-light">déchets</span> en{" "}
            <span className="text-accent-light">Biogaz</span>
          </h1>

        </div>
        
        {/* Floating elements */}
        <div className="absolute bottom-10 left-10 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 animate-float">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
              <span className="text-white text-sm">Énergie propre</span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 right-10 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 animate-float" style={{animationDelay: '1s'}}>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
              <span className="text-white text-sm">Zéro déchet</span>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-12 md:py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 items-center">
            {/* Content Left */}
            <div className="space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-primary/10 text-primary uppercase tracking-wider">
                Notre impact
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-primary">
                Ce que nous faisons
                <Leaf className="inline-block ml-2 w-6 h-6 text-primary align-[-2px]" />
              </h2>
              <div className="h-1 w-28 bg-primary rounded-full"></div>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                GazNika valorise vos déchets organiques grâce à des biodigesteurs connectés
                pour produire du gaz vert et contribuer aux Objectifs de Développement Durable.
              </p>
              
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-sm sm:text-base text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Image Right */}
            <div className="relative">
              <div className="h-64 md:h-80 overflow-hidden rounded-2xl shadow-strong">
                <img 
                  src={whatWeDoImage}
                  alt="Technologies vertes GazNika"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl shadow-medium">
                <div className="text-center">
                  <div className="text-xl font-bold">100%</div>
                  <div className="text-xs">Écologique</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;