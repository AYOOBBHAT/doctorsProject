/**
 * Stable-height fallback so Studio form layout does not jump
 * while a Cloudinary input resolves through Suspense.
 */
export function CloudinaryInputFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: 220,
        border: "1px dashed #cbd5e1",
        borderRadius: 6,
        padding: 16,
        color: "#64748b",
        fontSize: 13,
        display: "grid",
        placeItems: "center",
        background: "#f8fafc",
      }}
    >
      Loading Cloudinary media field…
    </div>
  );
}
