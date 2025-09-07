import { KitchenType, GalleryImage, ContactForm, InsertKitchenType, InsertGalleryImage, InsertContactForm } from '../shared/schema.ts';

export interface IStorage {
  // Kitchen types
  getKitchenTypes(): Promise<KitchenType[]>;
  getKitchenTypeById(id: string): Promise<KitchenType | null>;
  
  // Gallery images
  getGalleryImages(): Promise<GalleryImage[]>;
  getGalleryImagesByCategory(category: string): Promise<GalleryImage[]>;
  
  // Contact forms
  submitContactForm(form: InsertContactForm): Promise<ContactForm>;
}

class MemStorage implements IStorage {
  private kitchenTypes: KitchenType[] = [
    {
      id: '1',
      name: 'Moderna kuhinja',
      description: 'Elegantna i funkcionalna moderna kuhinja sa čistim linijama',
      matPricePerMeter: 450,
      glossPricePerMeter: 520,
      imageUrl: '/placeholder-kitchen-1.jpg'
    },
    {
      id: '2', 
      name: 'Klasična kuhinja',
      description: 'Tradicijska kuhinja sa toplim tonovima i klasičnim detaljima',
      matPricePerMeter: 380,
      glossPricePerMeter: 450,
      imageUrl: '/placeholder-kitchen-2.jpg'
    },
    {
      id: '3',
      name: 'Rustična kuhinja',
      description: 'Prirodan izgled sa drvenim elementima i autentičnim detaljima',
      matPricePerMeter: 420,
      glossPricePerMeter: 490,
      imageUrl: '/placeholder-kitchen-3.jpg'
    },
    {
      id: '4',
      name: 'Luksuzna kuhinja',
      description: 'Premium kuhinja sa najkvalitetnijim materijalima i završnicima',
      matPricePerMeter: 650,
      glossPricePerMeter: 750,
      imageUrl: '/placeholder-kitchen-4.jpg'
    }
  ];

  private galleryImages: GalleryImage[] = [
    {
      id: '1',
      title: 'Moderna bijela kuhinja',
      description: 'Elegantna bijela kuhinja sa modernim uređajima',
      imageUrl: '/placeholder-gallery-1.jpg',
      category: 'modern'
    },
    {
      id: '2',
      title: 'Klasična drvena kuhinja',
      description: 'Tradicionalna kuhinja od masivnog drva',
      imageUrl: '/placeholder-gallery-2.jpg',
      category: 'classic'
    },
    {
      id: '3',
      title: 'Rustična kuhinja',
      description: 'Prirodan izgled sa kamenim detaljima',
      imageUrl: '/placeholder-gallery-3.jpg',
      category: 'rustic'
    },
    {
      id: '4',
      title: 'Luksuzna crna kuhinja',
      description: 'Premium crna kuhinja sa zlatnim akcentima',
      imageUrl: '/placeholder-gallery-4.jpg',
      category: 'luxury'
    },
    {
      id: '5',
      title: 'Minimalistička kuhinja',
      description: 'Čist i jednostavan dizajn',
      imageUrl: '/placeholder-gallery-5.jpg',
      category: 'modern'
    },
    {
      id: '6',
      title: 'Retro kuhinja',
      description: 'Nostalgični dizajn sa vintage elementima',
      imageUrl: '/placeholder-gallery-6.jpg',
      category: 'classic'
    }
  ];

  private contactForms: ContactForm[] = [];

  async getKitchenTypes(): Promise<KitchenType[]> {
    return this.kitchenTypes;
  }

  async getKitchenTypeById(id: string): Promise<KitchenType | null> {
    return this.kitchenTypes.find(k => k.id === id) || null;
  }

  async getGalleryImages(): Promise<GalleryImage[]> {
    return this.galleryImages;
  }

  async getGalleryImagesByCategory(category: string): Promise<GalleryImage[]> {
    return this.galleryImages.filter(img => img.category === category);
  }

  async submitContactForm(form: InsertContactForm): Promise<ContactForm> {
    const newForm: ContactForm = {
      ...form,
      id: Date.now().toString()
    };
    this.contactForms.push(newForm);
    return newForm;
  }
}

export const storage = new MemStorage();