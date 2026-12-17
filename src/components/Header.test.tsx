import { act, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import Header from "./Header";

function renderHeader() {
  return render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );
}

test("shows the masthead before the navigation", () => {
  renderHeader();

  const masthead = screen.getByRole("heading", {
    level: 1,
    name: "Art Gallery",
  });
  const navigation = screen.getByRole("navigation");

  expect(
    masthead.compareDocumentPosition(navigation) &
      Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});

test("is large at the top of the page", () => {
  renderHeader();

  expect(screen.getByRole("banner")).not.toHaveClass("compact");
});

function scrollTo(y: number) {
  act(() => {
    Object.defineProperty(window, "scrollY", { value: y, configurable: true });
    window.dispatchEvent(new Event("scroll"));
  });
}

afterEach(() => {
  scrollTo(0);
  vi.restoreAllMocks();
});

test("stays large at 100px", () => {
  renderHeader();

  scrollTo(100);

  expect(screen.getByRole("banner")).not.toHaveClass("compact");
});

test("becomes compact after scrolling past 100px", () => {
  renderHeader();

  scrollTo(101);

  expect(screen.getByRole("banner")).toHaveClass("compact");
});

test("stays compact at 50px after being compact", () => {
  renderHeader();
  scrollTo(150);

  scrollTo(50);

  expect(screen.getByRole("banner")).toHaveClass("compact");
});

test("becomes large again at 10px or less", () => {
  renderHeader();
  scrollTo(150);

  scrollTo(10);

  expect(screen.getByRole("banner")).not.toHaveClass("compact");
});

test("listens passively to scrolling and removes the same listener on unmount", () => {
  const add = vi.spyOn(window, "addEventListener");
  const remove = vi.spyOn(window, "removeEventListener");
  const { unmount } = renderHeader();
  const [, listener, options] = add.mock.calls.find(
    ([type]) => type === "scroll"
  )!;

  expect(options).toEqual({ passive: true });

  unmount();

  expect(remove).toHaveBeenCalledWith("scroll", listener);
});
