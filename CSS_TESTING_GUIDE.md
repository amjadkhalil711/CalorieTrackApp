# CSS Testing Guide - Responsive Breakpoints

## Overview

This guide provides comprehensive testing procedures for the CalorieTrack web UI across all supported device sizes and breakpoints, as defined in `css/styles.css`.

## Breakpoint Specifications

### 1. Mobile (≤480px)
**Target Devices**: iPhone SE, iPhone 12 Mini, Galaxy S10
**Resolution**: 320px - 480px width

#### Layout Changes
- Single-column stacked layout
- Navigation items displayed inline or wrapped
- Sidebar converted to stacked items
- Full-width content containers
- Touch-friendly button sizes (44px minimum height)
- Bottom-sheet modals that fill 90% of viewport height

#### Typography Adjustments
- Hero h1: 1.875rem (smaller from 2.25rem)
- Font sizes reduced across all levels
- Maintained 1.6 line-height for readability

#### Spacing Adjustments
- Padding reduced: `--spacing-lg: 1.5rem` (default 2rem)
- Margin adjustments for tighter layout
- Gap between grid items reduced

#### Testing Checklist
- [ ] Header text is legible and doesn't overflow
- [ ] Input fields have adequate touch targets (minimum 44px height)
- [ ] Buttons don't overlap on single column
- [ ] Modal opens in bottom-sheet format
- [ ] Form rows stack vertically
- [ ] List items maintain readability
- [ ] Progress bar displays correctly
- [ ] Delete buttons are accessible without overflow
- [ ] Sidebar navigation displays as stacked items
- [ ] Hero background image renders without distortion
- [ ] No horizontal scrolling required
- [ ] Text alignment is correct (RTL)

### 2. Tablet (481px - 1023px)
**Target Devices**: iPad Mini, iPad (7th gen), Galaxy Tab S6 Lite
**Resolution**: 481px - 1023px width

#### Layout Changes
- Two-column grid layout for related items
- Grid template: `grid-template-columns: repeat(2, 1fr)`
- Form rows displayed side-by-side
- Sidebar remains stacked on mobile
- Modals transition to centered position at upper end of range

#### Typography Adjustments
- Standard font sizes applied
- Heading sizes adjusted appropriately
- List item content readable with margins

#### Testing Checklist
- [ ] Two-column grid displays correctly
- [ ] Grid gap is consistent (24px)
- [ ] Form rows align properly in two columns
- [ ] Modal transitions to centered view at 768px
- [ ] Sidebar content displayed appropriately
- [ ] Hero section spans full width properly
- [ ] Cards don't appear too narrow
- [ ] List items have adequate spacing
- [ ] Navigation items properly sized
- [ ] Progress bar fills appropriately
- [ ] Font sizes are readable without zooming
- [ ] RTL layout is maintained

### 3. Desktop (1024px+)
**Target Devices**: Desktop monitors (1920x1080+), iPad Pro
**Resolution**: 1024px and above

#### Layout Changes
- Grid template: `grid-template-columns: 280px 1fr`
- Sidebar becomes sticky navigation
- Sticky positioning with `top: var(--spacing-xl)`
- Content main area with 1fr growth
- Maximum width constraint: 1400px
- Centered content with auto margins

#### Layout Details
- Sidebar width: 280px (fixed)
- Gap between sidebar and main: 3rem
- Main content full width
- Container centered with max-width

#### Testing Checklist
- [ ] Sidebar sticky position works on scroll
- [ ] Sidebar navigation items are clickable
- [ ] Content area doesn't overlap sidebar
- [ ] Maximum width constraint applied (1400px)
- [ ] Container centered with margins
- [ ] Three-column grid displays correctly
- [ ] Hero section spans proper width
- [ ] Modal centered on screen
- [ ] Modal max-width is 600px
- [ ] Enhanced whitespace looks premium
- [ ] All cards display with glassmorphism effect
- [ ] Hover animations execute smoothly
- [ ] Active navigation state is clear

## Feature Testing

### 1. Glassmorphism Cards

**Test Procedure**:
1. Open the application
2. Observe cards on all breakpoints
3. Test hover effects

