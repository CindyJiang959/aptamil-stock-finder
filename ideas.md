# Aptamil Stock Finder - Design Exploration

## Design Approach 1: Healthcare-Minimalist
**Probability: 0.08**

**Design Movement:** Scandinavian Healthcare Design with Medical Clarity

**Core Principles:**
- Clarity and trust through whitespace and hierarchy
- Medical-grade legibility with high contrast
- Functional simplicity that prioritizes information discovery
- Calm, reassuring aesthetic appropriate for parent decision-making

**Color Philosophy:**
- Primary: Soft medical blue (#0066CC) - conveys trust and healthcare
- Secondary: Warm sage green (#6B9E7F) - natural, nurturing
- Neutral: Clean whites and light grays for breathing room
- Accent: Warm coral (#FF6B4A) for availability/stock status
- Reasoning: Parents need to feel confident and informed; medical blue establishes credibility while sage green adds warmth

**Layout Paradigm:**
- Asymmetric grid with left-aligned search/filter panel and right-aligned store results
- Hero section with large, scannable product information card
- Store cards arranged in masonry layout with location-based clustering
- Sticky header with search bar for quick re-filtering

**Signature Elements:**
- Minimalist store location badges with postcode and retailer logo
- Subtle location pin icon animation on hover
- Clean data visualization showing stock availability by retailer

**Interaction Philosophy:**
- Instant feedback on store selection (highlight, expand details)
- Smooth transitions between filter states
- Hover states that reveal additional store information

**Animation:**
- Fade-in entrance for store cards (staggered by location)
- Subtle pulse animation on "Available" status badges
- Smooth height transitions when expanding store details
- Gentle color transitions on hover states

**Typography System:**
- Display: Poppins Bold (24-32px) for main headings
- Body: Inter Regular (14-16px) for descriptions
- Accent: Inter SemiBold (14px) for store names and availability status
- Hierarchy: 3-level system with clear visual distinction

---

## Design Approach 2: Retail-Playful
**Probability: 0.07**

**Design Movement:** Contemporary Retail Design with Playful Energy

**Core Principles:**
- Energetic and approachable for busy parents
- Visual storytelling through icons and illustrations
- Celebration of availability and convenience
- Interactive elements that delight and engage

**Color Philosophy:**
- Primary: Vibrant orange (#FF8C42) - energy, action, retail
- Secondary: Bright teal (#00BCD4) - freshness, modern retail
- Tertiary: Warm yellow (#FFD54F) - positivity and availability
- Neutral: Off-white backgrounds with subtle patterns
- Reasoning: Retail environments are energetic; warm colors convey convenience and immediacy

**Layout Paradigm:**
- Diagonal split layout with product showcase on left, store map on right
- Floating card design with depth and shadows
- Organic, flowing arrangement of store cards with varied sizes
- Animated background pattern suggesting movement and energy

**Signature Elements:**
- Illustrated store location cards with custom icons per retailer
- Animated shopping bag icon for "In Stock" status
- Playful badge system with emoji-like indicators
- Colorful location pins on interactive mini-map

**Interaction Philosophy:**
- Gamified feedback (celebration animations for available stores)
- Interactive store comparison slider
- Drag-to-explore functionality for store locations
- Playful micro-interactions on every interaction

**Animation:**
- Bounce entrance for store cards
- Rotating shopping bag icon for available items
- Particle effects on "Available" badge clicks
- Smooth parallax scrolling on background pattern

**Typography System:**
- Display: Montserrat Bold (28-36px) - energetic, modern
- Body: Quicksand Regular (14-16px) - friendly, approachable
- Accent: Montserrat SemiBold (14px) - playful emphasis
- Hierarchy: Bold color differentiation between levels

---

## Design Approach 3: Data-Driven Minimalism
**Probability: 0.09**

**Design Movement:** Modern Data Visualization with Information Architecture Focus

**Core Principles:**
- Data as the hero - clean visualization of availability
- Minimalist interface that doesn't compete with information
- Rapid scanning and decision-making
- Professional, dashboard-like aesthetic

**Color Philosophy:**
- Primary: Deep slate (#1A2332) - professional, data-focused
- Secondary: Accent green (#10B981) - positive availability indicator
- Tertiary: Muted red (#EF4444) - out of stock indicator
- Neutral: Grayscale palette for supporting elements
- Reasoning: Data-driven design requires neutral backgrounds to let information stand out

**Layout Paradigm:**
- Vertical timeline of stores organized by suburb/postcode
- Expandable rows showing detailed store information
- Left sidebar with filter controls and statistics
- Responsive table-like structure with card fallback on mobile

**Signature Elements:**
- Minimalist status indicators (dot, line, badge)
- Sparkline charts showing availability trends
- Suburb-based grouping with collapsible sections
- Clean typography-based hierarchy

**Interaction Philosophy:**
- Click to expand for details (accordion pattern)
- Instant filter application with visual feedback
- Copy-to-clipboard functionality for store addresses
- Keyboard-friendly navigation

**Animation:**
- Smooth height transitions on expand/collapse
- Subtle color fade on filter application
- Quick slide-in for expanded details
- Minimal motion to maintain professional feel

**Typography System:**
- Display: IBM Plex Sans Bold (20-24px) - professional, data-focused
- Body: IBM Plex Sans Regular (13-15px) - high legibility
- Accent: IBM Plex Sans SemiBold (13px) - subtle emphasis
- Hierarchy: Monospace for postcodes and technical data

---

## Selected Design: Healthcare-Minimalist

I'm choosing **Design Approach 1: Healthcare-Minimalist** for this project.

**Reasoning:** Parents searching for baby formula need to feel confident and informed. This design emphasizes trust through clarity, uses medical-grade design principles, and creates a calm environment for decision-making. The asymmetric layout with left-aligned filters and right-aligned results allows for quick scanning and comparison of stores.

**Key Implementation Details:**
- Soft medical blue (#0066CC) as primary color for trust
- Warm sage green (#6B9E7F) for natural, nurturing feeling
- Clean white backgrounds with ample whitespace
- Poppins Bold for headings, Inter for body text
- Minimalist store location badges with postcode information
- Smooth animations and transitions for professional feel
- Responsive design that works on mobile and desktop
