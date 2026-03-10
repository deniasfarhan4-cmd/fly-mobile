# FLY SETTINGS - Free Fire Mobile Tool

## 1. Project Overview

**Project Name:** FLY SETTINGS  
**Project Type:** Mobile Web Application (PWA)  
**Core Functionality:** A comprehensive gaming tool for Free Fire players featuring sensitivity settings, weapon guides, macro utilities, and performance optimization tools.  
**Target Users:** Mobile gamers playing Free Fire (Garena Free Fire)

---

## 2. UI/UX Specification

### Layout Structure

**App Type:** Single Page Application (SPA)  
**Navigation:** Bottom tab navigation with 5 main sections  
**Page Sections:**
- Header: Logo + App name with cyberpunk glow effect
- Main Content: Scrollable content area
- Bottom Navigation: Fixed tab bar

**Responsive Breakpoints:**
- Mobile: 320px - 480px (primary target)
- Tablet: 481px - 768px
- Desktop: 769px+ (scaled mobile view)

### Visual Design

**Color Palette:**
- Primary Background: #0a0a0f (Deep dark)
- Secondary Background: #12121a (Card dark)
- Primary Accent: #00f0ff (Cyan neon)
- Secondary Accent: #ff00aa (Pink neon)
- Tertiary Accent: #7b00ff (Purple neon)
- Success: #00ff88 (Green neon)
- Warning: #ffaa00 (Orange neon)
- Error: #ff3366 (Red neon)
- Text Primary: #ffffff
- Text Secondary: #8888aa
- Border Glow: rgba(0, 240, 255, 0.3)

**Typography:**
- Primary Font: 'Orbitron' (Google Fonts) - headings, logo
- Secondary Font: 'Rajdhani' (Google Fonts) - body text, UI elements
- Logo Size: 28px bold
- Heading Size: 20px bold
- Subheading: 16px semibold
- Body: 14px regular
- Small: 12px

**Spacing System:**
- Base unit: 8px
- Card padding: 16px
- Section margin: 24px
- Element gap: 12px

**Visual Effects:**
- Neon glow on buttons and active elements (box-shadow with color spread)
- Gradient borders (cyan to pink)
- Animated gradient background
- Scanline effect overlay
- Floating particles animation
- Card hover lift effect
- Button pulse animation

### Components

**1. Bottom Navigation Bar**
- 5 tabs: Home, Sensitivitas, Senjata, Macro, Optimize
- Icons with neon glow when active
- Smooth transition between tabs
- States: active (glow + color), inactive (dim)

**2. Cards**
- Dark background with subtle gradient
- Neon border on hover
- Rounded corners: 12px
- Shadow: 0 4px 20px rgba(0, 240, 255, 0.1)

**3. Buttons**
- Primary: Gradient cyan-pink, neon glow
- Secondary: Outlined with neon border
- Toggle: Pill shape with glow when ON
- States: default, hover (glow increase), active (pressed), disabled

**4. Sliders**
- Custom styled range sliders
- Neon track color
- Thumb with glow effect
- Value display

**5. Input Fields**
- Dark background
- Neon border on focus
- Floating labels

**6. Toggle Switches**
- Cyberpunk style with glow
- Animated slide

---

## 3. Functionality Specification

### Tab 1: Home (Beranda)
- Welcome banner with animated FLY SETTINGS logo
- Quick stats display (days since install, total games tracked)
- Featured tips carousel
- Quick access buttons to other sections

### Tab 2: Sensitivitas (Sensitivity)
- Overall sensitivity slider (0-100)
- Red Dot sensitivity slider
- Scope 2x sensitivity slider
- Scope 4x sensitivity slider
- AWP/Sniper sensitivity slider
- Free Fire sensitivity presets (Pro player presets)
- Save/Load sensitivity profiles
- Copy to clipboard functionality

### Tab 3: Senjata (Weapons)
- Weapon categories: Assault Rifle, SMG, Sniper, Shotgun, Pistol
- Weapon stats display:
  - Damage
  - Fire Rate
  - Range
  - Accuracy
  - Mobility
- Best weapon combinations
- Weapon comparison tool
- Attachment recommendations

### Tab 4: Macro
- Popular macro scripts display
- One-tap fire macro toggle
- Headshot macro toggle
- Recoil control macros
- Custom macro creator (text input)
- Macro library (pre-made macros)
- Save/Load custom macros

### Tab 5: Optimize (Optimasi)
- Device performance check
- Game settings recommendations:
  - Graphics quality
  - FPS limit
  - HDR
  - Anti-aliasing
- Battery saver mode toggle
- Game booster toggle
- Memory cleaner (simulated)
- Tips for better performance

---

## 4. Technical Specification

**Technology Stack:**
- HTML5
- CSS3 (with CSS variables)
- Vanilla JavaScript
- No frameworks (lightweight)

**File Structure:**
```
d:/tols mobile/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   └── (optional images)
└── manifest.json (PWA)
```

**Browser Support:**
- Chrome (Android)
- Safari (iOS)
- Modern mobile browsers

---

## 5. Acceptance Criteria

1. ✅ App loads without errors on mobile browser
2. ✅ All 5 tabs are functional and switch correctly
3. ✅ Cyberpunk theme is clearly visible with neon colors
4. ✅ All sliders and toggles work properly
5. ✅ Data persists in localStorage
6. ✅ PWA installable on mobile
7. ✅ Responsive design works on various screen sizes
8. ✅ Animations are smooth (60fps)
9. ✅ All interactive elements have hover/active states
10. ✅ Brand "FLY SETTINGS" is prominently displayed

