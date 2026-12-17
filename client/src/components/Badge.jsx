const PRIORITY_COLORS = {
  low: { background: "#d1fae5", color: "#065f46" },
  medium: { background: "#fef3c7", color: "#92400e" },
  high: { background: "#fee2e2", color: "#991b1b" }
};

export function Badge({ priority }) {
  const colors = PRIORITY_COLORS[priority] || { background: "#e5e7eb", color: "#374151" };

  return (
    <span
      style={{
        display: "inline-block",
        padding: "0.2rem 0.6rem",
        borderRadius: "999px",
        fontSize: "0.75rem",
        fontWeight: 600,
        textTransform: "uppercase",
        backgroundColor: colors.background,
        color: colors.color
      }}
    >
      {priority}
    </span>
  );
}