# Quick Start Guide

## Get Running in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to: `http://localhost:3000`

## What You'll See

### Home Page (/)
- Animated hero section with gradient background
- 6 feature cards with icons
- Statistics counter section
- Call-to-action buttons

### About Page (/about)
- Company story with timeline
- Mission, vision, values cards
- Team information
- Animated scroll effects

### Services Page (/services)
- 8 detailed service offerings
- 4-step process timeline
- Feature lists for each service
- Consultation CTA

### Contact Page (/contact)
- Contact information cards
- Interactive form with validation
- Success message on submission
- Office location section

## Interactive Features

### AI Chatbot (Bottom-Left)
- Click the chat icon to open
- Type messages and get auto-responses
- Close with X button

### Back to Top (Bottom-Right)
- Appears after scrolling down
- Click to smoothly scroll to top

### Navigation
- Fixed navbar with scroll effect
- Mobile hamburger menu
- Smooth page transitions

## Testing Checklist

- [ ] All pages load correctly
- [ ] Animations trigger on scroll
- [ ] Chatbot opens and responds
- [ ] Contact form submits
- [ ] Back to top button works
- [ ] Mobile menu functions
- [ ] Responsive on all screen sizes
- [ ] Hover effects on cards/buttons

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- -p 3001
```

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run dev
```

**Animations not working?**
- Check browser console for errors
- Ensure GSAP is installed: `npm list gsap`

## Next Steps

1. Customize content for your needs
2. Add your own images to `/public`
3. Update contact information
4. Deploy to Vercel or Netlify
5. Add custom domain

## Support

For issues or questions:
- Check the README.md
- Review COMPONENTS.md for component details
- See DEPLOYMENT.md for hosting instructions

---

**Ready to impress!** 🚀
