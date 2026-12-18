<div align="center">

# Iure Castro — Personal Portfolio

### Senior Full Stack Web Developer · London, UK

[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

[![Live Site](https://img.shields.io/badge/Live_Site-iure.uk-149ddd?style=for-the-badge&logo=google-chrome&logoColor=white)](https://iure.uk)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/iurecastro/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iurecastro)

A modern, fully responsive personal portfolio built with **React 18**, **Bootstrap 5**, and **Vite**. Features dark mode, animated sections, filterable portfolio gallery, and an integrated contact system.

</div>

---

## 📸 Preview

> **Live Demo:** [https://iure.uk](https://iure.uk)

*(Note: Add screenshots to `docs/screenshots/light-mode.png` and `docs/screenshots/dark-mode.png` to display the preview table below)*

| Light Mode | Dark Mode |
|:---:|:---:|
| ![Light](docs/screenshots/light-mode.png) | ![Dark](docs/screenshots/dark-mode.png) |

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌙 **Dark Mode** | Toggle between light and dark themes with system preference detection and `localStorage` persistence |
| 📱 **Fully Responsive** | Mobile-first layout optimized for all screen sizes (320px – 2560px) |
| 🎨 **Modern UI/UX** | Clean design with smooth animations, hover effects, and gradient accents |
| 🗂 **Filterable Portfolio** | Dynamic project gallery with category filters (Portals, E-commerce, Websites, Intranet) |
| 🔍 **Project Details** | Modal popups with full project descriptions and live links |
| 📬 **Contact Form** | Controlled React form with validation, loading states, and toast notifications |
| 🗺 **Interactive Map** | Google Maps embed with custom overlay card showing London location |
| ⚡ **Fast Performance** | Built with Vite for instant HMR and optimized production bundles |
| ♿ **Accessible** | Semantic HTML, ARIA labels, keyboard navigation, and screen reader support |
| 🔤 **Multi-Language Ready** | Content structured in English, ready for i18n integration |

---

## 🛠️ Tech Stack

### Core

| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.x | UI library with component-based architecture |
| **Vite** | 5.x | Build tool and development server |
| **Bootstrap** | 5.3.x | CSS framework for layout and components |
| **React Bootstrap** | 2.x | Bootstrap components as React components |

### Icons & Styling

| Library | Purpose |
|---|---|
| **Boxicons** | Primary icon set (UI elements, tech brands) |
| **Bootstrap Icons** | Supplementary icons (social links, navigation) |
| **Font Awesome** | Brand icons (Laravel, Cloudflare, Symfony) |
| **CSS Custom Properties** | Theme variables for light/dark mode switching |

### Utilities

| Library | Purpose |
|---|---|
| **React Router** | Client-side navigation (if multi-page) |
| **React Helmet Async** | SEO meta tags management |
| **AOS (Animate On Scroll)** | Scroll-triggered animations |

---

## 📁 Project Structure

```text
iure-castro-react/
├── public/
│   ├── assets/
│   │   ├── img/
│   │   │   ├── me.avif                          # Profile photo
│   │   │   ├── favicon.png                      # Favicon
│   │   │   └── portfolio/                       # Project screenshots
│   │   │       ├── portalTransparenciaSmall.avif
│   │   │       ├── cnmpSmall.avif
│   │   │       ├── techPlusSmall.avif
│   │   │       └── ...                          # All project images
│   │   └── vendor/
│   │       └── fonts/                           # Custom fonts (if needed)
│   └── index.html                               # HTML entry point
│
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx                       # Fixed navigation bar
│   │   │   ├── Header.css
│   │   │   └── README.md
│   │   ├── DarkModeToggle/
│   │   │   ├── DarkModeToggle.jsx               # Theme switch button
│   │   │   ├── DarkModeToggle.css
│   │   │   └── README.md
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       ├── Footer.css
│   │       └── README.md
│   │
│   ├── sections/
│   │   ├── About/
│   │   │   ├── About.jsx                        # Bio, stats, skills pills
│   │   │   ├── About.css
│   │   │   └── README.md
│   │   ├── Resume/
│   │   │   ├── Resume.jsx                       # Experience, education, certifications
│   │   │   ├── Certifications.jsx               # Accordion-style certification list
│   │   │   ├── Resume.css
│   │   │   └── README.md
│   │   ├── Portfolio/
│   │   │   ├── Portfolio.jsx                    # Filterable project gallery + modal
│   │   │   ├── Portfolio.css
│   │   │   └── README.md
│   │   ├── Interests/
│   │   │   ├── Interests.jsx                    # Tech stack icon grid
│   │   │   ├── Interests.css
│   │   │   └── README.md
│   │   └── Contact/
│   │       ├── Contact.jsx                      # Form + map + info cards
│   │       ├── Contact.css
│   │       └── README.md
│   │
│   ├── contexts/
│   │   ├── ThemeContext.jsx                     # Dark mode state management
│   │   └── README.md
│   │
│   ├── hooks/
│   │   ├── useDarkMode.js                       # Custom hook for theme access
│   │   └── README.md
│   │
│   ├── utils/
│   │   ├── data.js                              # Personal info, skills, portfolio items
│   │   ├── resumeData.js                        # Experience, education, certifications
│   │   └── README.md
│   │
│   ├── styles/
│   │   ├── global.css                           # Global resets and utilities
│   │   ├── variables.css                        # CSS custom properties (light/dark)
│   │   └── README.md
│   │
│   ├── App.jsx                                  # Main app component
│   ├── App.css
│   ├── main.jsx                                 # React entry point
│   └── index.css                                # Global imports (Bootstrap + icons)
│
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.0
- **npm** ≥ 9.0 (or **yarn** / **pnpm**)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/iurecastro/iure-castro-react.git
cd iure-castro-react

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The site will be available at `http://localhost:5173`.

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview the build locally
npm run preview
```

---

## 🎨 Customization

### Changing Colors
Edit `src/styles/variables.css` to customise the color palette:

```css
:root {
  --primary-color: #149ddd;     /* Main accent color */
  --secondary-color: #0e2c44;   /* Dark blue for headers */
  --bg-color: #ffffff;          /* Light mode background */
  --text-color: #272829;        /* Main text color */
  --card-bg: #f5f5f5;           /* Card backgrounds */
}

[data-theme="dark"] {
  --bg-color: #1a1a1a;          /* Dark mode background */
  --text-color: #e4e6ed;        /* Light text for dark mode */
  --card-bg: #2a2a2a;           /* Dark card backgrounds */
}
```

### Adding Portfolio Projects
Edit `src/utils/data.js` and add new entries to the `portfolioItems` array:

```javascript
{
  id: 18,
  title: 'New Project Name',
  category: 'websites',  // portals | websites | ecommerce | prototype | intranet
  image: 'projectSmall.avif',
  fullImage: 'project.avif',
  link: 'https://example.com',
  description: 'Project description here.'
}
```

Then add the corresponding images to `public/assets/img/portfolio/`.

### Updating Resume Data
Edit `src/utils/resumeData.js` to update:
- `experience` — job history
- `education` — academic background
- `certifications` — licenses and courses
- `volunteering` — community work

---

## 📦 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Deploy to GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

# Build and deploy
npm run build
npm run deploy
```

---

## 📊 Lighthouse Scores

| Category | Score |
|---|---|
| Performance | 🟢 95+ |
| Accessibility | 🟢 95+ |
| Best Practices | 🟢 100 |
| SEO | 🟢 95+ |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the MIT License.

---


👤 Author

Iure Castro
• 🌐 Website: iure.uk
• 💼 LinkedIn: @iurecastro
• 🐙 GitHub: @iurecastro
• 📧 Email: contact@iure.uk
• 📍 Location: London, United Kingdom

🙏 Acknowledgments

• React — UI library
• Bootstrap — CSS framework
• Vite — Build tool
• Boxicons — Icon library
• Feather Icons — Inspiration for clean design
• AOS — Scroll animations
⭐ If you liked this project, consider giving it a star!
Made with ❤️ by Iure Castro · London, UK