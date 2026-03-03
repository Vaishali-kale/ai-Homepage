export default function Process() {
  return (
    <section className="process">
      <h2 className="process-title">OUR PROCESS</h2>

      <div className="process-grid">

        <div className="process-card">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
            alt="Discovery"
          />
          <div className="overlay">
            <div className="number">01</div>
            <h3>Discovery & Strategy</h3>
            <p>Understand challenges and design a strategic AI roadmap.</p>
          </div>
        </div>

        <div className="process-card">
          <img
            src="https://images.unsplash.com/photo-1581090700227-4c4f50f79c60?auto=format&fit=crop&w=1200&q=80"
            alt="Design"
          />
          <div className="overlay">
            <div className="number">02</div>
            <h3>Design & Prototype</h3>
            <p>Detailed wireframes and interactive prototypes.</p>
          </div>
        </div>

        <div className="process-card">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
            alt="Development"
          />
          <div className="overlay">
            <div className="number">03</div>
            <h3>Development & Testing</h3>
            <p>Rigorous testing and continuous collaboration.</p>
          </div>
        </div>

        <div className="process-card">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80"
            alt="Launch"
          />
          <div className="overlay">
            <div className="number">04</div>
            <h3>Launch & Growth</h3>
            <p>Deploy and optimize for continued success.</p>
          </div>
        </div>

      </div>
    </section>
  );
}