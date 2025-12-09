import { Eye, Rocket, Globe, Users } from 'lucide-react'

export default function OurVision() {
  const visionPoints = [
    {
      icon: Globe,
      title: 'Un Monde Plus Vert',
      description: 'Imaginer un monde où chaque déchet organique devient une ressource précieuse pour l\'énergie propre.'
    },
    {
      icon: Users,
      title: 'Communautés Autonomes',
      description: 'Développer des communautés énergétiquement autonomes et économiquement prospères.'
    },
    {
      icon: Rocket,
      title: 'Innovation Continue',
      description: 'Pousser les limites de la technologie verte pour créer des solutions toujours plus efficaces.'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-primary via-primary/90 to-secondary text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-40 h-40 bg-white rounded-full animate-float"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-white rounded-full animate-float" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-white rounded-full animate-float" style={{animationDelay: '3s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Eye className="w-20 h-20 mx-auto mb-6 animate-float" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Notre Vision
          </h2>
          <p className="text-xl text-white/90 max-w-4xl mx-auto">
            Nous envisageons un avenir où l'énergie verte est accessible à tous, 
            où les déchets deviennent des ressources, et où chaque communauté 
            peut prospérer de manière durable et autonome.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visionPoints.map((point, index) => (
            <div 
              key={index}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                <point.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{point.title}</h3>
              <p className="text-white/80">
                {point.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Rejoignez Notre Mission</h3>
            <p className="text-lg text-white/90 mb-6">
              Ensemble, créons un avenir durable où l'innovation technologique 
              et l'engagement environnemental se rencontrent pour le bien de tous.
            </p>
            <button className="btn bg-white text-primary hover:bg-white/90">
              Découvrir nos solutions
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
