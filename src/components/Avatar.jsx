export default function Avatar({ src, name = "", size = 40 }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const style = { width: size, height: size };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        style={style}
        className="rounded-full object-cover ring-1 ring-line"
      />
    );
  }

  return (
    <div
      style={style}
      className="rounded-full bg-accent-light text-accent flex items-center justify-center font-semibold ring-1 ring-line"
    >
      {initials || "?"}
    </div>
  );
}
