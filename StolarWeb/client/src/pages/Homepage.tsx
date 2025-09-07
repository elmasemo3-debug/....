import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Star, Users, Award, CheckCircle } from 'lucide-react'
import { Link } from 'wouter'
import { kitchenTypes, galleryImages } from '@/data/kitchens'

const Homepage = () => {
  const featuredKitchens = kitchenTypes.slice(0, 3)
  const featuredGallery = galleryImages.slice(0, 4)

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 wood-gradient opacity-10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold text-wood-brown mb-6" data-testid="text-hero-title">
              Kuhinje po mjeri
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
              Profesionalni stolar Ernad Tralješić stvara jedinstvene kuhinje 
              koje spajaju funkcionalnost, kvalitet i elegantnost
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/galerija">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-4 animate-scale-in"
                  data-testid="button-view-gallery"
                >
                  Pogledaj galeriju
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/kontakt">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-4 animate-scale-in"
                  data-testid="button-contact"
                >
                  Kontaktiraj nas
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-wood-brown rounded-full flex justify-center">
            <div className="w-1 h-3 bg-wood-brown rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '15+', text: 'Godina iskustva', icon: Award },
              { number: '200+', text: 'Zadovoljnih klijenata', icon: Users },
              { number: '300+', text: 'Realizovanih projekata', icon: CheckCircle },
              { number: '5.0', text: 'Ocjena kvaliteta', icon: Star }
            ].map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="gold-gradient w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-wood-brown mb-2" data-testid={`text-stat-${index}`}>
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground">{stat.text}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Kitchen Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-wood-brown mb-4" data-testid="text-section-title">
              Naši tipovi kuhinja
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Odaberite iz naše kolekcije pažljivo dizajniranih kuhinja ili kreirajte potpuno prilagođenu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredKitchens.map((kitchen, index) => (
              <Card key={kitchen.id} className="overflow-hidden animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="h-48 bg-gradient-to-br from-wood-brown/20 to-warm-gold/20 flex items-center justify-center">
                  <div className="text-6xl opacity-20">🏠</div>
                </div>
                <CardHeader>
                  <CardTitle data-testid={`text-kitchen-${kitchen.id}`}>{kitchen.name}</CardTitle>
                  <CardDescription>{kitchen.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Od</p>
                      <p className="text-xl font-bold text-wood-brown" data-testid={`text-price-${kitchen.id}`}>
                        {kitchen.matPricePerMeter}€/m²
                      </p>
                    </div>
                    <Link href="/cijene">
                      <Button variant="outline" data-testid={`button-details-${kitchen.id}`}>
                        Detalji
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/cijene">
              <Button size="lg" data-testid="button-view-all-prices">
                Pogledaj sve cijene
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-wood-brown mb-4" data-testid="text-gallery-title">
              Naši radovi
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Pogledajte neke od naših najnovijih projekata i inspirišite se
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGallery.map((image, index) => (
              <div 
                key={image.id} 
                className="group relative aspect-square rounded-lg overflow-hidden hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-wood-brown/40 to-warm-gold/40"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-4xl opacity-60">🏠</div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-semibold" data-testid={`text-gallery-${image.id}`}>{image.title}</h3>
                  <p className="text-sm opacity-90">{image.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/galerija">
              <Button size="lg" data-testid="button-view-full-gallery">
                Pogledaj punu galeriju
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 wood-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in-up" data-testid="text-cta-title">
            Spremni za vašu novu kuhinju?
          </h2>
          <p className="text-xl mb-8 opacity-90 animate-fade-in-up">
            Kontaktirajte nas danas za besplatnu konsultaciju i procjenu
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Link href="/kontakt">
              <Button variant="secondary" size="lg" className="text-lg px-8 py-4" data-testid="button-cta-contact">
                Zatražite ponudu
              </Button>
            </Link>
            <Link href="/cijene">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-wood-brown" data-testid="button-cta-prices">
                Pogledaj cijene
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Homepage