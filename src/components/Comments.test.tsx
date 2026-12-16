import { render, screen } from "@testing-library/react";

import Comments from "./Comments";

const comments = [
  { text: "Newer thought", date: "2026-02-03T14:30:00.000Z" },
  { text: "Older thought", date: "2026-01-02T09:15:00.000Z" },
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

  for (const comment of comments) {
    const time = screen.getByText(new Date(comment.date).toLocaleString());
    expect(time).toHaveAttribute("datetime", comment.date);
  }
});
