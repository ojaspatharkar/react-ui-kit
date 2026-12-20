"use client";

import { useState } from "react";
import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Modal,
  Spinner,
  Switch,
  Tabs,
  Tooltip,
  useToast,
} from "@/components/ui";
import { Section } from "./Section";



/** A realistic screen built only from the kit's components. */
export function ComposedExample() {
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const [email, setEmail] = useState("ojas@example.com");
  const emailError = /^\S+@\S+\.\S+$/.test(email) ? undefined : "Enter a valid email address";

  const save = () => {
    if (emailError) return;
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast({ title: "Settings saved", description: "Your profile is up to date.", variant: "success" });
    }, 900);
  };

  return (
    <Card
      className="w-full max-w-md"
      title="Account settings"
      description="Everything on this card is built from the kit."
      footer={
        <div className="flex items-center justify-between">
          <Badge variant="success" dot>
            Pro plan
          </Badge>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">
              Cancel
            </Button>
            <Button size="sm" loading={saving} onClick={save}>
              Save changes
            </Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <Avatar name="Ojas Patharkar" size="lg" status="online" />
          <div>
            <p className="text-sm font-semibold text-fg">Ojas Patharkar</p>
            <p className="text-xs text-fg-muted">Front-end Engineer</p>
          </div>
        </div>
        <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} error={emailError} />
        <Switch label="Email notifications" defaultChecked />
        <Checkbox label="Weekly digest" description="A summary of activity every Monday." />
      </div>
    </Card>
  );
}

