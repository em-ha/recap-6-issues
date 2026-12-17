const gaps = [
  "Component sizes (such as 14rem and 36px) and border widths are not tokens.",
  "There are no screen-size breakpoints.",
  "On Spotlight, the favorite button sits at the edge of the column, away from a narrower artwork.",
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
