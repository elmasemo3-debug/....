import { z } from 'zod';

// Kitchen types and pricing schema
export const kitchenTypeSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  matPricePerMeter: z.number(),
  glossPricePerMeter: z.number(),
  imageUrl: z.string()
});

export const galleryImageSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  imageUrl: z.string(),
  category: z.enum(['modern', 'classic', 'rustic', 'luxury'])
});

export const contactFormSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Ime mora imati najmanje 2 karaktera'),
  email: z.string().email('Neispravna email adresa'),
  phone: z.string().min(8, 'Telefon mora imati najmanje 8 brojeva'),
  message: z.string().min(10, 'Poruka mora imati najmanje 10 karaktera'),
  kitchenType: z.string().optional(),
  preferredFinish: z.enum(['mat', 'sjaj']).optional()
});

// Types
export type KitchenType = z.infer<typeof kitchenTypeSchema>;
export type GalleryImage = z.infer<typeof galleryImageSchema>;
export type ContactForm = z.infer<typeof contactFormSchema>;

// Insert schemas
export const insertKitchenTypeSchema = kitchenTypeSchema.omit({ id: true });
export const insertGalleryImageSchema = galleryImageSchema.omit({ id: true });
export const insertContactFormSchema = contactFormSchema;

export type InsertKitchenType = z.infer<typeof insertKitchenTypeSchema>;
export type InsertGalleryImage = z.infer<typeof insertGalleryImageSchema>;
export type InsertContactForm = z.infer<typeof insertContactFormSchema>;