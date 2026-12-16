import { useState, type SubmitEvent } from "react";

type CommentFormProps = {
  onSubmitComment: (text: string) => void;
};

export default function CommentForm({ onSubmitComment }: CommentFormProps) {
  const [text, setText] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitComment(text.trim());
    setText("");
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label htmlFor="comment">Comment</label>
      <input
        id="comment"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" disabled={text.trim() === ""}>
        Add comment
      </button>
    </form>
  );
}
