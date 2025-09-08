import { TrendingUp, Users, Leaf, Zap } from "lucide-react";

const Statistics = () => {
  const stats = [
    {
      icon: Users,
      number: "1,500+",
      label: "Familles équipées",
      description: "Bénéficient de nos solutions"
    },
    {
      icon: Leaf,
      number: "2,800",
      label: "Tonnes de CO² évitées",
      description: "Impact environnemental positif"
    },
    {
      icon: Zap,
      number: "850,000",
      label: "kWh d'énergie verte",
      description: "Produits annuellement"
    },
    {
      icon: TrendingUp,
      number: "95%",
      label: "Satisfaction client",
      description: "Taux de recommandation"
    }
  ];

  return (
    <section className="py-20 bg-primary text-white relative overflow-hidden">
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
              <div className="text-4xl md:text-5xl font-bold mb-2 text-secondary-light">
                {stat.number}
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
  );
};

export default Statistics;