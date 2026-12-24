import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import ToolboxCurl from "@/components/occurrence/toolbox/Curl";
import ToolboxReplay from "@/components/occurrence/toolbox/Replay";
import { performReplay } from "@/lib/actions/occurrenceActions";

vi.mock("@/lib/actions/occurrenceActions", () => ({ performReplay: vi.fn() }));

describe("occurrence toolbox controls", () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  test("keeps missing request controls disabled with an explanation", () => {
    render(
      <>
        <ToolboxCurl request={null} />
        <ToolboxReplay occurrenceId="o1" available={false} />
      </>,
    );
    expect(
      screen.getByRole("button", { name: "Copy" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(
      screen
        .getByRole("button", { name: "Perform Request" })
        .hasAttribute("disabled"),
    ).toBe(true);
    expect(
      screen.getAllByPlaceholderText("No valid HTTP request was recorded."),
    ).toHaveLength(2);
  });

  test("shows the generated command in the real read-only textarea", () => {
    render(
      <ToolboxCurl
        request={{
          url: "https://example.com/sample",
          method: "POST",
          headers: { Accept: "application/json" },
        }}
      />,
    );
    const output = screen.getByRole("textbox", {
      name: "Generated cURL command",
    });
    expect(output.textContent).toBe(
      "curl --disable --globoff --proto '=http,https' -v -X 'POST' --url 'https://example.com/sample' -H 'Accept: application/json'",
    );
    expect(output.hasAttribute("readonly")).toBe(true);
    expect(
      screen.getByRole("button", { name: "Copy" }).hasAttribute("disabled"),
    ).toBe(false);
  });

  test("asks for the headers only when the recorded method is HEAD", () => {
    render(
      <ToolboxCurl
        request={{ url: "https://example.com/", method: "HEAD", headers: {} }}
      />,
    );
    expect(
      screen.getByRole("textbox", { name: "Generated cURL command" })
        .textContent,
    ).toBe(
      "curl --disable --globoff --proto '=http,https' -v --head --url 'https://example.com/'",
    );
  });

  test("quotes apostrophes in recorded URL and header arguments", () => {
    render(
      <ToolboxCurl
        request={{
          url: "https://example.com/it's",
          method: "GET",
          headers: { accept: "a'b" },
        }}
      />,
    );
    expect(
      screen.getByRole("textbox", { name: "Generated cURL command" })
        .textContent,
    ).toContain("--url 'https://example.com/it'\\''s' -H 'accept: a'\\''b'");
  });

  test("the real replay button sends the recorded request and displays its result", async () => {
    vi.mocked(performReplay).mockResolvedValue({ ok: true, status: 204 });
    render(<ToolboxReplay occurrenceId="o1" available />);
    fireEvent.click(screen.getByRole("button", { name: "Perform Request" }));
    await waitFor(() =>
      expect(
        screen.getByRole("textbox", { name: "Replay response output" })
          .textContent,
      ).toBe("HTTP Status Code: 204\nBody hidden"),
    );
    expect(performReplay).toHaveBeenCalledWith("o1");
  });
});
