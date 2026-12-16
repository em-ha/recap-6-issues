import type { ArtPiece } from "../../types";

const widths = [
  ["phone", 390],
  ["desktop", 1280],
] as const;

export default function Screens({ piece }: { piece: ArtPiece }) {
  const screens = [
    ["Spotlight", "/"],
    ["Gallery", "/art-pieces"],
    ["Details", `/art-pieces/${piece.slug}`],
    ["Favorites", "/favorites"],
  ];

  return (
    <>
      <h2>Templates and pages</h2>
      <p>
        One shared template: title, centred column and bottom navigation. Each
        screen below is a separate copy of the app, so favorites start empty.
      </p>
      {screens.map(([name, path]) => (
        <div key={name}>
          <h3>{name}</h3>
          <div className="styleguide-screens">
            {widths.map(([device, width]) => (
              <div key={device} className={`styleguide-screen-${device}`}>
                <iframe
                  title={`${name}, ${device}`}
                  src={path}
                  width={width}
                  height={800}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
