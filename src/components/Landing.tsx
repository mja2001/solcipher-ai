import './Landing.css'

interface LandingProps {
  onGetStarted: () => void
}

export default function Landing({ onGetStarted }: LandingProps) {
  return (
    <div className="landing">
      {/* Home Section */}
      <section id="home" className="landing-section hero-section">
        <div className="hero-content">
          <div className="hero-badges">
            <span className="badge-pill">🔐 Zero-Upload DLP</span>
            <span className="badge-pill">🛡️ AES-256 Encryption</span>
            <span className="badge-pill">⚡ Zero Data Leakage</span>
          </div>
          <h1 className="hero-headline">
            The Autonomous DLP Agent<br />
            <span className="gradient-text">That Never Sends Your Data</span>
          </h1>
          <p className="hero-description">
            SolCipher AI scans, redacts, and encrypts sensitive business files entirely inside your browser. 
            Eliminates IDs, IBANs, API secrets, and PCI card numbers — never leaving your device.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={onGetStarted}>
              🚀 Launch the Agent
            </button>
            <button className="btn btn-secondary" onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>
              See How It Works →
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">0 bytes</div>
              <div className="stat-label">Uploaded</div>
            </div>
            <div className="stat">
              <div className="stat-value">AES-256</div>
              <div className="stat-label">Encryption</div>
            </div>
            <div className="stat">
              <div className="stat-value">310K</div>
              <div className="stat-label">Patterns</div>
            </div>
            <div className="stat">
              <div className="stat-value">6+</div>
              <div className="stat-label">Frameworks</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" className="landing-section how-section">
        <h2>How It Works</h2>
        <div className="how-grid">
          <div className="how-card">
            <div className="how-icon">📤</div>
            <h3>Upload</h3>
            <p>Drag and drop your sensitive files. They stay on your device — no server upload.</p>
          </div>
          <div className="how-card">
            <div className="how-icon">🔍</div>
            <h3>Scan Locally</h3>
            <p>Autonomous agent detects PII, secrets, and compliance violations in real-time.</p>
          </div>
          <div className="how-card">
            <div className="how-icon">✅</div>
            <h3>Review Results</h3>
            <p>Get risk assessment, findings, and audit trail. Encrypt or redact as needed.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="landing-section team-section">
        <h2>Built By</h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-avatar">
              <img 
                src="/alayham.jpg" 
                alt="Alayham Almajali"
                className="avatar-img"
              />
            </div>
            <h3>Alayham Almajali</h3>
            <p className="team-title">Founder & Builder</p>
            <p className="team-bio">
              Builder of SolCipher AI — autonomous zero-upload DLP vault with AES-256-GCM encryption, UAE FPDL compliance, and Solana attestation.
            </p>
            <a href="mailto:alayham@solcipher.site" className="team-email">
              alayham@solcipher.site
            </a>
            <div className="team-social">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                in
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub">
                gh
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
