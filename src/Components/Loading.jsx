export default function Loading() {
  return (
    <div className="loading-shell" aria-live="polite" aria-label="Loading">
      <div className="loading-card">
        <div className="loading-orb">
          <span className="loading-orb-core" />
        </div>

        <div className="loading-dots" aria-hidden="true">
          <span className="loading-dot" />
          <span className="loading-dot" />
          <span className="loading-dot" />
        </div>

        <p className="loading-text">Loading...</p>
      </div>
    </div>
  );
}
