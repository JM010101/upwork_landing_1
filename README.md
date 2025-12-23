# TasqGrid Landing Pages

Two professional landing pages for TasqGrid, an operations continuity platform for small businesses.

## Pages

### 1. Coming Soon Page (`coming-soon.html`)
A pre-launch landing page featuring:
- Eye-catching "Coming Soon" badge
- Compelling value proposition
- Key benefits overview
- Email sign-up form with validation
- Success message after submission
- Mobile-responsive design

### 2. Go Live Page (`go-live.html`)
A launch announcement page featuring:
- "We're Live!" announcement badge
- Hero section with dashboard preview
- Comprehensive features section
- "How It Works" step-by-step guide
- Benefits showcase
- Call-to-action sections
- Full navigation and footer

## Features

- **Modern Design**: Clean, professional UI with gradient accents
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Conversion-Focused**: Strategic CTAs and trust indicators
- **Accessible**: Semantic HTML and proper contrast ratios
- **Fast Loading**: Optimized CSS and minimal JavaScript
- **Form Validation**: Client-side email validation with error handling

## File Structure

```
├── coming-soon.html    # Pre-launch landing page
├── go-live.html        # Launch announcement page
├── styles.css          # Shared stylesheet
├── script.js           # Form handling and interactions
└── README.md           # This file
```

## Setup

1. Open `coming-soon.html` or `go-live.html` in a web browser
2. For production, update the form submission endpoint in `script.js` (line 60-70)
3. Customize colors, fonts, or content as needed

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563EB;
    --secondary-color: #10B981;
    /* ... */
}
```

### Form Submission
Update the `submitEmail()` function in `script.js` to connect to your backend API.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The email form currently uses a simulated API call. Replace with your actual endpoint.
- All images/icons are SVG-based for scalability.
- Fonts are loaded from Google Fonts (Inter).

