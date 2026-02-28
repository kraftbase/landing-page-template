# Template Standards

A reference guide for how this template is structured and written. Follow these points when building or extending any part of the template.

---

## Styling

- Use **Tailwind** for all styling.
- **Never use inline `style` props or `<style>` tags** unless there is absolutely no Tailwind equivalent (e.g. a truly dynamic CSS value that cannot be expressed as a utility). If you must, leave a comment explaining why.
- Use **`cn()`** whenever combining or conditionally applying class names.
- For any component that accepts a `className` prop, always type it with **`PropsWithClassName<T>`** from `src/types/index.d.ts` — never type `className` manually:
  ```tsx
  // ✅
  function MyComponent({ className }: PropsWithClassName) { … }
  function MyComponent({ className, ...props }: PropsWithClassName<{ title: string }>) { … }

  // ❌
  function MyComponent({ className }: { className?: string }) { … }
  ```

---

## Typography

- Define fonts **once** in `layout.tsx` using `next/font`, assigned to one of two CSS variables:
  - `--font-sans` — body and UI text
  - `--font-display` — headings and display copy
- Map both variables in `globals.css` under `@theme inline`.
- **Never write a font name literally** in any file. Always reference the variable or its Tailwind utility (`font-sans`, `font-display`).
- To swap a typeface, change only the `next/font` constructor in `layout.tsx`.

---

## File & Folder Structure

```
src/
├── app/                  # Next.js app router pages and layouts
├── components/
│   ├── common/           # Shared layout primitives (Container, Section, etc.)
│   ├── icons/            # SVG icons as JSX components
│   ├── sections/
│   │   ├── home/         # Sections scoped to the home page
│   │   │   ├── hero.tsx
│   │   │   ├── features.tsx
│   │   │   └── cta.tsx
│   │   ├── pricing/      # Sections scoped to the pricing page
│   │   │   ├── plans.tsx
│   │   │   └── faq.tsx
│   │   └── [page]/       # One folder per page, named after the route
│   └── ui/               # Base UI / shadcn components — do not edit manually
├── lib/                  # Utility functions (utils.ts, etc.)
├── types/                # Global TypeScript types (index.d.ts)
└── public/               # Static assets (images, fonts, favicons)
```

- **File names** — always `kebab-case` (e.g. `hero-section.tsx`, `use-scroll.ts`).
- **Component names** — always `PascalCase` matching the file name (e.g. `HeroSection`).
- **Folders** — always `kebab-case`.
- Each folder with multiple exports should have a **barrel `index.ts`** re-exporting all public members.
- Co-locate a component's types and helpers in the same file unless they are shared — then move to `src/types/`.
- The `ui/` folder is auto-managed. **Do not manually edit files inside it.** Override via `cn()` at the call site or wrap the component.

---

## Layout & Container

- **Wrap every section's content with `<Container>`** — never replicate its max-width or padding manually.
- `Container` enforces a consistent max-width and horizontal padding across all sections.
- For **full-bleed backgrounds** (color, image, gradient), use `fullWidth`. The outer wrapper becomes edge-to-edge; an inner constrained div is added automatically:
  ```tsx
  <Container fullWidth className="bg-muted">…</Container>
  ```
- Use `innerClassName` (only with `fullWidth`) to override the inner wrapper's classes.
- Use `className` for any other overrides on the outer wrapper.

---

## Section Structure

Every section must follow this semantic structure:

```tsx
<Container>
    <header>
      <h2>Section Heading</h2>
      <p>Optional subtitle or description.</p>
    </header>

    <div>
      {/* main body content */}
    </div>
</Container>
```

- Root element is  `Container` which is `section`.
- Heading and subtitle always go inside `<header>`.
- Use the correct heading level: `h1` for the hero, `h2` for page sections, `h3` inside cards.
- Body content lives in a `<div>` sibling to `<header>`, never mixed into it.

---

## Components

- **Never use native HTML elements for interactive UI.** Always use the component from `src/components/ui/`:
  - `<button>` → `<Button>`
  - `<input>` → `<Input>`
  - `<select>` → `<Select>`
  - `<textarea>` → `<Textarea>`
  - `<label>` → `<Label>`
  - `<a>` (navigation) → `<Link>` from `next/link` (see Navigation)
- For card layouts, use the `Card` family (`<Card>`, `<CardHeader>`, `<CardContent>`, …) — not custom `div` stacks.
- Apply variants and sizes via component props before adding one-off Tailwind overrides.
- Only build a custom primitive when the `ui/` folder has no equivalent.

---

## Navigation

- **Always use `<Link>` from `next/link`** for any navigable element — buttons, cards, menu items, banners, anything that takes the user to another route.
- **Avoid `router.push()`** unless the navigation must happen programmatically as a side effect of an action (e.g. after a form submission or an async operation completes). It bypasses prefetching and breaks right-click / middle-click / keyboard navigation.
- `<Link>` prefetches the target route automatically in production, giving instant transitions. `router.push()` does not.
  ```tsx
  // ✅ — accessible, prefetched, works with all click types
  <Link href="/pricing">See pricing</Link>

  // ✅ — acceptable: navigation is a side effect after async work
  const onSubmit = async () => {
    await submitForm();
    router.push("/thank-you");
  };

  // ❌ — unnecessary programmatic navigation
  <button onClick={() => router.push("/pricing")}>See pricing</button>
  ```
- When a Base UI component (like `Button`) needs to render as a different element, use the **`render` prop** — Base UI does not use `asChild`:
  ```tsx
  // ✅ — renders the Button styles on a Next.js Link
  <Button render={<Link href="/get-started" />}>Get started</Button>
  ```

---

## Accessibility

- Every `<img>` (or `<Image>`) must have a descriptive `alt` attribute. Decorative images use `alt=""`.
- All interactive elements must have a visible label or an `aria-label`.
- **Never attach `onClick` to non-interactive elements** (`div`, `span`, `p`). Use `<Button>` or `<Link>` instead.
- Maintain logical heading order — do not skip levels (e.g. `h1` → `h3`).
- All form inputs must have an associated `<Label>`.

---

## Images & Assets

### Raster images

- **Full-screen / hero images:** max **1 MB**.
- **All other images:** max **500 KB**.
- Compress before committing. Run through [Squoosh](https://squoosh.app/) or a similar tool if over the limit.

### When to use SVG

- Use SVG for anything that is purely vectors — icons, logos, illustrations, diagrams, charts, lines, gradients without embedded photos.
- If the image contains real photography or complex raster content, use a raster format (WebP preferred).
- **SVG file size must never exceed 200 KB.** If it does, open the file and check for embedded base64-encoded PNGs — extract and compress them, then re-export.

### Icons from Figma

- Never commit a raw `.svg` icon file directly into components. Instead:
  1. Export the icon as SVG from Figma.
  2. Convert it to JSX at **<https://svg2jsx.com/>**.
  3. Save it as a `.tsx` component under `src/components/icons/`.
- In every icon component, replace all hardcoded fill/stroke colour values with **`currentColor`**. This lets the icon inherit its colour from the surrounding text color via Tailwind (`text-*`) without touching the icon file.
- Exception: multi-colour icons where individual colours are meaningful (e.g. a brand logo with distinct colours). Keep those specific values and leave a comment noting why.
