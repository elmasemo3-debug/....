import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Star, ArrowRight, Calculator } from 'lucide-react'
import { Link } from 'wouter'
import { kitchenTypes } from '@/data/kitchens'

const Pricing = () => {

  const features = [
    'Dizajn po mjeri',
    'Kvalitetni materijali',
    'Profesionalna ugradnja',
    'Garancija 2 godine',
    'Besplatna konsultacija',
    'Servis i održavanje'
  ]

  const finishOptions = [
    {
      name: 'Mat završnica',
      description: 'Elegantna mat površina koja skriva otiske prstiju',
      priceLabel: 'matPricePerMeter',
      popular: false
    },
    {
      name: 'Visoki sjaj',
      description: 'Luksuzan sjajan završetak za savremeni izgled',
      priceLabel: 'glossPricePerMeter',
      popular: true
    }
  ]

  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-wood-brown mb-6 animate-fade-in-up" data-testid="text-pricing-title">
            Cijene kuhinja po metru
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
            Transparentne cijene za kvalitetne kuhinje. Sve cijene uključuju materijale, rad i ugradnju
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {kitchenTypes.map((kitchen, index) => (
                <div key={kitchen.id} className="space-y-6">
                  {finishOptions.map((finish) => (
                    <Card 
                      key={`${kitchen.id}-${finish.priceLabel}`}
                      className={`relative overflow-hidden hover-lift animate-fade-in-up ${
                        finish.popular ? 'border-warm-gold ring-2 ring-warm-gold/20' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {finish.popular && (
                        <div className="absolute top-0 right-0">
                          <div className="gold-gradient text-white px-3 py-1 text-xs font-semibold rounded-bl-lg">
                            <Star className="h-3 w-3 inline mr-1" />
                            Popularno
                          </div>
                        </div>
                      )}
                      
                      <div className="h-40 bg-gradient-to-br from-wood-brown/20 to-warm-gold/20 flex items-center justify-center">
                        <div className="text-5xl opacity-30">🏠</div>
                      </div>

                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg" data-testid={`text-kitchen-${kitchen.id}-${finish.priceLabel}`}>
                          {kitchen.name}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {finish.name}
                        </CardDescription>
                        <Badge variant="outline" className="w-fit">
                          {finish.description}
                        </Badge>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <div className="mb-4">
                          <div className="text-3xl font-bold text-wood-brown" data-testid={`text-price-${kitchen.id}-${finish.priceLabel}`}>
                            {kitchen[finish.priceLabel as keyof typeof kitchen] as number}€
                          </div>
                          <div className="text-sm text-muted-foreground">po metru kvadratnom</div>
                        </div>

                        <div className="space-y-2 mb-6">
                          {features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>

                        <Link href="/kontakt">
                          <Button 
                            className="w-full" 
                            variant={finish.popular ? 'default' : 'outline'}
                            data-testid={`button-quote-${kitchen.id}-${finish.priceLabel}`}
                          >
                            Zatražite ponudu
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-wood-brown mb-4">
              Šta je uključeno u cijenu
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Svi naši paketi uključuju kompletnu uslugu od dizajna do ugradnje
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center space-x-4 p-6 bg-white rounded-lg shadow-sm hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="wood-gradient p-3 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg" data-testid={`text-feature-${index}`}>
                    {feature}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center p-8 animate-fade-in-up">
            <CardHeader>
              <div className="mx-auto gold-gradient w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Calculator className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl" data-testid="text-calculator-title">
                Trebate procjenu cijene?
              </CardTitle>
              <CardDescription className="text-lg">
                Kontaktirajte nas za besplatnu konsultaciju i detaljnu procjenu za vašu kuhinju
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Naš tim će doći kod vas, izmjeriti prostor i kreirati potpuno prilagođenu ponudu
                na osnovu vaših potreba i budžeta.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/kontakt">
                  <Button size="lg" data-testid="button-free-consultation">
                    Besplatna konsultacija
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" data-testid="button-call-now">
                  Pozovite sada
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-wood-brown text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-fade-in-up">
              <h3 className="text-2xl font-bold mb-4 text-warm-gold">Garancija kvaliteta</h3>
              <p className="opacity-90">
                Pružamo 2 godine garancije na sve naše radove i materijale
              </p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-2xl font-bold mb-4 text-warm-gold">Besplatna dostava</h3>
              <p className="opacity-90">
                Dostava i ugradnja su uključene u cijenu za sve naše pakete
              </p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold mb-4 text-warm-gold">Fleksibilno plaćanje</h3>
              <p className="opacity-90">
                Omogućavamo plaćanje na rate prilagođeno vašim mogućnostima
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Pricing