import styles from "../styles.css?raw";

// read from the stylesheet, so no value is typed twice
const tokens = [...styles.matchAll(/(--[a-z0-9-]{1,40}): ([^;]{1,80});/g)].map(
  ([, name, value]) => ({ name, value })
);

function Sample({ name }: { name: string }) {
  const value = `var(${name})`;

  if (name.startsWith("--color"))
    return <span className="styleguide-swatch" style={{ background: value }} />;
  if (name.startsWith("--space"))
    return <span className="styleguide-space" style={{ width: value }} />;
  if (name.startsWith("--radius"))
    return (
      <span className="styleguide-swatch" style={{ borderRadius: value }} />
    );
  if (name === "--font-serif" || name === "--font-sans")
    return <span style={{ fontFamily: value }}>Art Gallery</span>;
  if (name.startsWith("--font-size"))
    return <span style={{ fontSize: value }}>Art Gallery</span>;
  if (name.startsWith("--letter-spacing"))
    return <span style={{ letterSpacing: value }}>Art Gallery</span>;
  if (name.startsWith("--blur"))
    return <span style={{ filter: `blur(${value})` }}>Art Gallery</span>;
  if (name.startsWith("--saturation"))
    return (
      <span
        className="styleguide-swatch"
        style={{
          background: "var(--color-highlight)",
          filter: `saturate(${value})`,
        }}
      />
    );
  if (name.startsWith("--shadow"))
    return <span className="styleguide-swatch" style={{ boxShadow: value }} />;
  if (name.startsWith("--glow"))
    return (
      <span
        className="styleguide-swatch"
        style={{ background: "var(--color-highlight)", opacity: value }}
      />
    );
  if (name.startsWith("--duration"))
    return <span style={{ transitionDuration: value }}>Art Gallery</span>;
  return (
    <span style={{ display: "block", lineHeight: value }}>
      Two lines of
      <br />
      body text
    </span>
  );
}

export default function Tokens() {
  return (
    <table className="styleguide-tokens">
      <thead>
        <tr>
          <th>Token</th>
          <th>Value</th>
          <th>Sample</th>
        </tr>
      </thead>
      <tbody>
        {tokens.map(({ name, value }) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
            </td>
            <td>{value}</td>
            <td>
              <Sample name={name} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
