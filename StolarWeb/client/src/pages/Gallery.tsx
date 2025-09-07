import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Filter, Grid, List } from 'lucide-react'
import { galleryImages } from '@/data/kitchens'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('grid')

  const categories = [
    { value: 'all', label: 'Sve' },
    { value: 'modern', label: 'Moderne' },
    { value: 'classic', label: 'Klasične' },
    { value: 'rustic', label: 'Rustične' },
    { value: 'luxury', label: 'Luksuzne' }
  ]

  const filteredImages = galleryImages.filter(
    image => selectedCategory === 'all' || image.category === selectedCategory
  )

  const getCategoryColor = (category: string) => {
    const colors = {
      modern: 'bg-blue-100 text-blue-800',
      classic: 'bg-amber-100 text-amber-800',
      rustic: 'bg-green-100 text-green-800',
      luxury: 'bg-purple-100 text-purple-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-wood-brown mb-6 animate-fade-in-up" data-testid="text-gallery-title">
            Galerija naših radova
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
            Pregledajte našu kolekciju jedinstvenih kuhinja i inspirišite se za vaš sledeći projekat
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-2 mr-4">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Kategorije:</span>
              </div>
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.value)}
                  data-testid={`button-filter-${category.value}`}
                >
                  {category.label}
                </Button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Prikaz:</span>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                data-testid="button-view-grid"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'masonry' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('masonry')}
                data-testid="button-view-masonry"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredImages.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4 opacity-20">🏠</div>
              <h3 className="text-xl font-semibold text-muted-foreground mb-2" data-testid="text-no-results">
                Nema rezultata
              </h3>
              <p className="text-muted-foreground">
                Pokušajte sa drugom kategorijom ili pogledajte sve radove
              </p>
            </div>
          ) : (
            <div className={`gap-6 ${
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'columns-1 md:columns-2 lg:columns-3 xl:columns-4'
            }`}>
              {filteredImages.map((image, index) => (
                <Card 
                  key={image.id} 
                  className={`group overflow-hidden hover-lift animate-fade-in-up ${
                    viewMode === 'masonry' ? 'break-inside-avoid mb-6' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-wood-brown/20 to-warm-gold/30"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl opacity-40">🏠</div>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge className={getCategoryColor(image.category)} data-testid={`badge-${image.id}`}>
                        {categories.find(c => c.value === image.category)?.label || image.category}
                      </Badge>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button variant="secondary" size="sm" data-testid={`button-view-${image.id}`}>
                        Pogledaj detalje
                      </Button>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-1" data-testid={`text-title-${image.id}`}>
                      {image.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2" data-testid={`text-description-${image.id}`}>
                      {image.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Results Count */}
          {filteredImages.length > 0 && (
            <div className="text-center mt-12 pt-8 border-t">
              <p className="text-muted-foreground" data-testid="text-results-count">
                Prikazano {filteredImages.length} od {galleryImages.length} radova
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Gallery