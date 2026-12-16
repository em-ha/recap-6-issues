# Plan: issue 10, Comments for Art Pieces

## Context

Visitors can mark art pieces as favorites but cannot note their thoughts on them. Issue 10 adds a comment section to the details page. Comments live in the existing per-piece state in `App`, next to `isFavorite`.

## Goal

As an art enthusiast I want to write comments on art pieces, so that I can note down my thoughts and ideas about the work.

## Acceptance criteria and tests

In this order.

1. A "Comments" section with the list of this piece's comments, newest first.
   - `src/App.test.tsx`: `shows a Comments section on the details page`
   - `src/components/Comments.test.tsx`: `lists the comments in the given order`, `shows No comments yet without comments`
2. Each comment's text is displayed.
   - `Comments.test.tsx`: `shows the text of each comment`
3. Each comment's date and time are displayed (DD/MM/YYYY and the time, `toLocaleString("en-GB")`).
   - `Comments.test.tsx`: `shows the date and time of each comment`
4. A form with a text field and a submit button.
   - `src/components/CommentForm.test.tsx`: `shows a text field and a submit button`
   - `App.test.tsx`: `shows the comment form on the details page`
5. Submitting adds the comment to this piece only.
   - `CommentForm.test.tsx`: `submits the trimmed text and clears the field`
   - `App.test.tsx`: `adds a submitted comment to the list`, `lists the newest comment first`, `adds the comment only to that art piece`, `keeps the comments when a piece is marked as favorite`
6. Empty comments cannot be submitted (spaces only counts as empty).
   - `CommentForm.test.tsx`: `disables the button while the field is empty or only spaces`, `does not submit an empty comment with Enter`

## Files

- `src/types.ts`: add `ArtPieceComment = { text: string; date: string }`; add `comments: ArtPieceComment[]` to `ArtPieceInfo`.
- `src/components/Comments.tsx` (new): `<section>` with the heading "Comments", then `<ul className="comments">` with text and `<time dateTime>`, or "No comments yet".
- `src/components/CommentForm.tsx` (new): `<form className="comment-form">` with a labeled "Comment" input and an "Add comment" button, disabled while the trimmed text is empty.
- `src/components/ArtPieceDetails.tsx`: new props `comments` and `onAddComment`; render `Comments` and `CommentForm` below the Back link.
- `src/App.tsx`: add `getComments(slug)` and `addComment(slug, text)`, which prepends `{ text, date: new Date().toISOString() }`; `toggleFavorite` creates new entries with `comments: []`; pass both to `ArtPieceDetails`.
- `src/components/Comments.test.tsx`, `src/components/CommentForm.test.tsx` (new), `src/App.test.tsx` (new tests only).

The `.comments` and `.comment-form` styles already exist in `src/styles.css`.

### Changes to existing tests

- `src/components/ArtPieceDetails.test.tsx`: the `renderDetails` helper passes the two new props (`comments={[]}`, `onAddComment={() => {}}`). Without them the type check fails. No test or assertion changes.

## Out of scope

Persisting comments (they reset on reload), editing or deleting comments, author names, comments outside the details page, character limits, restyling, new dependencies.

## Open questions

None. Decided with the user:

- The submit button is disabled while the field is empty or only spaces.
- A piece without comments shows "No comments yet".
- Comments are listed newest first.

## Verification

`npm run check`, `npm run lint`, `npm run format:check`, `npm run test:run`, `npm run coverage`, `npm run build`. By hand in `npm run dev`: add two comments to a piece, check the order and date, open another piece and check it has none.

## After approval

Only: create `feature/10-comments-for-art-pieces` from `main`, save this plan as `docs/plans/10-comments-for-art-pieces.md`, commit that file only. Then stop.
