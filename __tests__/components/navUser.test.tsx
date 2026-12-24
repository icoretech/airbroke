import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { NavUser } from "@/components/layout/NavUser";
import { SidebarProvider } from "@/components/ui/sidebar";

const { pushMock, signOutMock } = vi.hoisted(() => ({
  pushMock: vi.fn(),
  signOutMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/projects",
  useRouter: () => ({ push: pushMock }),
}));
vi.mock("@/lib/auth/client", () => ({ authClient: { signOut: signOutMock } }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("leaves with a full page load only after sign-out succeeds", async () => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  const replaceMock = vi.fn();
  vi.stubGlobal("location", {
    href: "http://localhost/",
    replace: replaceMock,
  });

  render(
    <SidebarProvider>
      <NavUser user={{ name: "Sample User", email: "user@example.com" }} />
    </SidebarProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: /Sample User/ }));
  fireEvent.click(await screen.findByRole("menuitem", { name: "Log out" }));

  expect(signOutMock).toHaveBeenCalledOnce();
  expect(replaceMock).not.toHaveBeenCalled();
  signOutMock.mock.calls[0][0].fetchOptions.onSuccess();
  expect(replaceMock).toHaveBeenCalledExactlyOnceWith("/");
  expect(pushMock).not.toHaveBeenCalled();
});
