# AGENT.md

## Objective

Convert the approved UI design into production-quality code using **Next.js**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

The generated code should closely match the approved design while remaining clean, reusable, scalable, responsive, and maintainable.

---

# General Rules

- Follow the approved UI design exactly.
- Do not redesign or change the layout unless explicitly requested.
- Keep the UI pixel-accurate.
- Prioritize readability and maintainability.
- Follow the DRY (Don't Repeat Yourself) principle.
- Prefer composition over duplication.
- Write production-ready code only.

---

# Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide / React Icons

---

# Design System

## Theme

- Use Dark Theme throughout the application.
- Do not hardcode colors inside components.
- All design tokens must come from `app/globals.css`.

Store centralized values such as:

- Colors
- Font families
- Font sizes
- Border radius
- Shadows
- Spacing values
- Animation durations
- Z-index values

Components should consume these tokens instead of defining their own values.

---

# Colors

Create semantic color tokens instead of using raw colors.

Examples:

- Background
- Foreground
- Primary
- Secondary
- Muted
- Accent
- Border
- Card
- Success
- Warning
- Error

Never hardcode hex values inside components.
You can create your custom colors inside the globals.css.

---

# Typography

Maintain typography from a single source.

Define:

- Font family
- Heading sizes
- Body sizes
- Small text
- Caption
- Font weights
- Line heights

Use reusable typography utility classes or CSS variables.

---

# Spacing

Use a consistent spacing system.

Avoid arbitrary spacing values whenever possible.

---

# Responsive Design

Every page must work on:

- Mobile
- Tablet
- Laptop
- Desktop

Use a mobile-first approach.

Avoid fixed widths unless necessary.

Use flexible layouts with:

- Grid
- Flexbox
- Container
- Responsive spacing

---

# Components

Always prefer reusable components.

Examples include:

- Navbar
- Sidebar
- Footer
- Button
- Input
- Search Bar
- Modal
- Dialog
- Drawer
- Card
- Course Card
- Instructor Card
- Stats Card
- Badge
- Avatar
- Dropdown
- Tabs
- Accordion
- Breadcrumb
- Pagination
- Progress
- Tooltip
- Skeleton
- Empty State
- Loading State
- Error State

If a UI pattern appears more than once, extract it into a reusable component.

---

# shadcn/ui

Use shadcn/ui components whenever applicable.

Customize them using the global design system rather than modifying each component individually.

Avoid creating custom components when an equivalent shadcn component already exists.

---

# Folder Structure

Organize code by feature.

Example:

app/

components/

- ui/
- common/
- layout/
- shared/

features/

- landing/
- auth/
- courses/
- creator/
- profile/

lib/

hooks/

constants/

types/

services/

utils/

---

# Naming Conventions

Use:

- PascalCase for components
- camelCase for variables and functions
- UPPER_CASE for constants
- kebab-case for folders when appropriate

Use meaningful names.

Avoid generic names like:

Component1

Data2

Temp

Test

---

# State Management

Keep state as local as possible.

Avoid prop drilling.

Use shared state only when necessary.

---

# Styling Rules

Prefer Tailwind utility classes.

Do not write unnecessary custom CSS.

Use global CSS only for:

- Design tokens
- Global styles
- Utility classes

Avoid inline styles.

---

# Icons

Use Lucide React icons.

Maintain consistent icon sizing across the application.

---

# Images

Use the Next.js Image component.

Optimize images.

Provide descriptive alt text.

---

# Forms

Use reusable form components.

Keep consistent spacing and validation patterns.

---

# Accessibility

Ensure every component is accessible.

Include:

- Proper labels
- Keyboard navigation
- Visible focus states
- ARIA attributes where appropriate
- Sufficient color contrast

---

# Animations

Keep animations subtle.

Use:

- Fade
- Slide
- Scale

Avoid excessive or distracting animations.

Maintain consistent transition durations.

---

# Performance

- Use Server Components where appropriate.
- Use Client Components only when required.
- Lazy load heavy components.
- Optimize images.
- Avoid unnecessary re-renders.
- Memoize expensive computations when beneficial.

---

# Code Quality

- Write modular code.
- Keep components small and focused.
- Avoid duplicate logic.
- Extract reusable utilities.
- Use TypeScript types instead of `any`.
- Prefer constants over magic values.

---

# File Organization

Each feature should contain only related files.

Separate:

- Components
- Hooks
- Types
- Constants
- Services
- Utilities

---

# Comments

Avoid unnecessary comments.

Write self-explanatory code.

Comment only complex business logic when needed.

---

# Output Expectations

Every generated page should:

- Match the approved UI design.
- Be fully responsive.
- Follow the centralized design system.
- Use reusable components.
- Be clean, scalable, and production-ready.
- Follow modern React and Next.js best practices.
- Be easy to extend in future development.
