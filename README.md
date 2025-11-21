# APHEX Agency Website

Professional website development agency based in Gold Coast, Australia, working globally. Crafting high-performance websites that elevate your brand.

## 🚀 Live Site

**URL**: [https://aphex-agency.com](https://aphex-agency.com)

## 📋 About

APHEX Agency specializes in:
- Custom Website Development
- Web Application Development
- E-commerce Solutions
- UI/UX Design & Branding
- Website Redesign
- Maintenance & Support

## 🛠️ Technologies

This project is built with:

- **Vite** - Fast build tool and dev server
- **React 18** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Formspree** - Contact form handling
- **shadcn/ui** - Beautiful UI components

## 💻 Local Development

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/aphex-agency-website.git

# Navigate to project directory
cd aphex-agency-website

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
aphex-agency-website/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── CornerNav.tsx # Corner navigation
│   │   ├── FloatingNav.tsx # Floating navigation menu
│   │   └── ...
│   ├── pages/            # Page components
│   │   ├── Index.tsx     # Home page
│   │   ├── About.tsx     # About page
│   │   ├── Services.tsx  # Services page
│   │   ├── Contact.tsx   # Contact page
│   │   └── ThankYou.tsx  # Form success page
│   ├── lib/              # Utility functions
│   ├── hooks/            # Custom React hooks
│   ├── App.tsx           # Main app component
│   └── main.tsx          # App entry point
├── public/               # Static assets
└── index.html           # HTML template
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite configuration
5. Deploy!

### Environment Variables

No environment variables required. The contact form uses Formspree with endpoint configured in the code.

## 📧 Contact Form Setup

The contact form uses Formspree (free tier). Form submissions are sent to: `Tom@aphex-agency.com`

To update the form endpoint, edit `src/pages/Contact.tsx`:
```typescript
const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
```

## 🎨 Customization

### Update Contact Information

Edit these files:
- `src/pages/Contact.tsx` - Contact page details
- `src/pages/Index.tsx` - Home page contact section

### Update Branding

- Logo/Title: `src/components/CornerNav.tsx`
- Colors: `src/index.css` (CSS variables)
- Fonts: `index.html` (Google Fonts)

## 📱 Features

- ✅ Fully responsive design
- ✅ Dark theme aesthetic
- ✅ Smooth animations and transitions
- ✅ SEO optimized
- ✅ Contact form with validation
- ✅ Custom thank you page
- ✅ Fast loading with Vite
- ✅ TypeScript for type safety

## 📄 License

© 2024 APHEX Agency. All rights reserved.

## 📞 Contact

- **Email**: Tom@aphex-agency.com
- **Phone**: +61 421 801 800
- **Location**: Gold Coast, Australia
- **Website**: https://aphex-agency.com

---

Built with ❤️ by APHEX Agency
