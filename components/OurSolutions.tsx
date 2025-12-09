import { Leaf, Zap, Recycle, Shield } from 'lucide-react'

export default function OurSolutions() {
  const solutions = [
    {
      icon: Leaf,
      title: 'Biodigesteurs Intelligents',
      description: 'Systèmes connectés pour transformer vos déchets organiques en biogaz propre et renouvelable.',
      features: ['Monitoring IoT', 'Installation clé en main', 'Maintenance préventive']
    },
    {
      icon: Zap,
      title: 'Énergie Verte',
      description: 'Production d\'énergie durable pour réduire votre empreinte carbone et vos coûts énergétiques.',
      features: ['100% renouvelable', 'Réduction CO²', 'Économies garanties']
    },
    {
      icon: Recycle,
      title: 'Gestion des Déchets',
      description: 'Valorisation complète de vos déchets organiques dans un cycle circulaire vertueux.',
      features: ['Zéro déchet', 'Compost naturel', 'Cycle fermé']
    },
    {
      icon: Shield,
      title: 'Formation & Support',
      description: 'Accompagnement personnalisé pour maîtriser l\'utilisation de nos solutions écologiques.',
      features: ['Formation complète', 'Support technique', 'Suivi personnalisé']
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Nos Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des technologies innovantes pour transformer vos déchets en opportunités 
            énergétiques durables et rentables.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className="card text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <solution.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">
                {solution.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {solution.description}
              </p>
              <ul className="space-y-2 text-sm">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-gray-700">
                    • {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