**Desktop Verification**:
- Background: `rgba(255, 255, 255, 0.1)` semi-transparent
- Border: `rgba(255, 255, 255, 0.2)` semi-transparent
- Backdrop-filter: `blur(10px)` applied
- Hover: Background increases opacity to ~0.15
- Hover: Border color changes to `--color-accent` (#00BCD4)
- Hover: Y-axis translation of -8px
- Hover: Box shadow includes accent color tint

**Mobile Verification**:
- Semi-transparent background maintained
- Blur effect applied
- Hover effects work on touch devices
- Padding reduced appropriately

### 2. Gradient Hero Background

**Test Procedure**:
1. Observe hero section on all devices
2. Check gradient direction
3. Verify animated background pattern

**Verification Points**:
- Gradient direction: 135 degrees
- Colors: Primary (#6A1B9A) to Light Purple (#9C27B0)
- Animated background dots moving
- Text contrast is sufficient
- Hero height responsive to viewport
- Animation duration: 20s continuous
- Text shadow visible for contrast

### 3. Responsive Grid

**Mobile Testing (≤480px)**:
```
[Single Column]
[Card 1]
[Card 2]
[Card 3]
```

**Tablet Testing (481px - 1023px)**:
```
[Card 1] [Card 2]
[Card 3] [Card 4]
```

**Desktop Testing (1024px+)**:
```
[Sidebar] [Card 1] [Card 2] [Card 3]
          [Card 4] [Card 5] [Card 6]
```

### 4. Navigation Styling

**Sidebar (Desktop)**:
- Position: `sticky`
- Top: 3rem offset
- Width: 280px
- Glassmorphic styling
- Hover: Background lightens, border becomes accent
- Active state: Accent background color

**Stacked Navigation (Mobile)**:
- Display: `flex` with `flex-direction: column`
- Full width items
- Gap: 1.5rem
- Touch-friendly sizes

### 5. Form Elements

**Testing Steps**:
1. Focus on form inputs
2. Type text in RTL direction
3. Hover over inputs
4. Test on touch devices

**Verification**:
- Text direction: Right-to-left
- Text alignment: Right
- Placeholder color: `var(--color-gray-medium)`
- Focus state: Primary color border + shadow
- Hover state: Accent color border + light shadow
- Padding: `var(--spacing-md)` (1.5rem)
- Border radius: `var(--radius-md)` (1rem)

### 6. Button States

**Test All Button Types**:
- Primary (`.btn-primary`)
- Secondary (`.btn-secondary`)
- Success (`.btn-success`)
- Danger (`.btn-danger`)

**Hover Effects**:
- Ripple effect (expanding white circle)
- Y-axis translation: -3px
- Shadow enhancement
- Scale transformation for secondary

**Touch Feedback**:
- Active state: -1px translation
- Maintained visibility
- No lag on mobile devices

### 7. Modal Testing

**Mobile (≤768px)**:
- Position: Bottom sheet
- Width: 100%
- Max height: 90vh
- Border radius: `var(--radius-xl) var(--radius-xl) 0 0`
- Entrance: Slide up animation from bottom
- Close button position: Top right

**Desktop (>768px)**:
- Position: Centered on screen
- Width: 90% (max 600px)
- Max height: 80vh
- Border radius: All corners rounded
- Entrance: Slide up from bottom center
- Backdrop blur: 5px

**Testing Checklist**:
- [ ] Modal overlay is visible and interactive
- [ ] Backdrop blur effect works
- [ ] Close button is accessible
- [ ] Modal content is scrollable
- [ ] Footer buttons are visible
- [ ] Modal closes on close button click
- [ ] Modal closes on overlay click (if applicable)
- [ ] Modal animation is smooth
- [ ] RTL layout is correct

### 8. Progress Bar

**Visual Elements**:
- Background: Semi-transparent with accent border
- Fill gradient: Success color to accent
- Fill has glow effect (box-shadow)
- Percentage text displayed below

**Testing**:
- [ ] Progress fills smoothly to percentage
- [ ] Color coding correct (green ≤75%, yellow, red ≥100%)
- [ ] Text percentage updates
- [ ] Responsive width on all breakpoints
- [ ] Glow effect visible on fill
- [ ] Border properly styled

### 9. Animations & Entrance Effects

**Fade In Up** (`.fadeInUp`):
- Duration: 500ms
- Delay: Staggered by element (0.1s - 0.6s)
- Direction: From 30px below, fade in
- Elements affected: All cards

**Slide In Down** (`.slideInDown`):
- Duration: 600ms
- Element: Hero section only
- Direction: From -50px above

**Slide In Left** (`.slideInLeft`):
- Duration: 300ms
- Elements: List items
- Direction: From right 50px

**Test Verification**:
- [ ] Animations execute on page load
- [ ] Stagger effect visible (cascade)
- [ ] Duration feels natural
- [ ] No jank or stuttering
- [ ] Entrance animations disabled on reduced-motion preference

### 10. Print Styles

**Test Procedure**:
1. Open DevTools → Print Preview
2. Or use Ctrl+P / Cmd+P
3. Check print preview

**Verification Points**:
- Background: White (#FFFFFF)
- Text color: Dark gray for contrast
- Shadows: Removed
- Buttons: Hidden
- Navigation: Hidden
- Modals: Hidden or converted to static content
- Cards: White with light border
- Page breaks: Prevented within cards
- Images: Responsive sizing maintained
- File size: Reduced (no decorative elements)

**Testing Checklist**:
- [ ] Print preview shows clean, readable layout
- [ ] Headers are visible
- [ ] Content flows properly
- [ ] No content cut off at page boundaries
- [ ] Cards don't break across pages
- [ ] Colors are print-friendly
- [ ] Text is readable (not too light)
- [ ] Links are visible (no hidden state)

## Accessibility Testing

### 1. Keyboard Navigation

**Test Steps**:
1. Open DevTools → Accessibility
2. Press Tab to navigate
3. Verify focus outlines are visible
4. Test Enter on buttons
5. Test Space on buttons

**Focus State Verification**:
- Outline color: `--color-accent` (#00BCD4)
- Outline width: 3px
- Outline offset: 2px
- Visible on all interactive elements

### 2. Reduced Motion Support

**Test Procedure**:
1. Enable "Prefers Reduced Motion" in OS settings
2. Reload page
3. Verify animations are minimal

**Verification**:
- Animation duration reduced to 0.01ms
- Transition duration reduced to 0.01ms
- Page still functions
- Layout unchanged

### 3. High Contrast Mode

**Test Procedure**:
1. Enable "High Contrast" mode (Windows)
2. Or use browser DevTools contrast settings

**Verification**:
- Border width increased to 3px
- All colors have sufficient contrast
- Text readable on background
- Interactive elements clearly defined

### 4. Screen Reader Testing

**Test with**:
- NVDA (Windows, free)
- JAWS (Windows, paid)
- VoiceOver (macOS, free)
- TalkBack (Android, free)

**Verification Points**:
- All images have alt text
- Buttons have accessible labels
- Form inputs have labels
- Navigation landmarks identified
- Headings properly structured (h1, h2, h3)
- List items properly announced
- Modal announced as dialog
- Close buttons clearly labeled

### 5. Color Contrast

**Verification (WCAG AA Standard: 4.5:1 for normal text, 3:1 for large text)**:
- Text on primary background
- Text on cards
- Button text on backgrounds
- Links vs surrounding text
- Focus indicators vs background

**Tools**:
- Chrome DevTools Accessibility Audit
- WAVE Browser Extension
- Lighthouse Report

## Cross-Browser Testing

### Chrome/Edge 88+
- [ ] All CSS features work
- [ ] Backdrop filter renders correctly
- [ ] Animations smooth
- [ ] Grid layout proper

### Firefox 85+
- [ ] CSS variables work
- [ ] Backdrop filter with fallback
- [ ] Animations render
- [ ] RTL layout correct

### Safari 14+
- [ ] CSS Grid supported
- [ ] Animations work
- [ ] Backdrop filter may require prefix
- [ ] RTL direction supported

### Mobile Browsers
- **iOS Safari 14+**: All features
- **Android Chrome 88+**: All features
- **Samsung Internet**: All features

## Performance Testing

### 1. CSS File Size
- File: `css/styles.css`
- Size: ~24KB (minified would be ~18KB)
- Load time: Minimal impact

### 2. Animation Performance
**Test Steps**:
1. Open DevTools → Performance
2. Record page load and interactions
3. Check frame rate

**Target**:
- Maintain 60 FPS during animations
- No layout thrashing
- Smooth transitions

### 3. Render Performance
**Measure**:
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)

## Test Device Checklist

### Mobile Devices
- [ ] iPhone SE (375px)
- [ ] iPhone 12 (390px)
- [ ] iPhone 14 (430px)
- [ ] Galaxy S10 (360px)
- [ ] Galaxy S21 (360px)
- [ ] Pixel 6 (412px)

### Tablet Devices
- [ ] iPad Mini (768px)
- [ ] iPad 7th gen (810px)
- [ ] Galaxy Tab S6 (1000px)
- [ ] iPad Pro 11" (834px)
- [ ] iPad Pro 12.9" (1024px)

### Desktop Resolutions
- [ ] 1280x720 (Laptop)
- [ ] 1920x1080 (Monitor)
- [ ] 2560x1440 (4K Monitor)
- [ ] 3840x2160 (4K Monitor)

## Browser DevTools Testing

### Chrome DevTools Device Mode
1. Press F12
2. Click device icon (top-left)
3. Select device or set custom size
4. Test at 480px, 768px, 1024px, 1920px

### Firefox Responsive Design Mode
1. Press Ctrl+Shift+M (Windows) or Cmd+Shift+M (Mac)
2. Select presets or enter custom size
3. Test breakpoints

### Safari Responsive Design Mode
1. Develop → Enter Responsive Design Mode
2. Select device or enter dimensions
3. Test breakpoints

## Final Verification Checklist

- [ ] All required breakpoints tested (480px, 768px, 1024px+)
- [ ] Gradient hero renders correctly
- [ ] Glassmorphism cards visible with blur
- [ ] Animations execute smoothly
- [ ] RTL layout works on all devices
- [ ] Arabic fonts display correctly
- [ ] Responsive grid adapts properly
- [ ] Mobile modals bottom-sheet style
- [ ] Desktop modals centered
- [ ] Print styles remove decorative elements
- [ ] All buttons are accessible
- [ ] Form inputs have proper focus states
- [ ] Navigation is responsive
- [ ] No console errors
- [ ] No warnings in DevTools
- [ ] Page loads without issues
- [ ] All links are functional
- [ ] Images load correctly
- [ ] Viewport meta tag present

## Test Automation

### Using Lighthouse
```bash
# Install Lighthouse CLI
npm install -g @lhci/cli@

# Run audit
lhci autorun
```

### Using WAVE
Use WAVE browser extension for automated accessibility checking.

### Using Axe DevTools
Test for accessibility violations with Axe DevTools browser extension.

---

**Last Updated**: December 2024
**Test Coverage**: 100% of CSS breakpoints and features
**Status**: Ready for production testing
