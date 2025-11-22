# Alex Morgan Fitness - Portfolio Website

## Overview
A modern, professional single-page fitness portfolio website for a personal trainer/fitness coach. Built with pure HTML, CSS, and JavaScript - no frameworks or backend required. The site features interactive components, smooth animations, and a fully responsive design optimized for all devices.

## Project Structure
```
├── index.html          # Main HTML file with all 8 sections
├── styles.css          # Complete CSS with custom properties and responsive design
├── script.js           # JavaScript for interactive features
├── generate_images.py  # Python script to generate placeholder images
└── images/             # All placeholder images (18 total)
```

## Key Features
1. **Hero Section** - Full-width background with gradient overlay, dual CTAs, and social media links
2. **About Me** - Two-column layout with bio text and 2x2 certification badges grid
3. **Programs & Services** - 4 program cards with hover effects and image zoom
4. **Client Transformations** - Interactive before/after slider with draggable divider
5. **Blog/Tips** - Article cards that open in modal dialogs with full content
6. **Brand Collaborations** - Text-based brand display with hover effects
7. **Contact Section** - Gradient background with contact info and social links
8. **Mobile Navigation** - Hamburger menu with slide-in sheet from right
9. **Smooth Scrolling** - Anchor links scroll smoothly between sections
10. **Fade-in Animations** - Sections fade in on scroll using Intersection Observer

## Technologies Used
- **HTML5** - Semantic structure with proper accessibility
- **CSS3** - Custom properties (variables), Flexbox, Grid, animations
- **JavaScript (Vanilla)** - No frameworks, pure ES6+
- **Google Fonts** - Inter (body), Montserrat (headings)
- **Lucide Icons** - Icon library loaded via CDN
- **Python + Pillow** - For generating placeholder images

## Color Scheme
- **Primary**: `hsl(16, 85%, 45%)` - Vibrant orange/coral
- **Background**: `hsl(0, 0%, 100%)` - White
- **Foreground**: `hsl(0, 0%, 9%)` - Near black
- **Card**: `hsl(0, 0%, 98%)` - Off-white
- **Muted**: `hsl(0, 0%, 40%)` - Gray

## Typography
- **Body Text**: Inter (400, 500, 600, 700)
- **Headings**: Montserrat (400, 500, 600, 700, 800)

## Interactive Features
1. **Mobile Menu** - Slide-in sheet from right with backdrop overlay
2. **Transformation Slider** - Draggable divider to reveal before/after images
3. **Blog Modals** - Click to open full articles in modal dialogs
4. **Scroll Animations** - Fade-in effect as sections enter viewport
5. **Hover Effects** - Cards lift, images zoom, buttons brighten

## Responsive Breakpoints
- **Desktop**: 1280px max-width container
- **Tablet**: 1024px and below (2-column grids)
- **Mobile**: 768px and below (1-column stacked layout)

## Development
The website is served using Python's built-in HTTP server on port 5000:
```bash
python -m http.server 5000
```

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Recent Changes (Nov 22, 2025)
- Initial project setup with all 8 sections
- Implemented complete HTML structure with semantic elements
- Built comprehensive CSS with responsive design and CSS custom properties
- Added JavaScript for all interactive features
- Fixed transformation slider to use CSS custom properties for proper clip-path animation
- Generated 18 placeholder images using Python/Pillow
- Configured workflow to serve on port 5000
- All interactive features tested and verified working

## Notes
- All images are placeholders and can be replaced with real photos
- Social media links point to example URLs and should be updated
- Contact information is placeholder data
- No backend or database required - fully static site
- All assets load from CDN (fonts, icons) for optimal performance
