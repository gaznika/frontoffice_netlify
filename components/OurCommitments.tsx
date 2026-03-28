import { Target, Heart, Globe, Users } from 'lucide-react'

export default function OurCommitments() {
  const commitments = [
    {
      icon: Target,
      title: 'Objectifs Durables',
      description: 'Nous nous engageons à contribuer aux Objectifs de Développement Durable des Nations Unies.',
      details: ['ODD 7: Énergie propre', 'ODD 12: Consommation responsable', 'ODD 13: Action climatique']
    },
    {
      icon: Heart,
      title: 'Impact Social',
      description: 'Améliorer la qualité de vie des communautés en leur offrant des solutions énergétiques accessibles.',
      details: ['Équité énergétique', 'Création d\'emplois', 'Formation locale']
    },
    {
      icon: Globe,
      title: 'Protection Environnementale',
      description: 'Réduire l\'impact environnemental et promouvoir une économie circulaire verte.',
      details: ['Réduction des émissions', 'Valorisation des déchets', 'Biodiversité préservée']
    },
    {
      icon: Users,
      title: 'Communauté',
      description: 'Construire un réseau de partenaires engagés pour un avenir durable et prospère.',
      details: ['Partenariats locaux', 'Innovation collaborative', 'Partage de connaissances']
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Nos Engagements
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des valeurs fortes qui guident notre action quotidienne pour créer 
            un impact positif et durable sur notre société et notre planète.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {commitments.map((commitment, index) => (
            <div 
              key={index}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <commitment.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary mb-3">
                    {commitment.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {commitment.description}
                  </p>
                  <ul className="space-y-1">
                    {commitment.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="text-sm text-gray-700 flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-2"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
