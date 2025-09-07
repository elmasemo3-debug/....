import { Hammer, Phone, Mail, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-wood-brown text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="gold-gradient p-2 rounded-lg">
                <Hammer className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Ernad Tralješić</h3>
                <p className="text-warm-gold">Profesionalni stolar</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Više od 15 godina iskustva u izradi kvalitetnih kuhinja po mjeri. 
              Koristimo najbolje materijale i moderne tehnike za savršene rezultate.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-warm-gold">Kontakt</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-warm-gold" />
                <span data-testid="text-phone">+387 XX XXX XXX</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-warm-gold" />
                <span data-testid="text-email">ernad.traljasic@email.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-warm-gold" />
                <span data-testid="text-address">Bosna i Hercegovina</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-warm-gold">Usluge</h4>
            <ul className="space-y-2 text-gray-300">
              <li data-testid="text-service-modern">• Moderne kuhinje</li>
              <li data-testid="text-service-classic">• Klasične kuhinje</li>
              <li data-testid="text-service-rustic">• Rustične kuhinje</li>
              <li data-testid="text-service-luxury">• Luksuzne kuhinje</li>
              <li data-testid="text-service-custom">• Dizajn po mjeri</li>
              <li data-testid="text-service-installation">• Ugradnja i servis</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-warm-gold/20 text-center">
          <p className="text-gray-400" data-testid="text-copyright">
            © 2024 Ernad Tralješić. Sva prava zadržana.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer