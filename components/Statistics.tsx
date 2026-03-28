'use client'

import { TrendingUp, Users, Leaf, Zap } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

export default function Statistics() {
  const [isVisible, setIsVisible] = useState(false);
  const [famillesValue, setFamillesValue] = useState(0);
  const [co2Value, setCo2Value] = useState(0);
  const [energieValue, setEnergieValue] = useState(0);
  const [satisfactionValue, setSatisfactionValue] = useState(0);
  
  const sectionRef = useRef(null);
  
  const stats = [
    {
      icon: Users,
      number: '1,500+',
      value: 1500,
      setValue: setFamillesValue,
      currentValue: famillesValue,
      suffix: '+',
      label: 'Familles équipées',
      description: 'Bénéficient de nos solutions'
    },
    {
      icon: Leaf,
      number: '2,800',
      value: 2800,
      setValue: setCo2Value,
      currentValue: co2Value,
      suffix: '',
      label: 'Tonnes de CO² évitées',
      description: 'Impact environnemental positif'
    },
    {
      icon: Zap,
      number: '850,000',
      value: 850000,
      setValue: setEnergieValue,
      currentValue: energieValue,
      suffix: '',
      label: 'kWh d\'énergie verte',
      description: 'Produits annuellement'
    },
    {
      icon: TrendingUp,
      number: '95%',
      value: 95,
      setValue: setSatisfactionValue,
      currentValue: satisfactionValue,
      suffix: '%',
      label: 'Satisfaction client',
      description: 'Taux de recommandation'
    }
  ]
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
      }
    }, { threshold: 0.1 });
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
  
  useEffect(() => {
    if (isVisible) {
      const duration = 2000; // 2 secondes pour l'animation
      const steps = 50;
      const interval = duration / steps;
      
      const timers = stats.map((stat, index) => {
        let counter = 0;
        const increment = stat.value / steps;
        
        return setInterval(() => {
          counter += increment;
          stat.setValue(Math.min(Math.round(counter), stat.value));
          
          if (counter >= stat.value) {
            clearInterval(timers[index]);
          }
        }, interval);
      });
      
      return () => {
        timers.forEach(timer => clearInterval(timer));
      };
    }
  }, [isVisible]);

  return (
    <section className="py-20 bg-primary text-white relative overflow-hidden" ref={sectionRef}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Notre Impact en Chiffres
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Des résultats concrets qui témoignent de notre engagement 
            pour un avenir plus durable et équitable.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center group cursor-pointer"
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-green-300">
                {stat.currentValue.toLocaleString()}{stat.suffix}
              </div>
              <div className="text-lg font-semibold mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-white/80">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
