import { ModeCard } from "../components/home/ModeCard.jsx";

export function HomePage() {
  return (
    <section className="home-page">
      <div className="home-hero">
        <span className="eyebrow">Code-generated movement videos</span>
        <h1>Runner challenge video generator</h1>
        <p>
          Build long-form interactive fitness game videos with procedural scenes, obstacles,
          fallback 3D models, and browser-based preview/export.
        </p>
      </div>

      <div className="mode-grid">
        <ModeCard
          title="Long Video"
          status="Active"
          description="Generate runner-style long videos with intro, mission, tutorial, gameplay, distance logic, procedural obstacles, and export."
          to="/long-video"
        />
        <ModeCard
          title="Shorts Video"
          status="Coming Soon"
          description="A separate vertical workflow for short-form videos will be added after the long-video engine is stable."
          disabled
        />
      </div>
    </section>
  );
}

