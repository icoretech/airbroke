import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { CodeBlock } from "@/components/common/CodeBlock";
import CopyToClipboardButton from "@/components/common/CopyToClipboardButton";
import ClipboardButton from "@/components/occurrence/ClipboardButton";
import ToolboxCurl from "@/components/occurrence/toolbox/Curl";

const buttons = [
  {
    name: "CopyToClipboardButton",
    element: <CopyToClipboardButton value="sample text" size="icon-sm" />,
  },
  {
    name: "CodeBlock",
    element: <CodeBlock language="text" code="sample text" />,
  },
  {
    name: "ClipboardButton",
    element: <ClipboardButton json="sample text" text />,
  },
  {
    name: "ToolboxCurl",
    element: (
      <ToolboxCurl
        request={{ url: "https://example.com/", method: "GET", headers: {} }}
      />
    ),
  },
];

function stubExecCommand(result: boolean) {
  const copied: string[] = [];
  Object.defineProperty(document, "execCommand", {
    configurable: true,
    value: (command: string) => {
      const active = document.activeElement;
      if (command === "copy" && active instanceof HTMLTextAreaElement) {
        copied.push(
          active.value.slice(active.selectionStart, active.selectionEnd),
        );
      }
      return result;
    },
  });
  return copied;
}

const clickCopy = async () => {
  const button = screen.getByRole("button", { name: /^Copy/ });
  await act(async () => fireEvent.click(button));
  return button;
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(document, "execCommand");
});

describe.each(buttons)("$name", ({ element }) => {
  test("confirms a successful copy", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(element);
    await clickCopy();
    expect(writeText).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Copied!" })).toBeDefined();
  });

  test("reports a rejected copy instead of confirming it", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(element);
    await clickCopy();
    expect(screen.queryByRole("button", { name: "Copied!" })).toBeNull();
    expect(screen.getByText("Copy failed")).toBeDefined();
  });

  test("copies without navigator.clipboard, as on plain HTTP", async () => {
    vi.stubGlobal("navigator", {});
    const copied = stubExecCommand(true);
    render(element);
    const textareas = document.querySelectorAll("textarea").length;
    await clickCopy();
    expect(copied).toHaveLength(1);
    expect(copied[0]).toMatch(/^(sample text|curl .+)$/);
    expect(screen.getByRole("button", { name: "Copied!" })).toBeDefined();
    expect(document.querySelectorAll("textarea")).toHaveLength(textareas);
  });

  test("reports a failed fallback", async () => {
    vi.stubGlobal("navigator", {});
    stubExecCommand(false);
    render(element);
    await clickCopy();
    expect(screen.getByText("Copy failed")).toBeDefined();
  });
});

test("the fallback selects inside an open dialog and returns focus to the button", async () => {
  vi.stubGlobal("navigator", {});
  const copied = stubExecCommand(true);
  render(
    <div role="dialog">
      <CopyToClipboardButton value="sample text" />
    </div>,
  );
  const append = vi.spyOn(screen.getByRole("dialog"), "append");
  screen.getByRole("button").focus();
  const button = await clickCopy();
  expect(append).toHaveBeenCalledOnce();
  expect(copied).toEqual(["sample text"]);
  expect(document.activeElement).toBe(button);
});
