import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  Avatar,
  Button,
  Checkbox,
  Input,
  Modal,
  Switch,
  Tabs,
  ToastProvider,
  Tooltip,
  useToast,
} from "..";

describe("Button", () => {
  it("calls onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is disabled and busy while loading", async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Save</Button>);
    const button = screen.getByRole("button", { name: /save/i });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("Input", () => {
  it("links the label and the error message to the field", () => {
    render(<Input label="Email" error="Enter a valid email address" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid email address");
  });

  it("shows the hint when there is no error", () => {
    render(<Input label="Name" hint="As shown on your ID" />);
    expect(screen.getByLabelText("Name")).toHaveAccessibleDescription("As shown on your ID");
  });
});

describe("Checkbox", () => {
  it("toggles when its label is clicked", async () => {
    render(<Checkbox label="Accept terms" />);
    const box = screen.getByRole("checkbox", { name: "Accept terms" });
    await userEvent.click(screen.getByText("Accept terms"));
    expect(box).toBeChecked();
  });
});

describe("Switch", () => {
  it("toggles aria-checked and reports changes", async () => {
    const onChange = vi.fn();
    render(<Switch label="Wi-Fi" onCheckedChange={onChange} />);
    const sw = screen.getByRole("switch", { name: "Wi-Fi" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    await userEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("follows the controlled value", async () => {
    render(<Switch label="Locked" checked={false} />);
    const sw = screen.getByRole("switch");
    await userEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "false");
  });
});

describe("Tabs", () => {
  const items = [
    { id: "a", label: "One", content: "First panel" },
    { id: "b", label: "Two", content: "Second panel" },
    { id: "c", label: "Three", content: "Third panel", disabled: true },
  ];

  it("shows the selected panel on click", async () => {
    render(<Tabs items={items} />);
    await userEvent.click(screen.getByRole("tab", { name: "Two" }));
    expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Second panel");
  });

  it("moves with arrow keys and skips disabled tabs", async () => {
    render(<Tabs items={items} />);
    await userEvent.click(screen.getByRole("tab", { name: "One" }));
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Two" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "One" })).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Two" })).toHaveFocus();
  });

  it("uses roving tabindex", () => {
    render(<Tabs items={items} />);
    expect(screen.getByRole("tab", { name: "One" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute("tabindex", "-1");
  });
});

describe("Accordion", () => {
  const items = [
    { id: "a", title: "First", content: "A" },
    { id: "b", title: "Second", content: "B" },
  ];

  it("opens one panel at a time by default", async () => {
    render(<Accordion items={items} />);
    const first = screen.getByRole("button", { name: "First" });
    const second = screen.getByRole("button", { name: "Second" });
    await userEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("can open several panels with `multiple`", async () => {
    render(<Accordion items={items} multiple />);
    await userEvent.click(screen.getByRole("button", { name: "First" }));
    await userEvent.click(screen.getByRole("button", { name: "Second" }));
    expect(screen.getByRole("button", { name: "First" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Second" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("Modal", () => {
  function Harness() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Delete project?" description="Can't be undone." />
      </>
    );
  }

  it("opens with an accessible name and closes from the close button", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    const dialog = screen.getByRole("dialog", { name: "Delete project?" });
    expect(dialog).toHaveAttribute("open");
    expect(dialog).toHaveAccessibleDescription("Can't be undone.");
    await userEvent.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(dialog).not.toHaveAttribute("open");
  });
});

describe("Toast", () => {
  function Trigger() {
    const toast = useToast();
    return <button onClick={() => toast({ title: "Saved", duration: 1000 })}>Notify</button>;
  }

  it("shows a toast and removes it after its duration", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Notify" }));
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.queryByText("Saved")).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it("throws a clear error outside the provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Trigger />)).toThrow(/ToastProvider/);
  });
});

describe("Tooltip", () => {
  it("describes its trigger on focus and hides on Escape", async () => {
    render(
      <Tooltip content="Copy link">
        <Button>Share</Button>
      </Tooltip>,
    );
    await userEvent.tab();
    const trigger = screen.getByRole("button", { name: "Share" });
    expect(trigger).toHaveAccessibleDescription("Copy link");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});

describe("Avatar", () => {
  it("falls back to initials with an accessible name", () => {
    render(<Avatar name="Ojas Patharkar" />);
    expect(screen.getByRole("img", { name: "Ojas Patharkar" })).toHaveTextContent("OP");
  });
});
