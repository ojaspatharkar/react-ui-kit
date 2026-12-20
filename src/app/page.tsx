import { ToastProvider } from "@/components/ui";
import { ComposedExample, Demos } from "./_docs/Demos";
import { sections } from "./_docs/sections";
import { ThemeToggle } from "./_docs/ThemeToggle";

const REPO_URL = "https://github.com/ojaspatharkar/react-ui-kit";

const features = [
  { title: "Accessible", text: "WAI-ARIA patterns, full keyboard support, screen-reader labels." },
  { title: "Themeable", text: "Every colour is a CSS variable. Dark mode included." },
  { title: "Typed", text: "Written in TypeScript with exported prop types." },
  { title: "Tested", text: "Behaviour tests with Vitest and Testing Library, run in CI." },
];

export default function Home() {
  return (
    <ToastProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg">
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2 font-semibold tracking-tight text-fg">
            <span className="grid size-7 place-items-center rounded-lg bg-accent text-xs font-bold text-accent-fg">UI</span>
            React UI Kit
          </a>
          <div className="flex items-center gap-2">
            <a
              href={REPO_URL}
              className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-fg-muted hover:text-fg sm:inline-flex"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              GitHub
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-12 py-16 lg:grid-cols-[1fr_auto] lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">React · Next.js · Tailwind</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
              Accessible components, ready to drop in.
            </h1>
            <p className="mt-5 max-w-lg text-base text-fg-muted">
              Twelve hand-built React components with keyboard support, ARIA patterns, dark mode and tests. No UI
              library underneath, just React and Tailwind CSS.
            </p>
            <dl className="mt-10 grid max-w-xl gap-6 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="border-l-2 border-accent/40 pl-4">
                  <dt className="text-sm font-semibold text-fg">{f.title}</dt>
                  <dd className="mt-1 text-sm text-fg-muted">{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ComposedExample />
        </section>

        <div className="grid gap-12 border-t border-line py-16 lg:grid-cols-[180px_1fr]">
          <nav aria-label="Components" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-fg-subtle">Components</p>
              <ul className="flex flex-col gap-0.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="block rounded-md px-2 py-1 text-sm text-fg-muted hover:bg-muted hover:text-fg">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <main id="main" className="min-w-0">
            <Demos />
          </main>
        </div>
      </div>

      <footer className="border-t border-line py-8 text-center text-sm text-fg-muted">
        Built by <a href="https://github.com/ojaspatharkar" className="font-medium text-fg hover:text-accent">Ojas Patharkar</a> with
        React, Next.js and Tailwind CSS.
      </footer>
    </ToastProvider>
  );
}
