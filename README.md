# React UI Kit

[![CI](https://github.com/ojaspatharkar/react-ui-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/ojaspatharkar/react-ui-kit/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-149eca)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)

Twelve accessible React components built from scratch with **React, Next.js, TypeScript and Tailwind CSS**. There's no UI library underneath. Every component follows the WAI-ARIA patterns, works with the keyboard alone, supports dark mode and has behaviour tests.

**[Live demo →](https://react-ui-kit-snowy.vercel.app)**

[![Preview](docs/preview-light.png)](https://react-ui-kit-snowy.vercel.app)

## Components

| Component | Highlights |
| --- | --- |
| **Button** | 5 variants, 3 sizes, loading state with `aria-busy` |
| **Input** | Label, hint and error linked via `aria-describedby` / `aria-invalid` |
| **Checkbox** | Native input, custom look, optional description |
| **Switch** | `role="switch"`, controlled or uncontrolled |
| **Tabs** | Roving tabindex, ← → Home End keys, skips disabled tabs |
| **Accordion** | Single or multiple open, CSS grid height animation, `inert` closed panels |
| **Modal** | Native `<dialog>`: focus trap, Escape and backdrop click to close |
| **Toast** | Context + `useToast()` hook, `aria-live`, pause on hover |
| **Tooltip** | Hover and focus, `aria-describedby`, Escape to dismiss |
| **Badge**, **Avatar**, **Card**, **Spinner** | Display components with sensible accessible defaults |

## Usage

```tsx
import { Button, Modal, ToastProvider, useToast } from "@/components/ui";

function DeleteButton() {
  const [open, setOpen] = useState(false);
  const toast = useToast();

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Delete</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Delete project?"
        footer={
          <Button variant="danger" onClick={() => { setOpen(false); toast({ title: "Deleted" }); }}>
            Delete
          </Button>
        }
      />
    </>
  );
}
```

## Theming

All colours are CSS variables in [`globals.css`](src/app/globals.css), mapped to Tailwind with `@theme`. To re-brand, change the values. Dark mode is one `.dark` class on `<html>`, set before paint so the page never flashes.

```css
:root { --accent: #4f46e5; }
.dark { --accent: #818cf8; }
```

## Design decisions

- **Native elements first.** The Modal uses `<dialog>` and the Checkbox uses a real `<input>`, so the browser handles focus and forms.
- **No runtime styling.** Only Tailwind classes and CSS variables, so components render on the server without any setup.
- **React 19 style.** `ref` is a normal prop (no `forwardRef`), and IDs come from `useId()`.
- **Respects reduced motion.** Animations turn off under `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev        # docs site on http://localhost:3000
npm test           # Vitest + Testing Library
npm run lint
npm run typecheck
npm run build
```

## Project structure

```
src/
  components/ui/        the library: one file per component, plus index.ts
    __tests__/          behaviour and accessibility tests
  app/
    page.tsx            docs site with live demos
    _docs/              docs-only helpers (demo sections, theme toggle)
    globals.css         design tokens
```

## Author

**Ojas Patharkar**, front-end engineer. [GitHub](https://github.com/ojaspatharkar)
