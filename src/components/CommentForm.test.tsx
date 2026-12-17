import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import CommentForm from "./CommentForm";

test("shows a text field and a submit button", () => {
  render(<CommentForm onSubmitComment={() => {}} />);

  expect(screen.getByRole("textbox", { name: "Comment" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Add comment" })).toHaveAttribute(
    "type",
    "submit"
  );
});

test("submits the trimmed text and clears the field", async () => {
  const onSubmitComment = vi.fn();
  render(<CommentForm onSubmitComment={onSubmitComment} />);
  const field = screen.getByRole("textbox", { name: "Comment" });

  await userEvent.type(field, "  Great light  ");
  await userEvent.click(screen.getByRole("button", { name: "Add comment" }));

  expect(onSubmitComment).toHaveBeenCalledTimes(1);
  expect(onSubmitComment).toHaveBeenCalledWith("Great light");
  expect(field).toHaveValue("");
});

test("disables the button while the field is empty or only spaces", async () => {
  render(<CommentForm onSubmitComment={() => {}} />);
  const field = screen.getByRole("textbox", { name: "Comment" });
  const button = screen.getByRole("button", { name: "Add comment" });

  expect(button).toBeDisabled();
  await userEvent.type(field, "   ");
  expect(button).toBeDisabled();
  await userEvent.type(field, "Nice");
  expect(button).toBeEnabled();
});

test("does not submit an empty comment with Enter", async () => {
  const onSubmitComment = vi.fn();
  render(<CommentForm onSubmitComment={onSubmitComment} />);
  const field = screen.getByRole("textbox", { name: "Comment" });

  await userEvent.type(field, "{Enter}");
  await userEvent.type(field, "   {Enter}");

  expect(onSubmitComment).not.toHaveBeenCalled();
});

test("puts the label above the field", () => {
  render(<CommentForm onSubmitComment={() => {}} />);
  const label = screen.getByText("Comment");
  const field = screen.getByRole("textbox", { name: "Comment" });

  expect(
    label.compareDocumentPosition(field) & Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});
