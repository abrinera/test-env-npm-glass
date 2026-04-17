import "@abrinera/glassmorph/dist/index.css";
import { GlassButton, GlassCard } from "@abrinera/glassmorph";
import "./App.css";

function App() {
  return (
    <div className="app-bg era-glass">
      <div className="blob-green" />
      <div className="container">
        <p className="subtitle">Glassmorphism UI Components</p>

        {/* Cards Section */}
        <section className="section">
          <h2 className="section-title">Glass Cards</h2>
          <div className="card-grid">
            <GlassCard>
              <h3>Light Card</h3>
              <p>A beautiful frosted glass card on a light background. Perfect for dashboard widgets and content panels.</p>
            </GlassCard>

            <GlassCard dark>
              <h3>Dark Card</h3>
              <p>The same component with the <code>dark</code> prop. The glass adapts to dark backgrounds seamlessly.</p>
            </GlassCard>

            <GlassCard style={{ borderRadius: "24px", padding: "32px" }}>
              <h3>Custom Styles</h3>
              <p>You can pass any standard HTML div props like <code>style</code> and <code>className</code> to extend the component.</p>
            </GlassCard>
          </div>
        </section>

        {/* Buttons Section */}
        <section className="section">
          <h2 className="section-title">Glass Buttons</h2>
          <p className="hint">Hover over the buttons to see the glow effect ✨</p>
          <div className="button-row">
            <GlassButton>Default Button</GlassButton>
            <GlassButton dark>Dark Button</GlassButton>
            <GlassButton disabled>Disabled Button</GlassButton>
            <GlassButton onClick={() => alert("Clicked!")}>Click Me</GlassButton>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
