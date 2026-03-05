# Meghana C N - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS featuring smooth animations optimized for both desktop and mobile devices.

## 🚀 Features

- **Modern Design**: Clean, professional layout with gradient backgrounds and card-based components
- **Smooth Animations**: Optimized animations using Framer Motion that work smoothly on mobile devices
- **Responsive Layout**: Perfectly adapted for desktop, tablet, and mobile devices
- **TypeScript**: Fully typed for better development experience and code reliability
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Fast Performance**: Optimized build process with code splitting and lazy loading

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons, Simple Icons
- **Build Tool**: Vite
- **Deployment**: Vercel (configured)

## 📁 Project Structure

```text
meg-portfolio/
├── public/
│   ├── favicon.svg
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── vercel.json
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

## 🎯 Sections

1. **Hero**: Eye-catching landing section with contact information
2. **About**: Personal introduction and key strengths
3. **Education**: Academic background and achievements
4. **Experience**: Professional internships and work experience
5. **Projects**: Showcase of major projects with technologies used
6. **Skills**: Technical and professional skills with progress indicators
7. **Certifications**: Professional certifications and achievements
8. **Contact**: Contact form and social media links

## 🚀 Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm run dev
   ```

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Preview production build:**

   ```bash
   npm run preview
   ```

## 🌐 Deployment to Vercel

This project is optimized for Vercel deployment with the included `vercel.json` configuration.

### Deploy with Vercel CLI

1. **Install Vercel CLI:**

   ```bash
   npm i -g vercel
   ```

2. **Deploy:**

   ```bash
   vercel
   ```

### Deploy with GitHub

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel will automatically detect the settings and deploy

### Environment Variables (if needed)

If you add any environment variables, create a `.env.local` file:

```bash
VITE_API_URL=your_api_url
VITE_EMAIL_SERVICE=your_email_service
```

## 📱 Mobile Optimization

The portfolio is specifically optimized for mobile performance:

- **Fast Animations**: Reduced animation duration for mobile devices
- **Touch Interactions**: Smooth touch handling and gestures
- **Responsive Images**: Optimized image loading and sizing
- **Minimal JavaScript**: Efficient code splitting and lazy loading
- **Accessibility**: Full keyboard navigation and screen reader support

## 🎨 Customization

### Colors

Modify the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Content

Update portfolio content in `src/data/portfolio.ts`

### Animations

Customize animations in individual components using Framer Motion

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint**: < 1.5s
- **Cumulative Layout Shift**: < 0.1
- **Mobile Page Speed**: 90+

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Type checking
npx tsc --noEmit
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📧 Contact

### Meghana C N

- Email: [meghanaa2109@gmail.com](mailto:meghanaa2109@gmail.com)
- Phone: 9632757457
- LinkedIn: [linkedin.com/in/meghanacn](https://www.linkedin.com/in/meghanacn/)
- Location: Bangalore, India

---

Built with ❤️ and ☕ by Meghana C N
