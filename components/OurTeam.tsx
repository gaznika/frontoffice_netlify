import {} from 'lucide-react'

export default function OurTeam() {
  const teamMembers = [
    {
        name: "Natacha",
        role: "Directrice Générale & Fondatrice",
        image: "/images/team-natacha.svg",
        linkedin: "#"
      },
      {
        name: "Luca",
        role: "Data Science",
        image: "/images/Luca.svg",
        linkedin: "#"
      },
      {
        name: "Jean-Louis",
        role: "Devellopeur Front-End",
        image: "/images/jein.svg",
        linkedin: "#"
      },
      {
        name: "Thania",
        role: "Responsable Financier",
        image: "/images/Thania.svg",
        linkedin: "#"
      },
      {
        name: "Emma",
        role: "Responsable loT",
        image: "/images/Emma.svg",
        linkedin: "#"
      },
      {
        name: "Joannie",
        role: "Design",
        image: "/images/Joannie.svg",
        linkedin: "#"
      },
      {
        name: "Hardy",
        role: "Devellopeur Full Stack",
        image: "/images/Hardy.svg",
        linkedin: "#"
      },
      {
        name: "Toavina",
        role: "Technicien Electronique",
        image: "/images/Toavina.svg",
        linkedin: "#"
      }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Notre Équipe
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une équipe passionnée et experte, unie par la vision d'un avenir 
            plus durable et prospère pour tous.
          </p>
        </div>
        
        {/* Team Members */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="text-center group"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gray-100">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="bg-white px-3 py-2 rounded-lg inline-block shadow-sm">
                <h3 className="text-lg font-bold text-primary">
                  {member.name}
                </h3>
              </div>
              <p className="text-sm text-secondary font-medium mt-2">
                {member.role}
              </p>
            </div>
          ))}
        </div>
        

      </div>
    </section>
  )
}