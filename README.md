# Editorial Column Showcase – React Component

An interactive, editorial-style showcase component built with **React, TypeScript, Tailwind CSS, and Framer Motion**.

The component features a four-column visual layout with full-screen background imagery, interactive hover animations, expandable content sections, custom cursor effects, and light/dark theme support.

## Features

- Interactive four-column editorial layout.
- Animated background image transitions.
- Expandable sections with detailed descriptions.
- Custom geometric cursor.
- Responsive typography and layout.
- Light, dark, and automatic theme support.
- Keyboard navigation using Arrow keys and Escape.
- Reduced-motion accessibility support.
- Configurable content through React props.
- Controlled and uncontrolled active-section state.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI components |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Reduced-motion preference hook |
| Lucide React | Optional additional icons |
| shadcn/ui | Component directory convention |

🌐 Live Demo

Explore Famora and experience the project in action.

🔗 Live Website: https://famorafurniture.netlify.app/



## Project Structure

Recommended folder structure:

```text
project-root/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── editorial-column-showcase.tsx
│   │       └── demo.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── components.json
├── tsconfig.json
├── package.json
└── README.md
```

### Important directories

- `src/components/ui/`: Reusable UI components.
- `src/index.css`: Global Tailwind styles and CSS configuration.
- `public/images/`: Static image assets.

The `components/ui` directory follows the standard shadcn/ui organization convention and keeps reusable components separate from application-specific pages.

## Installation

### 1. Install dependencies

```bash
npm install framer-motion lucide-react
```

### 2. Verify TypeScript

If TypeScript is not installed:

```bash
npm install -D typescript @types/react @types/react-dom
```

### 3. Set up Tailwind CSS

For a new Vite React project, install Tailwind CSS:

```bash
npm install tailwindcss @tailwindcss/vite
```

Configure the Tailwind Vite plugin and import Tailwind in your global CSS:

```css
@import "tailwindcss";
```

### 4. Set up shadcn/ui

For a new project:

```bash
npx shadcn@latest init
```

Follow the CLI prompts and configure the component alias as:

```text
@/components
```

Ensure the reusable UI component directory exists:

```text
src/components/ui/
```

If the project uses a different structure, update the TypeScript path aliases accordingly.

## Component Integration

Create the following files:

```text
src/components/ui/
├── editorial-column-showcase.tsx
└── demo.tsx
```

Copy the provided component implementation into:

`editorial-column-showcase.tsx`

Copy the provided demo implementation into:

`demo.tsx`

Make sure image URLs are plain HTTPS URLs rather than Markdown-formatted links.

## Usage

Import the component into your application:

```tsx
import { EditorialColumnShowcase } from "@/components/ui/editorial-column-showcase";

export default function App() {
  return (
    <main className="min-h-screen">
      <EditorialColumnShowcase
        brandName="Formera"
        taglineTop="Where Form"
        taglineBottom="Meets Quiet Craft"
        headlineTop="SCULPTING COMFORT"
        headlineBottom="WITH EVERY CURVE"
        ctaLabel="EXPLORE COLLECTION"
        theme="auto"
        showCustomCursor={true}
      />
    </main>
  );
}
```

## Component Props

| Prop | Type | Default |
|---|---|---|
| brandName | string | Formera |
| taglineTop | string | Where Form |
| taglineBottom | string | Meets Quiet Craft |
| headlineTop | string | SCULPTING COMFORT |
| headlineBottom | string | WITH EVERY CURVE |
| ctaLabel | string | EXPLORE COLLECTION |
| scrollHintLabel | string | Scroll down to explore |
| sections | ShowcaseSection[] | Default sections |
| activeId | string or null | Uncontrolled |
| defaultActiveId | string or null | null |
| onActiveChange | function | undefined |
| showCustomCursor | boolean | true |
| theme | auto / light / dark | auto |

## Customizing Showcase Sections

The component accepts custom section data.

Each section supports:

```tsx
{
  id: "approach",
  labelTop: "OUR",
  labelBottom: "APPROACH",
  description: "Your section description.",
  backgroundImage: "/images/background.jpg",
  thumbnailImage: "/images/thumbnail.jpg",
  objectPosition: "center center"
}
```

You can provide your own images and text without modifying the component's internal implementation.

## State Management

The component supports two state-management approaches.

**Uncontrolled mode:**

```tsx
<EditorialColumnShowcase
  defaultActiveId={null}
/>
```

The component manages its own active section.

**Controlled mode:**

```tsx
const [activeId, setActiveId] = React.useState<string | null>(null);

<EditorialColumnShowcase
  activeId={activeId}
  onActiveChange={setActiveId}
/>
```

The parent component controls the active section.

## Image Assets

The default showcase uses externally hosted images.

For production, consider downloading optimized, appropriately licensed images and storing them locally:

```text
public/images/
├── approach.jpg
├── approach-thumbnail.jpg
├── technology.jpg
├── technology-thumbnail.jpg
├── story.jpg
├── story-thumbnail.jpg
├── team.jpg
└── team-thumbnail.jpg
```

Use the corresponding paths in your section configuration.

## Accessibility

The component includes:

- Keyboard-accessible interactive columns.
- Escape key to close expanded content.
- Left and right arrow navigation.
- Accessible labels for interactive buttons.
- Reduced-motion preference support.
- Decorative image layers hidden from assistive technologies.

## Responsive Behavior

The showcase uses container-relative sizing and a four-column grid.

Test the component on:

- Desktop screens.
- Laptop screens.
- Tablets.
- Mobile devices.

Additional responsive adjustments may be required for smaller screens to maintain readable typography and usable interactive areas.

## Development

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Integration Checklist

- [ ] Verify React and TypeScript configuration.
- [ ] Verify Tailwind CSS installation.
- [ ] Verify shadcn/ui configuration.
- [ ] Create `src/components/ui/`.
- [ ] Add `editorial-column-showcase.tsx`.
- [ ] Add `demo.tsx`.
- [ ] Install Framer Motion.
- [ ] Configure TypeScript path aliases.
- [ ] Verify all image URLs.
- [ ] Test light and dark themes.
- [ ] Test keyboard navigation.
- [ ] Test reduced-motion behavior.
- [ ] Test responsive layouts.
- [ ] Run the production build.

## License

Add the appropriate license information for your project and verify the licensing terms of any third-party images or assets used.

---

**Component:** Editorial Column Showcase  
**Framework:** React + TypeScript  
**Styling:** Tailwind CSS  
**Animation dependency:** Framer Motion
