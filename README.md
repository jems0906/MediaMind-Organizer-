# MediaMind Organizer

> **🎯 Smart Media Organization Frontend Application**  
> React-based UI for organizing local media with smart playlist generation

![MediaMind Organizer](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-06B6D4?logo=tailwindcss)

## ✨ Features

### 🎨 **Frontend Capabilities**
- **Modern React UI**: Professional, responsive interface
- **Smart Navigation**: Intuitive sidebar and header components  
- **Media Browser**: Grid and list view for media items
- **Playlist Management**: Create and organize collections
- **Tag System**: Custom labeling and organization
- **Settings Panel**: Configurable preferences
- **Accessibility**: WCAG compliant, keyboard navigation
- **Cross-browser**: Safari, Chrome, Firefox, Edge support

### 🛠️ **Technology Stack**
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **State Management**: Context API, React Query
- **UI Components**: Custom design system
- **Build Tool**: Create React App
- **Development**: Hot reload, TypeScript checking

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone and setup
git clone <repository-url>
cd "MediaMind Organizer"
cd client && npm install

# Start development server
npm start
```

**Access**: http://localhost:3000

### Production Build
```bash
# Create optimized build
npm run build

# Preview production build  
npx serve -s build
```

## 📁 Project Structure

```
client/
├── public/             # Static assets & HTML
├── src/
│   ├── components/     # Reusable React components
│   │   ├── layout/     # Header, Sidebar, Layout
│   │   └── media/      # Media-specific components
│   ├── contexts/       # State management contexts
│   │   ├── MediaContext.tsx
│   │   ├── PlaylistContext.tsx
│   │   └── TagContext.tsx
│   ├── pages/          # Route components
│   │   ├── Dashboard.tsx
│   │   ├── MediaBrowser.tsx
│   │   ├── Playlists.tsx
│   │   └── Settings.tsx
│   ├── services/       # API communication
│   ├── types/          # TypeScript definitions
│   └── index.css       # Tailwind styles
└── package.json        # Dependencies & scripts
```

## 🌐 Deployment

### Railway (Recommended)
```bash
# Install Railway CLI
npm install -g @railway/cli

# Deploy frontend
railway login
railway link
railway up
```

### Alternative Platforms
- **Vercel**: `npx vercel`
- **Netlify**: Drag & drop `build` folder
- **GitHub Pages**: Enable in repository settings

## 🎯 Key Components

- **Layout System**: Header, Sidebar, responsive containers
- **Media Management**: Browser, cards, grid layouts
- **Playlist Features**: Creation, management, smart generation
- **Tagging System**: Tag manager, selector, filtering

## 🔧 Development

### Available Scripts
```bash
npm start          # Development server
npm run build      # Production build  
npm test          # Run tests
npm run lint      # Code linting
```

### VS Code Integration
- Tailwind CSS IntelliSense configured
- TypeScript strict mode enabled  
- Custom workspace settings

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

MIT License - see LICENSE file for details.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**