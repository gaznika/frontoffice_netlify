import { Target, Heart, Globe } from 'lucide-react'

export default function Mission() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary via-primary/90 to-secondary text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-white rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Target className="w-16 h-16 mx-auto mb-6 animate-float" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Notre Mission
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Créer un avenir durable en transformant les défis environnementaux 
            en opportunités d'innovation et de prospérité partagée.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center group">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Impact Social</h3>
            <p className="text-white/80">
              Améliorer la qualité de vie des communautés rurales et urbaines 
              en leur fournissant des solutions énergétiques accessibles et durables.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
              <Globe className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Impact Environnemental</h3>
            <p className="text-white/80">
              Réduire significativement les émissions de gaz à effet de serre 
              tout en valorisant les déchets organiques de manière responsable.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Innovation Continue</h3>
            <p className="text-white/80">
              Développer constamment nos technologies pour offrir des solutions 
              toujours plus efficaces et adaptées aux besoins locaux.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