export function Demos() {
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-16">
      <Section
        id="button"
        title="Button"
        description="Five variants, three sizes and a loading state that disables the button and announces progress."
        a11y={["native <button>", "aria-busy", "focus-visible ring"]}
        code={`<Button>Primary</Button>
<Button variant="outline">Outline</Button>
<Button variant="danger" size="sm">Delete</Button>
<Button loading>Saving</Button>`}
      >
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button loading>Saving</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </Section>

      <Section
        id="input"
        title="Input"
        description="Label, hint and error are wired up automatically, so screen readers read the message with the field."
        a11y={["<label htmlFor>", "aria-invalid", "aria-describedby"]}
        code={`<Input label="Full name" hint="As shown on your ID" />
<Input label="Email" error="Enter a valid email address" />`}
      >
        <div className="grid w-full gap-6 sm:grid-cols-2">
          <Input label="Full name" placeholder="Ojas Patharkar" hint="As shown on your ID" required />
          <Input label="Email" defaultValue="ojas@" error="Enter a valid email address" />
        </div>
      </Section>

      <Section
        id="checkbox"
        title="Checkbox"
        description="A real checkbox input styled with Tailwind, so forms and keyboard behaviour work as usual."
        a11y={["native input", "Space to toggle", "described by text"]}
        code={`<Checkbox label="Accept terms" description="You can change this later." />`}
      >
        <div className="flex flex-col gap-4">
          <Checkbox label="Accept terms" description="You can change this later." defaultChecked />
          <Checkbox label="Subscribe to newsletter" />
          <Checkbox label="Disabled option" disabled />
        </div>
      </Section>

      <Section
        id="switch"
        title="Switch"
        description="Works controlled or uncontrolled, for on/off settings that apply right away."
        a11y={['role="switch"', "aria-checked", "clickable label"]}
        code={`<Switch label="Dark mode" defaultChecked />
<Switch label="Wi-Fi" checked={on} onCheckedChange={setOn} />`}
      >
        <div className="flex flex-col gap-4">
          <Switch label="Airplane mode" />
          <Switch label="Wi-Fi" defaultChecked />
          <Switch label="Disabled" disabled />
        </div>
      </Section>

      <Section
        id="tabs"
        title="Tabs"
        description="Follows the WAI-ARIA tabs pattern with roving focus. Try the arrow keys, Home and End."
        a11y={["role=tablist/tab/tabpanel", "← → Home End", "roving tabindex"]}
        code={`<Tabs items={[
  { id: "overview", label: "Overview", content: <p>…</p> },
  { id: "activity", label: "Activity", content: <p>…</p> },
]} />`}
      >
        <Tabs
          className="w-full"
          items={[
            { id: "overview", label: "Overview", content: <p className="text-sm text-fg-muted">Project summary, key numbers and recent changes.</p> },
            { id: "activity", label: "Activity", content: <p className="text-sm text-fg-muted">12 commits this week across 3 branches.</p> },
            { id: "settings", label: "Settings", content: <p className="text-sm text-fg-muted">Visibility, collaborators and integrations.</p> },
            { id: "billing", label: "Billing", content: null, disabled: true },
          ]}
        />
      </Section>

      <Section
        id="accordion"
        title="Accordion"
        description="Smooth CSS grid animation for any content height. Closed panels are inert, so focus skips them."
        a11y={["aria-expanded", "aria-controls", "inert when closed"]}
        code={`<Accordion multiple items={[
  { id: "a", title: "Is it accessible?", content: "Yes." },
]} />`}
      >
        <Accordion
          className="w-full"
          defaultOpen={["a11y"]}
          items={[
            { id: "a11y", title: "Is it accessible?", content: "Yes. Every component follows WAI-ARIA patterns and works with the keyboard alone." },
            { id: "theme", title: "Can I change the theme?", content: "All colours are CSS variables. Override them and every component follows." },
            { id: "deps", title: "Does it have dependencies?", content: "Only React. Styling is Tailwind CSS; there is no runtime CSS-in-JS." },
          ]}
        />
      </Section>

      <Section
        id="modal"
        title="Modal"
        description="Built on the native <dialog> element, so focus trapping, Escape and the inert background come from the browser."
        a11y={["<dialog> showModal()", "Esc to close", "aria-labelledby"]}
        code={`<Modal open={open} onClose={() => setOpen(false)}
  title="Delete project?"
  footer={<Button variant="danger">Delete</Button>}
/>`}
      >
        <Button variant="outline" onClick={() => setModalOpen(true)}>
          Open modal
        </Button>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Delete project?"
          description="This removes the project and all of its deployments."
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  setModalOpen(false);
                  toast({ title: "Project deleted", variant: "error" });
                }}
              >
                Delete
              </Button>
            </>
          }
        >
          <p className="text-fg-muted">You can&apos;t undo this action.</p>
        </Modal>
      </Section>

      <Section
        id="toast"
        title="Toast"
        description="Context-based notifications. Hovering pauses the timer, and errors are announced right away."
        a11y={["aria-live region", 'role="alert" for errors', "pause on hover"]}
        code={`const toast = useToast();
toast({ title: "Saved", variant: "success" });`}
      >
        <Button variant="outline" onClick={() => toast({ title: "Heads up", description: "Your trial ends in 3 days." })}>
          Default
        </Button>
        <Button variant="outline" onClick={() => toast({ title: "Changes saved", variant: "success" })}>
          Success
        </Button>
        <Button variant="outline" onClick={() => toast({ title: "Upload failed", description: "File is larger than 10 MB.", variant: "error" })}>
          Error
        </Button>
      </Section>

      <Section
        id="tooltip"
        title="Tooltip"
        description="Appears on hover and on keyboard focus, and Escape hides it."
        a11y={['role="tooltip"', "aria-describedby", "Esc to dismiss"]}
        code={`<Tooltip content="Copy link">
  <Button variant="outline">Share</Button>
</Tooltip>`}
      >
        {(["top", "bottom", "left", "right"] as const).map((p) => (
          <Tooltip key={p} content={`Tooltip on ${p}`} placement={p}>
            <Button variant="outline">{p[0].toUpperCase() + p.slice(1)}</Button>
          </Tooltip>
        ))}
      </Section>

      <Section
        id="badge"
        title="Badge"
        description="Small status labels, with an optional dot."
        code={`<Badge variant="success" dot>Deployed</Badge>`}
      >
        <Badge>Neutral</Badge>
        <Badge variant="accent">New</Badge>
        <Badge variant="success" dot>
          Deployed
        </Badge>
        <Badge variant="warning" dot>
          Pending
        </Badge>
        <Badge variant="danger">Failed</Badge>
        <Spinner />
      </Section>

      <Section
        id="avatar"
        title="Avatar"
        description="Shows an image, or initials on a gradient when there isn't one. An optional status dot is included."
        a11y={["alt / aria-label", "status labelled"]}
        code={`<Avatar name="Ojas Patharkar" status="online" />`}
      >
        <Avatar name="Ojas Patharkar" size="sm" />
        <Avatar name="Priya Sharma" status="online" />
        <Avatar name="Arjun Mehta" size="lg" status="offline" />
        <div className="flex -space-x-2">
          {["Neha Rao", "Kabir Singh", "Isha Kapoor"].map((n) => (
            <Avatar key={n} name={n} size="sm" className="[&>span:first-child]:ring-2 [&>span:first-child]:ring-surface" />
          ))}
        </div>
      </Section>

      <Section
        id="card"
        title="Card"
        description="A container with an optional header and footer. The composed example at the top is a Card."
        code={`<Card title="Usage" description="This month" footer={…}>
  …
</Card>`}
      >
        <Card className="w-72" title="Bandwidth" description="December 2026" footer={<span className="text-xs text-fg-muted">Resets in 11 days</span>}>
          <p className="text-3xl font-semibold tracking-tight text-fg">
            68.4 <span className="text-base font-normal text-fg-muted">/ 100 GB</span>
          </p>
          <div className="mt-3 h-2 rounded-full bg-muted" role="progressbar" aria-valuenow={68} aria-valuemin={0} aria-valuemax={100} aria-label="Bandwidth used">
            <div className="h-full w-[68%] rounded-full bg-accent" />
          </div>
        </Card>
      </Section>
    </div>
  );
}
