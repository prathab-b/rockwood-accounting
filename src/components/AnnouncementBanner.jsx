import { useState } from "react";

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(
    () => new Date() < new Date(2027, 0, 4)
  );

  if (!visible) return null;

  return (
    <aside
      className="announcement-banner"
      aria-label="Holiday closure announcement"
    >
      <div className="container announcement-banner-inner">
        <p>
          <strong className="announcement-label">
            Holiday Closure
          </strong>
          Our office will be closed December 24, 2026 through
          January 3, 2027. We'll reopen Monday, January 4, 2027.
        </p>

        <button
          type="button"
          className="announcement-dismiss"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
        >
          ×
        </button>
      </div>
    </aside>
  );
}