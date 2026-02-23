# Social Media Ad Mockup Generator

## Project Overview
- **Project name:** AdMockup Pro
- **Type:** Web Application (Next.js)
- **Core functionality:** Create realistic social media ad mockups for multiple platforms, preview them, and share with clients for approval
- **Target users:** Marketing teams, agencies, freelancers who need to preview ads before running campaigns

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI components
- Lucide React icons

## UI/UX Specification

### Layout Structure
- **Header:** Logo, navigation, export/print button
- **Sidebar (Left):** Platform selector, ad template picker
- **Main Content:** Live ad preview area
- **Editor Panel (Right):** Form inputs to customize ad (title, text, image, CTA, etc.)
- **Footer:** Minimal, version info

### Responsive Breakpoints
- Desktop: Full 3-column layout (sidebar + preview + editor)
- Tablet: Collapsible sidebar, stacked preview/editor
- Mobile: Single column with tab navigation

### Visual Design

#### Color Palette
- Background: `#0f0f0f` (dark)
- Surface: `#1a1a1a` (card backgrounds)
- Border: `#2a2a2a`
- Primary: `#6366f1` (indigo)
- Primary Hover: `#818cf8`
- Text Primary: `#fafafa`
- Text Secondary: `#a1a1aa`
- Success: `#22c55e`
- Warning: `#f59e0b`

#### Typography
- Font Family: Inter (system fallback)
- Headings: 600 weight
- Body: 400 weight
- Small: 14px

#### Spacing
- Base unit: 4px
- Padding: 16px (cards), 24px (sections)
- Gap: 16px

### Components

#### Platform Selector
- Icon buttons for each platform
- Platforms: Facebook, Instagram, TikTok, LinkedIn, Google Ads, Twitter/X, YouTube
- Active state: Primary color border + glow

#### Ad Template Cards
- Preview thumbnail
- Platform badge
- Name
- Click to select

#### Ad Preview
- Realistic mockup frames for each platform
- Dynamic content injection (image, title, text, CTA)
- Platform-specific styling

#### Editor Form
- Text inputs for: Headline, Body Text, CTA Button, Display URL
- Image upload/URL input
- Platform-specific fields

#### Export Options
- Download as PNG
- Copy to clipboard
- Share link (future)

## Ad Templates by Platform

### Facebook Feed
- 1080x1080 or 1200x628
- Profile pic + name
- "Sponsored" badge
- Image, title, description, CTA button

### Instagram Feed
- 1080x1080 or 1080x1350
- Profile, username, verified badge
- Image/Video, action buttons (like, comment, share, save)
- Caption with CTA

### Instagram Stories
- 1080x1920
- Full screen image
- Swipe up CTA
- Profile ring

### TikTok In-Feed
- 1080x1920
- Video thumbnail with play button overlay
- Username, description, CTA
- Action buttons

### LinkedIn Feed
- 1200x627
- Profile + "Promoted" or "Sponsored"
- Image, headline, description, CTA

### Google Display
- 300x250, 728x90, 300x600, 320x50
- Image, headline, logo, CTA
- "Ad" label

### YouTube Ad
- Thumbnail style with duration
- Title, channel name, view count
- CTA overlay

### Twitter/X Post
- Profile, display name, handle, timestamp
- Text, image, metrics
- "Promoted" badge

## Functionality Specification

### Core Features
1. **Platform Selection:** Switch between platforms to see different mockup styles
2. **Template Selection:** Multiple ad formats per platform
3. **Live Editing:** Real-time preview updates as user types
4. **Image Handling:** Upload images or use URLs, with aspect ratio guidance per platform
5. **Export:** Download mockup as PNG image
6. **Save/Load:** Local storage for saving ad configurations

### User Interactions
- Click platform icon → Shows that platform's templates
- Click template → Loads template into preview
- Type in editor → Live preview updates
- Upload image → Preview shows uploaded image
- Click "Download" → Generates PNG of current preview

### Data Handling
- All data stored in localStorage (no backend)
- Ad configurations saved as JSON
- Images handled as base64 or URLs

### Edge Cases
- Long text: Truncate with ellipsis in preview
- Missing image: Show placeholder
- Invalid image URL: Show error state
- Aspect ratio mismatch: Show warning, allow crop/fit

## Acceptance Criteria
1. ✅ User can select from 7+ platforms
2. ✅ Each platform has at least 2 template options
3. ✅ Preview updates in real-time as user edits
4. ✅ Can upload custom images
5. ✅ Can download preview as PNG
6. ✅ Works on desktop browsers
7. ✅ Professional, client-ready appearance
