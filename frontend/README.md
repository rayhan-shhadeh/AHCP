# AHPC Frontend - Association for Happiness of the Palestinian Child

A modern, bilingual (Arabic/English) Next.js website for a non-profit organization supporting orphan children in Palestine.

## Features

- 🌐 **Bilingual Support**: Full Arabic and English support with RTL layout for Arabic
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- 🎨 **Modern Design**: Professional NGO aesthetic with trust-building colors
- 🎥 **Hero Video Section**: Engaging homepage with video background
- 📰 **Dynamic Content**: Activities and News powered by Strapi CMS
- 💰 **PayPal Integration**: Easy donation system
- ⚡ **SEO Optimized**: Built-in SEO best practices
- ♿ **Accessible**: WCAG accessibility standards

## Tech Stack

- **Frontend Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Internationalization**: next-intl
- **Backend CMS**: Strapi v5
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## Project Structure

```
frontend/
├── app/
│   ├── [locale]/           # Localized routes
│   │   ├── about/          # About page
│   │   ├── activities/     # Activities pages
│   │   ├── contact/        # Contact page
│   │   ├── donate/         # Donation page
│   │   ├── news/           # News pages
│   │   ├── layout.tsx      # Locale-specific layout
│   │   └── page.tsx        # Homepage
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/             # Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── ActivityCard.tsx
│   ├── NewsCard.tsx
│   └── ...
├── i18n/                   # Internationalization config
│   ├── routing.ts
│   └── request.ts
├── lib/                    # Utilities
│   └── strapi.ts          # Strapi API client
├── messages/              # Translation files
│   ├── ar.json            # Arabic translations
│   └── en.json            # English translations
├── public/                # Static assets
│   └── logo.png
└── middleware.ts          # Next.js middleware for i18n

```

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Strapi backend running (see parent directory)

### Installation

1. **Install dependencies:**

```bash
cd frontend
npm install
```

2. **Configure environment variables:**

Create a `.env.local` file (or use the existing one):

```env
# Strapi API
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=

# PayPal (optional for donations)
NEXT_PUBLIC_PAYPAL_DONATE_BUTTON_ID=your_paypal_button_id
```

3. **Add media assets:**

Place the following files in the `public/` directory:
- `logo.png` - Organization logo (already added)
- `hero-video.mp4` - Hero section background video
- `hero-poster.jpg` - Video poster/fallback image
- `placeholder.jpg` - Placeholder for missing images

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The default language is Arabic. To view in English, visit [http://localhost:3000/en](http://localhost:3000/en).

### Building for Production

```bash
npm run build
npm start
```

## Strapi Backend Setup

Ensure your Strapi backend is running and has:

1. **Content Types:**
   - Activities (with title, description, date, images)
   - Articles (with title, content, date, images)

2. **Permissions:**
   - Public read access to Activities and Articles
   - Images populate permission enabled

3. **CORS Configuration:**
   Add your frontend URL to allowed origins in `config/middlewares.js`

## Deployment

### Deploy to Vercel

1. **Push to GitHub:**

```bash
git add .
git commit -m "Initial frontend commit"
git push
```

2. **Deploy on Vercel:**

- Visit [vercel.com](https://vercel.com)
- Import your repository
- Set root directory to `frontend`
- Add environment variables:
  - `NEXT_PUBLIC_STRAPI_URL` - Your production Strapi URL
  - `NEXT_PUBLIC_STRAPI_API_TOKEN` (if needed)
  - `NEXT_PUBLIC_PAYPAL_DONATE_BUTTON_ID`
- Deploy!

### Environment Variables for Production

```env
NEXT_PUBLIC_STRAPI_URL=https://your-strapi-backend.com
NEXT_PUBLIC_STRAPI_API_TOKEN=your_token_if_needed
NEXT_PUBLIC_PAYPAL_DONATE_BUTTON_ID=your_paypal_button_id
```

## PayPal Donation Setup

1. Visit [PayPal Donate Button](https://www.paypal.com/donate/buttons)
2. Create a donation button
3. Copy the button ID
4. Add it to your `.env.local` file as `NEXT_PUBLIC_PAYPAL_DONATE_BUTTON_ID`

## Adding Content

### Activities

1. Go to Strapi admin panel (http://localhost:1337/admin)
2. Navigate to Content Manager > Activities
3. Click "Create new entry"
4. Fill in:
   - Title (required)
   - Description (rich text, required)
   - Date (required)
   - Images (multiple uploads)
5. Save and Publish

### News/Articles

1. Go to Strapi admin panel
2. Navigate to Content Manager > Articles
3. Click "Create new entry"
4. Fill in:
   - Title (required)
   - Content (rich text, required)
   - Date
   - Image (single upload)
5. Save and Publish

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: { ... },    // Main brand color (green)
  secondary: { ... },  // Accent color (purple)
  trust: { ... },      // Trust color (blue)
}
```

### Translations

Edit `messages/ar.json` and `messages/en.json` to update translations.

### Content

All text content can be updated through:
1. Strapi CMS (for activities and news)
2. Translation files (for UI labels)

## Organization Information

**جمعية إسعاد الطفل الفلسطيني (AHPC)**
- Location: مخيم عسكر القديم - بجانب مدرسة قرطبة الثانوية للبنات، نابلس، فلسطين
- Phone: +970 599 116 582, +970 923 19 9816
- Email: isaadtefelfalastini@gmail.com
- Website: www.isaadtefelfalastini.com
- Facebook: facebook.com/share/1Agb8p5Xji

## Support

For issues or questions, please contact the development team or create an issue in the repository.

## License

This project is proprietary software for the Association for Happiness of the Palestinian Child (AHPC).
