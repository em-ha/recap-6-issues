import { render, screen } from "@testing-library/react";

import Comments from "./Comments";

// without "Z", so these are local times in every time zone
const comments = [
  { text: "Newer thought", date: "2026-02-03T14:30:00" },
  { text: "Older thought", date: "2026-01-02T09:15:00" },
];

test("shows No comments yet without comments", () => {
  render(<Comments comments={[]} />);

  expect(screen.getByText("No comments yet")).toBeInTheDocument();
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
});

test("lists the comments in the given order", () => {
  render(<Comments comments={comments} />);

  const items = screen.getAllByRole("listitem");
  expect(items).toHaveLength(2);
  expect(items[0]).toHaveTextContent("Newer thought");
  expect(items[1]).toHaveTextContent("Older thought");
});

test("shows the text of each comment", () => {
  render(<Comments comments={comments} />);

  for (const comment of comments) {
    expect(screen.getByText(comment.text)).toBeInTheDocument();
  }
});

test("shows the date and time of each comment", () => {
  render(<Comments comments={comments} />);

  expect(screen.getByText("03/02/2026, 14:30:00")).toHaveAttribute(
    "datetime",
    comments[0].date
  );
  expect(screen.getByText("02/01/2026, 09:15:00")).toHaveAttribute(
    "datetime",
    comments[1].date
  );
});

test("puts the date after the text of each comment", () => {
  render(<Comments comments={comments} />);

  const items = screen.getAllByRole("listitem");

  items.forEach((item, index) => {
    expect(item.firstChild?.textContent).toBe(comments[index].text);
    expect(item.lastChild).toBe(item.querySelector("time"));
  });
});
