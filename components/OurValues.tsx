import { Lightbulb, Handshake, Award, Leaf } from 'lucide-react'

export default function OurValues() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Nous repoussons les limites de la technologie pour créer des solutions toujours plus efficaces et durables.',
      color: 'text-yellow-600'
    },
    {
      icon: Handshake,
      title: 'Collaboration',
      description: 'Nous croyons en la force du travail d\'équipe et des partenariats pour atteindre nos objectifs communs.',
      color: 'text-blue-600'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous nous efforçons de fournir la meilleure qualité de service et les solutions les plus performantes.',
      color: 'text-purple-600'
    },
    {
      icon: Leaf,
      title: 'Durabilité',
      description: 'Chaque décision que nous prenons est guidée par notre engagement envers un avenir plus vert.',
      color: 'text-green-600'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Nos Valeurs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Les principes fondamentaux qui façonnent notre culture d'entreprise 
            et guident nos actions au quotidien.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="card text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform ${value.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                <value.icon className={`w-8 h-8 ${value.color}`} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
