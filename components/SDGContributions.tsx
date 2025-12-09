'use client'
import { Target, Zap, Recycle, Users, Globe, Heart } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'

export default function SDGContributions() {
  const [isVisible, setIsVisible] = useState(false);
  const [energyValue, setEnergyValue] = useState(0);
  const [co2Value, setCo2Value] = useState(0);
  const [wasteValue, setWasteValue] = useState(0);
  
  const sectionRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
      }
    }, { threshold: 0.1 });
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    
  }, []);
  
  useEffect(() => {
    if (isVisible) {
      const duration = 2000; // 2 secondes pour l'animation
      const steps = 50;
      const interval = duration / steps;
      
      let energyCounter = 0;
      let co2Counter = 0;
      let wasteCounter = 0;
      
      const timer = setInterval(() => {
        energyCounter += 100 / steps;
        co2Counter += 80 / steps;
        
        setEnergyValue(Math.min(Math.round(energyCounter), 100));
        setCo2Value(Math.min(Math.round(co2Counter), 80));
        setWasteValue(0); // Reste à zéro
        
        if (energyCounter >= 100 && co2Counter >= 80) {
          clearInterval(timer);
        }
      }, interval);
      
      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const sdgs = [
  {
    number: "7",
    title: "Énergie propre et d'un coût abordable",
    description: "Nous développons des solutions de gaz naturel qui offrent une énergie plus propre et plus abordable pour tous.",
    icon: Zap,
    color: "bg-yellow-500"
  },
  {
    number: "9",
    title: "Industrie, innovation et infrastructure",
    description: "Nos technologies innovantes modernisent les infrastructures gazières pour un avenir plus durable.",
    icon: Recycle,
    color: "bg-orange-500"
  },
  {
    number: "13",
    title: "Mesures relatives à la lutte contre les changements climatiques",
    description: "Notre approche réduit significativement les émissions de carbone liées à la consommation d'énergie.",
    icon: Globe,
    color: "bg-green-500"
  },
  {
    number: "11",
    title: "Villes et communautés durables",
    description: "Nous contribuons à créer des environnements urbains plus propres et plus durables grâce à nos solutions énergétiques.",
    icon: Heart,
    color: "bg-blue-500"
  },
  {
    number: "12",
    title: "Consommation et production responsables",
    description: "Nos technologies favorisent une utilisation plus efficace et responsable des ressources énergétiques.",
    icon: Recycle,
    color: "bg-purple-500"
  },
  {
    number: "17",
    title: "Partenariats pour la réalisation des objectifs",
    description: "Nous collaborons avec des acteurs clés pour accélérer la transition vers un avenir énergétique plus propre.",
    icon: Target,
    color: "bg-indigo-500"
  }
]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Contribution aux ODD
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            GazNika s'engage activement en faveur des Objectifs de Développement Durable 
            des Nations Unies pour construire un avenir meilleur pour tous.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sdgs.map((sdg, index) => (
            <div 
              key={index}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className={`w-16 h-16 ${sdg.color} rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <span className="text-white font-bold text-xl">{sdg.number}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <sdg.icon className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-primary">
                      {sdg.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {sdg.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        
      </div>
    </section>
  )
}
