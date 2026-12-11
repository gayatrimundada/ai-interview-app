import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import './interview.scss'
import { useInterview } from '../hooks/useInterview'

const sections = [
  {
    id: 'technicalQuestions',
    label: 'Technical questions',
    icon: '⌘',
    description: 'Role-specific questions to help you demonstrate your technical skills.'
  },
  {
    id: 'behaviouralQuestions',
    label: 'Behavioral questions',
    icon: '✳',
    description: 'Prompts to help you prepare clear, memorable examples from your experience.'
  },
  {
    id: 'preparationPlan',
    label: 'Preparation roadmap',
    icon: '↗',
    description: 'A practical day-by-day plan to help you prepare with focus.'
  }
]

const Interview = () => {
  const { state } = useLocation()
  const [activeSection, setActiveSection] = useState('technicalQuestions')
  const [isGeneratingResume, setIsGeneratingResume] = useState(false)
  const [resumeError, setResumeError] = useState('')
  const { report: contextReport, getResumePdf, loading } = useInterview()
  const report = state?.report || contextReport
  const selectedSection = sections.find((section) => section.id === activeSection)
  const sectionItems = report?.[activeSection] || []

  const handleGenerateResumePdf = async () => {
    if (!report?._id) {
      setResumeError('This report does not have an ID, so a resume cannot be generated.')
      return
    }

    setIsGeneratingResume(true)
    setResumeError('')
    let downloadUrl

    try {
      const pdf = await getResumePdf(report._id)
      downloadUrl = window.URL.createObjectURL(pdf)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `resume_${report._id}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      setResumeError(
        error.response?.data?.message ||
        'We could not generate your resume PDF. Please try again.'
      )
    } finally {
      if (downloadUrl) {
        window.setTimeout(() => window.URL.revokeObjectURL(downloadUrl), 1000)
      }
      setIsGeneratingResume(false)
    }
  }

  if (!report) {
    return (
      <div className="report-page">
        <header className="report-header">
          <Link className="report-brand" to="/">
            <span className="report-brand-mark" aria-hidden="true">i</span>
            <span>interviewly</span>
          </Link>
        </header>
        <main className="report-unavailable">
          <span className="unavailable-icon" aria-hidden="true">✦</span>
          <h1>{loading ? 'Loading your report…' : 'Your report is ready to create'}</h1>
          <p>{loading ? 'Please wait while we retrieve your interview report.' : 'Start from your workspace to generate a personalized interview plan.'}</p>
          <Link className="back-home-button" to="/">Go to your workspace <span aria-hidden="true">→</span></Link>
        </main>
      </div>
    )
  }

  return (
    <div className="report-page">
      <header className="report-header">
        <Link className="report-brand" to="/" aria-label="Interviewly workspace">
          <span className="report-brand-mark" aria-hidden="true">i</span>
          <span>interviewly</span>
        </Link>
        <div className="report-header-actions">
          <button
            className="resume-pdf-button"
            type="button"
            onClick={handleGenerateResumePdf}
            disabled={isGeneratingResume || loading}
          >
            {isGeneratingResume ? 'Generating PDF…' : 'Generate resume PDF'}
          </button>
          <Link className="new-report-link" to="/"><span aria-hidden="true">＋</span> New interview plan</Link>
        </div>
      </header>

      <main className="report-content">
        {resumeError && <p className="resume-pdf-error" role="alert">{resumeError}</p>}
        <section className="report-welcome">
          <div>
            <span className="report-eyebrow"><span /> YOUR PERSONALIZED PREP</span>
            <h1>Your interview, <em>in focus.</em></h1>
            <p>Explore your questions, strengthen your skills, and make your next steps count.</p>
          </div>
          <div className="report-match">
            <span className="match-ring"><strong>{report.matchScore ?? '—'}</strong></span>
            <span><small>ROLE MATCH</small><strong>Match score</strong></span>
          </div>
        </section>

        <div className="report-workspace">
          <aside className="report-navigation" aria-label="Interview report sections">
            <span className="nav-heading">YOUR PREPARATION</span>
            <nav>
              {sections.map((section, index) => {
                const count = report[section.id]?.length || 0
                return (
                  <button
                    className={`report-nav-item${activeSection === section.id ? ' active' : ''}`}
                    type="button"
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    aria-current={activeSection === section.id ? 'page' : undefined}
                  >
                    <span className="report-nav-icon" aria-hidden="true">{section.icon}</span>
                    <span className="report-nav-copy">
                      <strong>{section.label}</strong>
                      <small>{count} {section.id === 'preparationPlan' ? 'days' : 'items'}</small>
                    </span>
                    <span className="report-nav-number">0{index + 1}</span>
                  </button>
                )
              })}
            </nav>
            <div className="nav-tip">
              <span aria-hidden="true">✦</span>
              <strong>One step at a time.</strong>
              <p>Choose a section and make your preparation your own.</p>
            </div>
          </aside>

          <section className="report-center" aria-labelledby="section-title">
            <div className="center-heading">
              <div>
                <span className="center-kicker">YOUR PREP GUIDE</span>
                <h2 id="section-title">{selectedSection.label}</h2>
                <p>{selectedSection.description}</p>
              </div>
              <span className="center-count">{sectionItems.length} {activeSection === 'preparationPlan' ? 'days' : 'items'}</span>
            </div>

            {sectionItems.length === 0 ? (
              <div className="report-empty">
                <span aria-hidden="true">✧</span>
                <h3>Nothing to show just yet</h3>
                <p>This section came back empty. Try generating a new report with more detail in your role description.</p>
              </div>
            ) : activeSection === 'preparationPlan' ? (
              <div className="roadmap-list">
                {sectionItems.map((day) => (
                  <article className="roadmap-card" key={`day-${day.day}`}>
                    <div className="roadmap-day"><span>DAY</span><strong>{String(day.day).padStart(2, '0')}</strong></div>
                    <div className="roadmap-copy">
                      <h3>{day.focus}</h3>
                      <ul>{day.tasks?.map((task, index) => <li key={`${day.day}-task-${index}`}>{task}</li>)}</ul>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="question-list">
                {sectionItems.map((item, index) => (
                  <article className="question-card" key={`${activeSection}-${index}`}>
                    <div className="question-card-title">
                      <span className="question-index">{String(index + 1).padStart(2, '0')}</span>
                      <h3>{item.question}</h3>
                    </div>
                    <div className="question-detail">
                      <span className="detail-label">WHAT THEY’RE LOOKING FOR</span>
                      <p>{item.intention}</p>
                    </div>
                    <div className="answer-detail">
                      <span className="detail-label">HOW TO APPROACH IT</span>
                      <p>{item.answer}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="skill-panel" aria-labelledby="skill-heading">
            <div className="skill-panel-heading">
              <span className="skill-panel-icon" aria-hidden="true">✧</span>
              <div>
                <span className="center-kicker">AREAS TO GROW</span>
                <h2 id="skill-heading">Skill gaps</h2>
              </div>
            </div>
            <p className="skill-panel-intro">A few focused improvements can make a meaningful difference.</p>
            {report.skillGaps?.length ? (
              <ul className="skill-gap-list">
                {report.skillGaps.map((gap, index) => (
                  <li className="skill-gap-item" key={`${gap.skill}-${index}`}>
                    <span className="skill-gap-symbol" aria-hidden="true">↗</span>
                    <span className="skill-gap-copy">
                      <strong>{gap.skill}</strong>
                      <small className={`skill-severity ${gap.severity}`}>{gap.severity} priority</small>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="no-skill-gaps"><span aria-hidden="true">✓</span><p>No skill gaps were identified for this role.</p></div>
            )}
            <div className="skill-panel-note">
              <span aria-hidden="true">✦</span>
              <p>Use these as a guide, not a checklist. You’ve already got a strong foundation.</p>
            </div>
          </aside>
        </div>

        <footer className="report-footer">
          <span>© 2025 Interviewly</span>
          <span>Prepared with care <i aria-hidden="true">✦</i></span>
        </footer>
      </main>
    </div>
  )
}

export default Interview
