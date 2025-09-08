import { CheckCircle } from "lucide-react";
const whatWeDoImage = "/images/what-we-do.jpg";

const WhatWeDo = () => {
  const benefits = [
    "Transformation des déchets en énergie verte",
    "Réduction des émissions de CO₂", 
    "Solutions adaptées aux communautés locales"
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Left */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ce que nous faisons
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              GazNika révolutionne la gestion des déchets organiques en créant 
              un écosystème circulaire et durable pour l'Afrique.
            </p>
            
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Image Right */}
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-strong">
              <img 
                src={whatWeDoImage}
                alt="Technologies vertes GazNika"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-medium">
              <div className="text-center">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm">Écologique</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;