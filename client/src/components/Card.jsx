export function Card({ children, style }) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "1.25rem",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
        marginBottom: "1rem",
        ...style
      }}
    >
      {children}
    </div>
  );
}