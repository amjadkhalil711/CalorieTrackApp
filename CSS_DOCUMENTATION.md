# CalorieTrack CSS Documentation

## Overview

This document describes the modern, premium CSS styling framework for CalorieTrack web version. The `css/styles.css` file delivers a responsive, accessible, and visually stunning user interface with glassmorphism design patterns, RTL support, and Arabic typography.

## Features

### 1. **CSS Variables & Color Tokens**

A comprehensive set of CSS custom properties for consistent theming:

- **Primary Colors**: Purple theme (#6A1B9A) with light and dark variants
- **Accent Colors**: Cyan theme (#00BCD4) for highlights
- **Status Colors**: Green (success), Yellow (warning), Red (danger)
- **Glassmorphism**: Semi-transparent white backgrounds with backdrop filters
- **Spacing System**: xs, sm, md, lg, xl, 2xl (0.5rem - 4rem)
- **Border Radius**: sm, md, lg, xl (0.5rem - 2rem)
- **Shadows**: sm, md, lg, xl with varying opacity
- **Transitions**: fast (150ms), normal (300ms), slow (500ms)
- **Typography Scale**: xs to 4xl (0.75rem - 2.25rem)

### 2. **RTL Typography & Arabic Web Fonts**

- **Direction**: Full RTL support with `direction: rtl`
- **Fonts**: 
  - Cairo (300, 400, 600, 700 weights)
  - Tajawal (300, 400, 500, 700 weights)
  - Fallback to system fonts
- **Text Alignment**: Right-aligned by default
- **Language**: `lang="ar"` support
- **Letter Spacing**: Optimized for Arabic script readability

### 3. **Gradient Hero Background**

```css
.hero {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
}
```

Features:
- 135-degree gradient from primary to light purple
- Animated background pattern with moving circles
- White text shadow for contrast
- Responsive padding that adapts to screen size

### 4. **Glassmorphism Landmark Cards**

The `.card` class implements modern glassmorphism design:

```css
.card {
  background: var(--glass-background); /* rgba(255, 255, 255, 0.1) */
  backdrop-filter: blur(10px);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
}
```

**Hover Effects**:
- Background opacity increases
- Border color changes to accent
- Smooth Y-axis translation (translateY -8px)
- Enhanced box shadow with accent color tint

**Variants**:
- `.card.white-background`: Solid white card for content sections

### 5. **Animated Hover States**

Multiple animation patterns throughout:

- **Ripple Effect**: Circular expanding overlay on button hover
- **Entrance Animations**: 
  - `fadeInUp`: Fade in with upward movement
  - `slideInDown`: Top entrance for hero
  - `slideInLeft`: Left entrance for list items
  - `moveBackground`: Continuous parallax background movement

**Staggered Animations**:
Cards have cascading entrance delays for visual depth.

```css
.card:nth-child(1) { animation-delay: 0.1s; }
.card:nth-child(2) { animation-delay: 0.2s; }
/* ... and so on */
```

### 6. **Responsive Grid Layout**

**Mobile (≤480px)**: Single column stacked layout
```css
.app-container {
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
}
```

**Tablet (481px - 1023px)**: Two-column grid
```css
.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}
```

**Desktop (1024px+)**: Sidebar navigation + content
```css
.app-container {
  grid-template-columns: 280px 1fr;
  max-width: 1400px;
  margin: 0 auto;
}
```

### 7. **Navigation Styling**

**Sidebar Navigation**:
- Sticky positioning on desktop
- Stacked vertical layout on mobile
- Glassmorphism styling with hover effects
- Active state indicator

**Desktop Sticky Behavior**:
```css
@media (min-width: 1024px) {
  .sidebar {
    position: sticky;
    top: var(--spacing-xl);
    height: fit-content;
  }
}
```

### 8. **Form Elements**

Fully styled inputs with:
- RTL text alignment
- Hover state with accent border
- Focus state with primary color
- Placeholder styling
- Responsive width (full-width on mobile)
- Smooth transitions on all interactions

```css
.form-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(106, 27, 154, 0.1);
}
```

### 9. **Button Variants**

**Primary Button** (`.btn-primary`):
- Gradient background (primary to light)
- Hover: Translate up with enhanced shadow
- Active: Minimal translation

**Secondary Button** (`.btn-secondary`):
- Glassmorphic with accent border
- Hover: Solid accent background
- Scale animation on hover

**Success Button** (`.btn-success`):
- Green background
- Perfect for delete/confirm actions

**Danger Button** (`.btn-danger`):
- Red background
- For destructive actions

**Sizes**: `.btn-sm` (small), `.btn-lg` (large), `.btn-block` (full width)

### 10. **Modal Styling - Mobile Optimized**

**Mobile View** (bottom sheet):
```css
.modal-overlay {
  align-items: flex-end;
}
.modal-content {
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  max-height: 90vh;
}
```

**Desktop View** (centered):
```css
@media (min-width: 768px) {
  .modal-overlay {
    align-items: center;
  }
  .modal-content {
    width: 90%;
    max-width: 600px;
    border-radius: var(--radius-xl);
  }
}
```

Features:
- Dark gradient background
- Slide-up entrance animation
- Close button with rotate effect on hover
- Header with underline
- Scrollable body with footer actions
- Backdrop blur overlay

### 11. **Progress Bar Styling**

Color-coded progress indicator:
- Background: Semi-transparent with accent border
- Fill: Gradient with glow effect
- Status classes: `.progress-success`, `.progress-warning`, `.progress-danger`
- Smooth width transitions

### 12. **List Items & Cards**

Reusable list item styling:
- Flex layout with content and value
- Hover effect with background tint
- Slide-in entrance animation
- Border-bottom separator
- Subtitle support

### 13. **Print-Safe Defaults**

Comprehensive print styles for ink-friendly output:

```css
@media print {
  body {
    background: var(--color-white);
  }
  
  .card {
    page-break-inside: avoid;
    background: var(--color-white);
    border: 1px solid var(--color-gray-light);
    box-shadow: none;
  }
  
  .btn, .modal-overlay, .sidebar {
    display: none !important;
  }
}
```

**Features**:
- White background for ink savings
- Removed shadows and decorative effects
- Hidden buttons and modals
- Optimized text colors for print
- Page break prevention for cards

### 14. **Responsive Breakpoints**

Three-tier responsive system:

**Mobile (≤480px)**:
- Larger spacing adjustments
- Smaller font sizes
- Full-width inputs
- Stacked form rows
- Bottom-aligned list items

**Tablet (481px - 1023px)**:
- Two-column grid layouts
- Maintained spacing

**Desktop (1024px+)**:
- Three-column grids
- Sidebar navigation
- Maximum width constraints (1400px)
- Enhanced whitespace

### 15. **Accessibility Features**

**ARIA Support**:
- Semantic HTML with proper roles
- ARIA labels for form inputs
- Descriptive button labels

**Focus States**:
```css
.btn:focus-visible,
.form-input:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 2px;
}
```

**Reduced Motion**:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

**High Contrast Mode**:
Enhanced border widths and colors for users with contrast preferences.

### 16. **Utility Classes**

Quick-use styling classes:

**Text Alignment**:
- `.text-center`, `.text-right`, `.text-left`

**Font Weight**:
- `.font-bold` (700)
- `.font-semibold` (600)
- `.font-normal` (400)

**Spacing**:
- `.mt-1` to `.mt-4` (margin-top)
- `.mb-1` to `.mb-4` (margin-bottom)
- `.p-1` to `.p-4` (padding)

**Visibility**:
- `.hidden` (display: none)
- `.visible` (display: block)

**Opacity**:
- `.opacity-50` (0.5)
- `.opacity-75` (0.75)

### 17. **Dark Mode Support**

Automatic dark mode detection and styling:

```css
@media (prefers-color-scheme: dark) {
  body {
    color: rgba(255, 255, 255, 0.87);
  }
  
  .card.white-background {
    background: rgba(255, 255, 255, 0.05);
  }
}
```

### 18. **Additional Animations**

**Loading State** (`.loading`):
- Pulse animation for loading indicators

**Spinner** (`.spinner`):
- CSS-only animated spinner with rotating border

## File Structure

```
/home/engine/project/
├── css/
│   └── styles.css (1108 lines)
├── index.html
└── ...other project files
```

## Usage

### In HTML

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <link rel="stylesheet" href="./css/styles.css">
</head>
<body>
  <div class="app-container">
    <aside class="sidebar">
      <!-- Navigation -->
    </aside>
    <main>
      <!-- Content -->
    </main>
  </div>
</body>
</html>
```

### CSS Variables in Custom Styles

```css
.custom-element {
  background: var(--color-primary);
  padding: var(--spacing-lg);
  border-radius: var(--radius-md);
  transition: all var(--transition-normal);
}
```

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Android Chrome 88+)

Graceful degradation for:
- CSS Variables
- Backdrop filter (blurred glass effect)
- CSS Grid
- CSS Transforms & Animations

## Performance Considerations

1. **CSS Variables**: Used for theming, minimal runtime overhead
2. **Backdrop Filter**: Hardware-accelerated on supported browsers
3. **GPU Acceleration**: Transforms and animations use `will-change` implicitly
4. **Print Optimization**: Removes decorative elements for print to reduce file size

## Testing Across Breakpoints

### Mobile (≤480px)
- Single column layout
- Touch-friendly button sizes
- Bottom-aligned modals
- Stacked navigation

### Tablet (768px)
- Two-column grid for related items
- Optimized spacing
- Bottom-sheet modals (transitioning to centered)

### Desktop (1024px+)
- Sidebar navigation with sticky positioning
- Multi-column grids
- Centered, contained modals
- Maximum content width (1400px)

## Customization

### Change Primary Color

```css
:root {
  --color-primary: #YourColor;
  --color-primary-light: #LighterShade;
  --color-primary-dark: #DarkerShade;
}
```

### Adjust Spacing

```css
:root {
  --spacing-md: 2rem; /* Default: 1.5rem */
}
```

### Modify Animations

```css
:root {
  --transition-normal: 500ms ease-in-out; /* Default: 300ms */
}
```

## Maintenance

The stylesheet is organized into logical sections with clear comments:
1. CSS Variables & Color Tokens
2. RTL & Typography
3. HTML Structure - Responsive Grid
4. Hero Section
5. Glassmorphism Cards
6. Responsive Grid System
7. Navigation
8. Form Elements
9. Buttons
10. List Items & Cards
11. Progress Bar
12. Modal
13. Alerts & Messages
14. Responsive Breakpoints
15. Scroll Behavior
16. Print Styles
17. Utility Classes
18. Accessibility
19. Dark Mode Support
20. Loading & Animation States
21. Responsive Images

Each section is clearly marked and can be easily located and modified.

---

**Last Updated**: December 2024
**Version**: 1.0.0
**Compatibility**: CalorieTrack React Native Web
