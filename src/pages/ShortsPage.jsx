import { Link } from "react-router-dom";

export function ShortsPage() {
  return (
    <section className="shorts-page">
      <div className="panel centered-panel">
        <span className="eyebrow">Coming Soon</span>
        <h1>Shorts Video</h1>
        <p>The vertical Shorts workflow is intentionally disabled in this foundation.</p>
        <Link className="secondary-button" to="/">
          Back Home
        </Link>
      </div>
    </section>
  );
}

