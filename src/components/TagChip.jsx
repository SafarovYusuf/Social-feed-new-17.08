export default function TagChip({ label, primary = false, onRemove }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
        primary ? "bg-accent-light text-accent" : "bg-line/70 text-ink/70"
      }`}
    >
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${label} tegini olib tashlash`}
          className="ml-1 leading-none hover:opacity-70"
        >
          ×
        </button>
      )}
    </span>
  );
}
