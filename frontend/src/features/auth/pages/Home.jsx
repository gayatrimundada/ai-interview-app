import { Link } from 'react-router'
import './home.scss'

const practiceModes = [
  {
    number: '01',
    icon: '✳',
    title: 'Behavioral interview',
    description: 'Build clear, memorable answers to the questions interviewers ask most.',
    label: 'Tell your story',
    className: 'behavioral'
  },
  {
    number: '02',
    icon: '⌘',
    title: 'Role-specific practice',
    description: 'Focus your preparation around the role and skills you want to show.',
    label: 'Practice with purpose',
    className: 'role-specific'
  },
  {
    number: '03',
    icon: '↗',
    title: 'Quick warm-up',
    description: 'Take a few minutes to find your rhythm before the real conversation.',
    label: 'Start small',
    className: 'warm-up'
  }
]

const Home = () => {
  return (
    <div className="interview-home" id="home">
      <aside className="home-sidebar">
        <Link className="home-brand" to="/" aria-label="Interviewly home">
          <span className="home-brand-mark" aria-hidden="true">i</span>
          <span>interviewly</span>
        </Link>

        <span className="sidebar-label">YOUR WORKSPACE</span>
        <nav className="home-nav" aria-label="Main navigation">
          <a className="home-nav-link active" href="#home">
            <span className="nav-icon" aria-hidden="true">⌂</span>
            Overview
          </a>
          <a className="home-nav-link" href="#practice">
            <span className="nav-icon" aria-hidden="true">✳</span>
            Practice
          </a>
          <a className="home-nav-link" href="#progress">
            <span className="nav-icon" aria-hidden="true">↗</span>
            Your progress
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip-icon" aria-hidden="true">✦</div>
          <p className="sidebar-tip-title">Confidence is built, one answer at a time.</p>
          <p className="sidebar-tip-copy">A little practice today can make a big difference tomorrow.</p>
        </div>

        <Link className="sidebar-account" to="/login">
          <span className="account-avatar">I</span>
          <span className="account-copy">
            <strong>Your account</strong>
            <small>Manage your sign in</small>
          </span>
          <span className="account-arrow" aria-hidden="true">↗</span>
        </Link>
      </aside>

      <main className="home-main">
        <header className="home-topbar">
          <div className="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>Overview</strong></div>
          <Link className="topbar-help" to="/register">
            <span aria-hidden="true">?</span>
            Create an account
          </Link>
        </header>

        <div className="home-content">
          <section className="home-intro" aria-labelledby="home-heading">
            <div>
              <span className="home-eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</span>
              <h1 id="home-heading">Show up ready for <span>what’s next.</span></h1>
              <p className="home-intro-copy">A calmer, more confident interview starts with a little practice. Make this space yours and take the next step at your own pace.</p>
            </div>
            <div className="intro-note">
              <span className="intro-note-mark" aria-hidden="true">✦</span>
              <span>Progress over<br />perfection, always.</span>
            </div>
          </section>

          <section className="home-hero" aria-label="Start interview practice">
            <div className="hero-copy">
              <span className="hero-kicker"><span aria-hidden="true">✦</span> YOUR PRACTICE SPACE</span>
              <h2>Make every answer <span>count.</span></h2>
              <p>Get comfortable with the questions that matter. Practice in a way that feels supportive, focused, and completely your own.</p>
              <a className="hero-button" href="#practice">
                Explore practice
                <span aria-hidden="true">→</span>
              </a>
              <span className="hero-footnote"><span aria-hidden="true">✓</span> Start whenever you’re ready</span>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-orbit orbit-outer" />
              <div className="hero-orbit orbit-inner" />
              <div className="hero-spark spark-one">✦</div>
              <div className="hero-spark spark-two">✳</div>
              <div className="question-card">
                <div className="question-card-top">
                  <span className="question-status"><span /> PRACTICE PROMPT</span>
                  <span className="question-menu">···</span>
                </div>
                <div className="question-card-icon">“</div>
                <p>Tell me about a challenge you overcame.</p>
                <div className="question-card-footer">
                  <span className="mini-avatars"><i>A</i><i>J</i><i>M</i></span>
                  <span>A great place to begin</span>
                </div>
              </div>
              <div className="floating-note">
                <span className="floating-note-icon">✦</span>
                <span><strong>One question at a time</strong><small>You’ve got this.</small></span>
              </div>
            </div>
          </section>

          <section className="quick-stats" aria-label="Ways to practice">
            <article className="quick-stat">
              <span className="quick-stat-icon mint" aria-hidden="true">◷</span>
              <span className="quick-stat-copy"><strong>Go at your pace</strong><small>Short sessions, whenever it suits you</small></span>
            </article>
            <article className="quick-stat">
              <span className="quick-stat-icon lilac" aria-hidden="true">✳</span>
              <span className="quick-stat-copy"><strong>Practice your way</strong><small>Choose a focus that feels right</small></span>
            </article>
            <article className="quick-stat">
              <span className="quick-stat-icon peach" aria-hidden="true">♡</span>
              <span className="quick-stat-copy"><strong>Build real confidence</strong><small>Small steps add up over time</small></span>
            </article>
          </section>

          <section className="practice-section" id="practice" aria-labelledby="practice-heading">
            <div className="section-heading">
              <div>
                <span className="section-kicker">A GOOD PLACE TO START</span>
                <h2 id="practice-heading">Choose your next step</h2>
              </div>
              <span className="section-aside">No pressure. Just progress.</span>
            </div>

            <div className="practice-grid">
              {practiceModes.map((mode) => (
                <article className={`practice-card ${mode.className}`} key={mode.number}>
                  <div className="practice-card-heading">
                    <span className="practice-card-icon" aria-hidden="true">{mode.icon}</span>
                    <span className="practice-card-number">{mode.number}</span>
                  </div>
                  <h3>{mode.title}</h3>
                  <p>{mode.description}</p>
                  <a href="#progress" className="practice-card-link">
                    {mode.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="progress-banner" id="progress" aria-labelledby="progress-heading">
            <div className="progress-decoration" aria-hidden="true">✦</div>
            <div className="progress-banner-copy">
              <span className="section-kicker">YOUR JOURNEY, YOUR PACE</span>
              <h2 id="progress-heading">Every great answer begins somewhere.</h2>
              <p>Choose one question, take a breath, and start with what you know. There’s no perfect way to prepare—only the way that works for you.</p>
            </div>
            <a className="progress-link" href="#practice">
              Find your starting point
              <span aria-hidden="true">→</span>
            </a>
          </section>

          <footer className="home-footer">
            <span>© 2025 Interviewly</span>
            <span>Practice with confidence.</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default Home
