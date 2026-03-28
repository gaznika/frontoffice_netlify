import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-white">
              GazNika
            </div>
            <p className="text-gray-300">
              Transformons ensemble les déchets organiques en énergie verte 
              pour un avenir durable et prospère.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
                <Linkedin className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
                     </div>
          
          
          
          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Nos Coordonnées</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">Adresse</h4>
                  <span className="text-gray-300 text-sm">Antananarivo, Madagascar</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">Téléphone</h4>
                  <span className="text-gray-300 text-sm">0377607136</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <span className="text-gray-300 text-sm">gaznikamdg.madagascar@gmail.com</span>
                </div>
              </div>
            </div>
            
       
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400">
              © 2024 GazNika. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Politique de confidentialité
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Conditions d'utilisation
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
