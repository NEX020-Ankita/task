# Component Documentation

## Core Components

### Navbar
**Location**: `components/Navbar.tsx`

Features:
- Fixed position with scroll effect
- Transparent on top, solid white when scrolled
- Responsive hamburger menu for mobile
- Smooth transitions

### Footer
**Location**: `components/Footer.tsx`

Features:
- Company information
- Quick links
- Contact details
- Social media icons
- Responsive grid layout

### Chatbot
**Location**: `components/Chatbot.tsx`

Features:
- Fixed position button (bottom-left)
- Expandable chat interface
- Message history
- Auto-responses
- Smooth animations

### BackToTop
**Location**: `components/BackToTop.tsx`

Features:
- Appears after scrolling 300px
- Fixed position (bottom-right)
- Smooth scroll to top
- Gradient background

## Animation Patterns

### GSAP Scroll Animations
```typescript
gsap.fromTo(element,
  { opacity: 0, y: 50 },
  { opacity: 1, y: 0, duration: 1, scrollTrigger: {
    trigger: element,
    start: 'top 80%'
  }}
)
```

### Hover Effects
- `card-hover` class for lift effect
- Scale transforms on buttons
- Color transitions on links

## Styling Conventions

### Colors
- Primary: Blue (#2563eb)
- Secondary: Purple (#9333ea)
- Gradients: blue-600 to purple-600

### Spacing
- Section padding: py-20
- Container: max-w-7xl mx-auto
- Grid gaps: gap-8

### Typography
- Headings: font-bold
- Body: text-gray-600
- Gradient text: gradient-text class

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Best Practices

1. Use semantic HTML
2. Maintain consistent spacing
3. Follow component composition
4. Keep animations subtle
5. Optimize images
6. Use TypeScript for type safety
