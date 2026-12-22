export default function Loading() {
  return (
    <div
      aria-label="جاري التحميل"
      aria-live="polite"
      className="loading-shell"
      dir="rtl"
      role="status"
    >
      <div className="loading-card">
        <span aria-hidden="true" className="loading-card-glow" />

        <div aria-hidden="true" className="loading-spinner-wrap">
          <span className="loading-ring-outer" />
          <span className="loading-ring-inner" />
          <span className="loading-orb-core" />
        </div>

        <div aria-hidden="true" className="loading-dots">
          <span className="loading-dot" />
          <span className="loading-dot" />
          <span className="loading-dot" />
        </div>

        <p className="loading-text">جاري التحميل...</p>
      </div>
    </div>
  );
}
