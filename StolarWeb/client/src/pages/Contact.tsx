import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react'

interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
  kitchenType?: string
  preferredFinish?: 'mat' | 'sjaj'
}

const Contact = () => {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<ContactFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
      kitchenType: '',
      preferredFinish: undefined
    }
  })

  const onSubmit = (data: ContactFormData) => {
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Contact form data:', data)
      toast({
        title: 'Poruka poslana!',
        description: 'Hvala vam na interesu. Kontaktiraćemo vas u najkrćem roku.',
      })
      form.reset()
      setIsSubmitting(false)
    }, 1000)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      details: '+387 XX XXX XXX',
      description: 'Pozovite nas radnim danima'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'ernad.traljasic@email.com',
      description: 'Pošaljite nam email u bilo koje vrijeme'
    },
    {
      icon: MapPin,
      title: 'Lokacija',
      details: 'Bosna i Hercegovina',
      description: 'Dolazimo na vašu adresu'
    },
    {
      icon: Clock,
      title: 'Radno vrijeme',
      details: 'Pon - Pet: 8:00 - 17:00',
      description: 'Subota: 9:00 - 14:00'
    }
  ]

  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-wood-brown mb-6 animate-fade-in-up" data-testid="text-contact-title">
            Kontaktirajte nas
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
            Spremni smo da kreiramo vašu savršenu kuhinju. Kontaktirajte nas za besplatnu konsultaciju
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-fade-in-left">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-6 w-6 text-wood-brown" />
                    Pošaljite nam poruku
                  </CardTitle>
                  <CardDescription>
                    Popunite formu ispod i kontaktiraćemo vas u najkrćem roku
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Ime i prezime</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Vaše ime i prezime" 
                                  data-testid="input-name"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Telefon</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="+387 XX XXX XXX" 
                                  data-testid="input-phone"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email adresa</FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder="vasa@email.com" 
                                data-testid="input-email"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="kitchenType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Tip kuhinje (opcionalno)</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Moderna, klasična..." 
                                  data-testid="input-kitchen-type"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="preferredFinish"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferirani završetak</FormLabel>
                              <FormControl>
                                <select 
                                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                  data-testid="select-finish"
                                  {...field}
                                >
                                  <option value="">Izaberite...</option>
                                  <option value="mat">Mat završnica</option>
                                  <option value="sjaj">Visoki sjaj</option>
                                </select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Poruka</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Opišite vaše potrebe, željene dimenzije, budžet ili bilo koja pitanja..." 
                                className="min-h-[120px]"
                                data-testid="textarea-message"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full" 
                        size="lg"
                        disabled={isSubmitting}
                        data-testid="button-submit"
                      >
                        {isSubmitting ? (
                          <>Šalje se...</>
                        ) : (
                          <>
                            Pošaljite poruku
                            <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 animate-fade-in-right">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-wood-brown mb-4">
                  Kontakt informacije
                </h2>
                <p className="text-muted-foreground text-lg">
                  Ernad Tralješić - vaš partner za kvalitetne kuhinje po mjeri
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <Card key={index} className="hover-lift">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="wood-gradient p-3 rounded-lg">
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1" data-testid={`text-contact-${index}-title`}>
                              {info.title}
                            </h3>
                            <p className="text-wood-brown font-medium" data-testid={`text-contact-${index}-details`}>
                              {info.details}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {info.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Additional Info */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>O Ernadu Tralješiću</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-about-owner">
                    Sa više od 15 godina iskustva u stolariji, Ernad Tralješić je 
                    specijalizovan za izradu kuhinja po mjeri. Naš pristup kombinuje 
                    tradicionalno zanatlije sa modernim tehnologijama, garantujući 
                    savršen rezultat za vaš dom.
                  </p>
                  <div className="mt-4 p-4 bg-warm-gold/10 rounded-lg">
                    <p className="text-sm font-medium text-wood-brown">
                      💡 Besplatna konsultacija uključuje:
                    </p>
                    <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                      <li>• Dolazak na vašu adresu</li>
                      <li>• Precizno mjerenje prostora</li>
                      <li>• Savjete o dizajnu i materijalima</li>
                      <li>• Detaljnu ponudu sa cjenovnikom</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact