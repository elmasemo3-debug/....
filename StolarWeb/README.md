# Ernad Tralješić - Stolar | Carpenter Website

Beautiful and professional carpenter website showcasing kitchen services by Ernad Tralješić. Features modern design with smooth animations, comprehensive kitchen gallery, transparent pricing, and professional contact system.

**✨ Now 100% Frontend-Only - No Backend Required!**

## 🏠 Features

- **Modern Design**: Clean, professional layout with carpenter-themed colors
- **Smooth Animations**: Beautiful fade-in effects and hover animations
- **Kitchen Gallery**: Categorized image gallery with filtering options
- **Transparent Pricing**: Clear pricing for mat and high gloss finishes per meter
- **Contact System**: Professional contact form (frontend-only)
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Static Hosting**: Deploy anywhere - GitHub Pages, Netlify, Vercel

## 🚀 Quick Start

1. **Download or Clone**
   ```bash
   # If downloading as ZIP, extract the files
   # If cloning from GitHub:
   git clone [your-repo-url]
   cd carpenter-website
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Visit `http://localhost:5173` to see your website

## 📁 Project Structure

```
carpenter-website/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Website pages (Homepage, Gallery, Pricing, Contact)
│   │   ├── data/           # Static data (kitchen types, gallery images)
│   │   ├── lib/            # Utilities and helpers
│   │   └── hooks/          # Custom React hooks
│   └── index.html
└── package.json           # Dependencies and scripts
```

## 🏗️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **UI Components**: Radix UI primitives
- **Styling**: Tailwind CSS with custom carpenter theme
- **Forms**: React Hook Form
- **Routing**: Wouter (lightweight routing)
- **Build Tool**: Vite
- **Animations**: Custom CSS animations

## 🎨 Customization

### Colors and Branding
Edit `client/src/index.css` to customize the color scheme:
```css
:root {
  --wood-brown: 28 25% 23%;
  --warm-gold: 38 45% 52%;
  --cream-white: 44 57% 96%;
}
```

### Content Updates
- **Kitchen Types**: Edit `server/storage.js` to update kitchen types and prices
- **Gallery Images**: Update gallery items in the same file
- **Contact Info**: Modify contact details in `client/src/components/Footer.tsx`

### Adding Real Images
Replace placeholder images by:
1. Adding image files to `attached_assets/` directory
2. Updating image URLs in `server/storage.js`
3. Using the `@assets/` import syntax in React components

## 📱 Pages

1. **Homepage** (`/`): Hero section, featured kitchens, gallery preview
2. **Gallery** (`/galerija`): Categorized kitchen images with filtering
3. **Pricing** (`/cijene`): Detailed pricing for different kitchen types
4. **Contact** (`/kontakt`): Contact form and business information

## 🔧 Development

### Adding New Kitchen Types
Edit `client/src/data/kitchens.ts` and add to the `kitchenTypes` array:
```typescript
{
  id: '5',
  name: 'Your Kitchen Type',
  description: 'Description here',
  matPricePerMeter: 400,
  glossPricePerMeter: 480,
  imageUrl: '/your-image.jpg'
}
```

### Adding Gallery Images
Add to the `galleryImages` array in `client/src/data/kitchens.ts`:
```typescript
{
  id: '7',
  title: 'Your Kitchen Title',
  description: 'Description here',
  imageUrl: '/your-gallery-image.jpg',
  category: 'modern' as const // modern, classic, rustic, luxury
}
```

## 🌐 Deployment

### GitHub Pages
1. Build your site: `npm run build`
2. Push your code to a GitHub repository
3. Go to repository Settings → Pages
4. Select source: Deploy from a branch, choose `main` branch, `/dist` folder
5. Your site will be available at `https://yourusername.github.io/repository-name`

### Other Static Hosting Platforms
This website works on any static hosting platform:
- **Vercel**: Connect your GitHub repo, auto-deploys
- **Netlify**: Drag & drop the `dist` folder after building
- **GitHub Pages**: As described above
- **Surge.sh**: Simple static hosting with CLI
- **Any web hosting**: Upload the `dist` folder contents

## 📞 Contact Information

Update the contact information in the footer and contact page:
- **Phone**: `client/src/components/Footer.tsx`
- **Email**: Same file as above
- **Address**: Same file as above
- **Business Hours**: `client/src/pages/Contact.tsx`

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.

## 🤝 Support

For questions or customization help, feel free to reach out!

---

**Built with ❤️ for Ernad Tralješić - Professional Carpenter**