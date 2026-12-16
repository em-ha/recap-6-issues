const gaps = [
  "The text input, submit button and Back link have no styles of their own.",
  "Only the favorite button has a custom focus style.",
  "Several similar greys (ink, grey dark, grey mid, grey light) have no defined roles.",
  "Component sizes (such as 14rem and 2.5rem) and border widths are not tokens.",
  "There are no screen-size breakpoints.",
  "On Spotlight, the favorite button sits at the edge of the column, away from a narrower artwork.",
  "Loading and error messages are written inside App.tsx and have no styles.",
];

export default function Gaps() {
  return (
    <>
      <h2>Gaps</h2>
      <ul>
        {gaps.map((gap) => (
          <li key={gap}>{gap}</li>
        ))}
      </ul>
    </>
  );
}
