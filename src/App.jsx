import './App.css'

const iconPaths = {
  arrow: (
    <>
      <path d="M7 17 17 7M7 7h10v10" />
    </>
  ),
  branch: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="6" cy="19" r="2" />
      <path d="M6 7v10M18 8a6 6 0 0 1-6 6H8" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  cloud: (
    <>
      <path d="M20 16.2A4.5 4.5 0 0 0 18 7.5h-1.2A7 7 0 0 0 3 10a5 5 0 0 0 2 9h14" />
      <path d="m12 12-3 3h2v4l4-5h-2v-2Z" />
    </>
  ),
  code: (
    <>
      <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12" />
    </>
  ),
  github: (
    <>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.9 1.4a13.5 13.5 0 0 0-7.1 0C5 1.1 3.8 1.5 3.8 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 2.3 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2 0-2.8a2 2 0 0 0-3 0Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.8C14 4 20 3 20 3s-1 6-5.2 9a22 22 0 0 1-3.8 3Z" />
      <path d="M9 12H5s.5-3 3-4c1.4-.6 3-.5 3-.5m1 7.5v4s3-.5 4-3c.6-1.4.5-3 .5-3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" />
      <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
    </>
  ),
}

function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width={size}
    >
      {iconPaths[name]}
    </svg>
  )
}

const pipelineSteps = [
  { icon: 'github', label: 'Push to GitHub', detail: 'main · commit 8f2a1c' },
  { icon: 'code', label: 'Build & test', detail: 'Checks passed · 1m 24s' },
  { icon: 'shield', label: 'Quality gate', detail: 'All systems green' },
  { icon: 'cloud', label: 'Deploy to Azure', detail: 'Production · just now' },
]

const features = [
  {
    icon: 'branch',
    title: 'Ship on every commit',
    description:
      'Connect your repository and let a reliable pipeline take care of build, test, and release.',
  },
  {
    icon: 'shield',
    title: 'Confidence built in',
    description:
      'Run checks before release, keep secrets out of source, and promote only healthy builds.',
  },
  {
    icon: 'cloud',
    title: 'Made for Azure',
    description:
      'Go from a React app to a globally available Azure Static Web App with a clear path to scale.',
  },
]

function App() {
  return (
    <main>
      <header className="topbar">
        <a aria-label="Cloudship home" className="brand" href="#home">
          <span className="brand-mark">
            <Icon name="cloud" size={21} />
          </span>
          <span>cloudship<span className="brand-period">.</span></span>
        </a>
        <nav aria-label="Main navigation" className="nav-links">
          <a href="#workflow">Workflow</a>
          <a href="#stack">Why Cloudship</a>
          <a href="#launch">Azure guide</a>
        </nav>
        <a className="nav-cta" href="#workflow">
          See how it works <Icon name="arrow" size={15} />
        </a>
      </header>

      <section className="hero page-width" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            YOUR NEXT DEPLOY, SIMPLIFIED
          </div>
          <h1>
            From <span className="highlight">commit</span> to cloud.
            <br />
            Deployed by Abdullah!
          </h1>
          <p className="hero-description">
            A modern React app deserves a modern way to ship. Build, test, and
            deploy to Azure automatically—with a CI/CD pipeline that keeps
            every release moving.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#workflow">
              Explore the pipeline <Icon name="arrow" size={17} />
            </a>
            <a className="button button-quiet" href="#stack">
              Meet your new workflow <Icon name="chevron" size={17} />
            </a>
          </div>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true">
              <span>R</span><span>✦</span><span>✓</span>
            </span>
            <span>Built for developers who would rather build.</span>
          </div>
        </div>

        <div aria-label="Example successful Azure deployment pipeline" className="deploy-card">
          <div className="card-topline">
            <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
            <span className="terminal-label">DEPLOYMENT OVERVIEW</span>
            <span className="live-indicator"><span /> LIVE</span>
          </div>
          <div className="deployment-heading">
            <div>
              <p className="muted-label">PRODUCTION RELEASE</p>
              <h2>Everything is in motion.</h2>
            </div>
            <span className="release-badge"><Icon name="check" size={15} /> Passed</span>
          </div>
          <div className="pipeline">
            {pipelineSteps.map((step, index) => (
              <div className="pipeline-step" key={step.label}>
                <div className={`step-icon ${index === 3 ? 'step-icon-final' : ''}`}>
                  <Icon name={step.icon} size={19} />
                </div>
                <div className="step-copy">
                  <strong>{step.label}</strong>
                  <span>{step.detail}</span>
                </div>
                <Icon className="step-check" name="check" size={16} />
              </div>
            ))}
          </div>
          <div className="deploy-footer">
            <div className="deploy-url">
              <span className="url-icon"><Icon name="cloud" size={15} /></span>
              <span>app-name.azurestaticapps.net</span>
            </div>
            <span className="deploy-time">0 downtime</span>
          </div>
          <div className="floating-card">
            <span className="floating-icon"><Icon name="rocket" size={18} /></span>
            <span><strong>Release ready</strong><small>Every check passed</small></span>
            <span className="floating-check"><Icon name="check" size={14} /></span>
          </div>
        </div>
      </section>

      <section aria-label="Platform highlights" className="trust-strip">
        <div className="page-width trust-content">
          <span>THE TOOLS YOU LOVE, WORKING TOGETHER</span>
          <div className="tool-list">
            <span><Icon name="code" size={19} /> React</span>
            <span className="tool-divider">+</span>
            <span><Icon name="github" size={19} /> GitHub Actions</span>
            <span className="tool-divider">+</span>
            <span><Icon name="cloud" size={19} /> Microsoft Azure</span>
          </div>
        </div>
      </section>

      <section className="workflow-section page-width" id="workflow">
        <div className="section-heading">
          <div className="eyebrow"><span className="eyebrow-dot" /> A BETTER WAY TO SHIP</div>
          <h2>One push. <span className="highlight">Four steps.</span> Zero drama.</h2>
          <p>Let the pipeline handle the repeatable work while you focus on what comes next.</p>
        </div>
        <div className="feature-grid" id="stack">
          {features.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-top">
                <span className="feature-icon"><Icon name={feature.icon} size={21} /></span>
                <span className="feature-number">0{index + 1}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="#launch">Explore the flow <Icon name="arrow" size={15} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="launch-banner page-width" id="launch">
        <div className="launch-icon"><Icon name="spark" size={24} /></div>
        <div className="launch-copy">
          <span>READY WHEN YOU ARE</span>
          <h2>Your next great release starts with a push.</h2>
          <p>Connect GitHub, configure your Azure target, and let your pipeline do the rest.</p>
        </div>
        <a
          className="button button-light"
          href="https://learn.microsoft.com/azure/static-web-apps/"
          rel="noreferrer"
          target="_blank"
        >
          Explore Azure Static Web Apps <Icon name="arrow" size={16} />
        </a>
      </section>

      <footer className="footer page-width">
        <a aria-label="Cloudship home" className="brand footer-brand" href="#home">
          <span className="brand-mark"><Icon name="cloud" size={18} /></span>
          <span>cloudship<span className="brand-period">.</span></span>
        </a>
        <span>A smoother route from idea to production.</span>
        <span className="footer-status"><i /> Built for the next big thing</span>
      </footer>
    </main>
  )
}

export default App
