import { useState, useRef } from 'react'
import { useNavigate } from 'react-router'
import './Home.scss'
import { useInterview } from '../hooks/useInterview.js'

const Home = () => {

  const { generateReport, reports } = useInterview()
  const navigate = useNavigate()

 
  const [jobDescription, setJobDescription] = useState('')
  const [selfDescription, setSelfDescription] = useState('')
  const [resume, setResume] = useState(null)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!resume) {
      setError('Please choose your resume before generating a report.')
      return
    }

    if (resume.size > 3 * 1024 * 1024) {
      setError('Your resume must be smaller than 3 MB.')
      return
    }

    setIsSubmitting(true)

    try {
      const generatedReport = await generateReport({
        resume,
        selfDescription,
        jobDescription
      })

      if (!generatedReport?._id) {
        setError('The server did not return a saved interview report. Please try again.')
        return
      }

      navigate(`/interview/${generatedReport._id}`, {
        state: { report: generatedReport }
      })
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        'We could not generate your report. Please check your connection and try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="interview-page">
      <header className="interview-header">
        <a className="interview-brand" href="/" aria-label="Interviewly home">
          <span className="interview-brand-mark" aria-hidden="true">i</span>
          <span>interviewly</span>
        </a>
        <div className="header-note">
          <span className="header-note-icon" aria-hidden="true">✦</span>
          Personalized interview prep
        </div>
      </header>

      <main className="interview-content">
        <section className="interview-intro" aria-labelledby="page-title">
          <div className="intro-copy">
            <span className="intro-eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h1 id="page-title">Prepare with purpose.<br /><em>Interview with confidence.</em></h1>
            <p>Share the role you’re pursuing and we’ll turn your experience into a focused interview prep plan.</p>
            <div className="intro-points">
              <span><i aria-hidden="true">✓</i> Role-specific questions</span>
              <span><i aria-hidden="true">✓</i> A plan built around you</span>
            </div>
          </div>

          <div className="intro-art" aria-hidden="true">
            <div className="art-glow" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-star star-one">✦</div>
            <div className="art-star star-two">✳</div>
            <div className="prep-card">
              <div className="prep-card-top"><span className="prep-card-dot" /> YOUR PREP SNAPSHOT</div>
              <div className="prep-card-score"><strong>01</strong><span>clear next step</span></div>
              <div className="prep-card-lines"><i /><i /><i /></div>
              <div className="prep-card-footer"><span>✦</span> Built around your goals</div>
            </div>
            <div className="art-caption"><span>✧</span><strong>A little preparation goes a long way.</strong></div>
          </div>
        </section>

        <section className="prep-section" aria-labelledby="prep-heading">
          <div className="prep-heading">
            <div>
              <span className="section-eyebrow">LET’S GET YOU READY</span>
              <h2 id="prep-heading">Build your interview plan</h2>
            </div>
            <span className="step-count"><span>01</span> / 03</span>
          </div>

          <div className="prep-grid">
            <form className="prep-form" onSubmit={handleSubmit}>
              <div className="form-section-heading">
                <span className="form-section-icon" aria-hidden="true">✎</span>
                <div>
                  <h3>Tell us about the opportunity</h3>
                  <p>The more context you share, the more tailored your prep will be.</p>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="jobDescription">Job description <span>Required</span></label>
                <textarea
                  id="jobDescription"
                  name="jobDescription"
                  placeholder="Paste the role, responsibilities, and skills the employer is looking for..."
                  value={jobDescription}
                  onChange={(event) => setJobDescription(event.target.value)}
                  rows="5"
                  required
                />
                <small>Include the key responsibilities and qualifications.</small>
              </div>

              <div className="field-group">
                <label htmlFor="resume">Your resume <span>PDF · up to 3 MB</span></label>
                <div className={`resume-upload${resume ? ' has-file' : ''}`}>
                  <input
                    id="resume"
                    name="resume"
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(event) => {
                      setResume(event.target.files?.[0] || null)
                      setError('')
                    }}
                    required
                  />
                  <span className="upload-icon" aria-hidden="true">{resume ? '✓' : '↑'}</span>
                  <span className="upload-copy">
                    <strong>{resume ? resume.name : 'Choose a PDF or drop it here'}</strong>
                    <small>{resume ? `${(resume.size / (1024 * 1024)).toFixed(2)} MB selected` : 'PDF format · 3 MB maximum'}</small>
                  </span>
                  <span className="browse-button">Browse</span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="selfDescription">A little about you <span>Required</span></label>
                <textarea
                  id="selfDescription"
                  name="selfDescription"
                  placeholder="What are you proud of? What kind of role are you looking for? Share anything you want the interviewer prep to know..."
                  value={selfDescription}
                  onChange={(event) => setSelfDescription(event.target.value)}
                  rows="4"
                  required
                />
              </div>

              {error && <p className="form-error" role="alert">{error}</p>}

              <button className="generate-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Building your plan…' : 'Generate my interview plan'}
                <span aria-hidden="true">{isSubmitting ? '◌' : '→'}</span>
              </button>
              <p className="form-footnote"><span aria-hidden="true">✦</span> Your report is created just for this interview.</p>
            </form>

            <aside className="prep-aside">
              <div className="aside-top">
                <span className="aside-spark" aria-hidden="true">✦</span>
                <span className="aside-label">WHAT YOU’LL GET</span>
              </div>
              <h3>A clearer path to your next great answer.</h3>
              <p>Your personalized report brings the important things into focus, so you can spend less time guessing and more time preparing.</p>
              <ul className="report-features">
                <li><span>01</span><div><strong>Technical questions</strong><small>Practice for the skills in the job description.</small></div></li>
                <li><span>02</span><div><strong>Behavioral prompts</strong><small>Prepare thoughtful, specific examples.</small></div></li>
                <li><span>03</span><div><strong>Skill gaps &amp; prep plan</strong><small>Know what to focus on and what to do next.</small></div></li>
              </ul>
              <div className="aside-quote"><span aria-hidden="true">“</span><p>You don’t need perfect answers. You need a clear place to start.</p></div>
            </aside>
          </div>
        </section>

        {/** recent reports lsit */}

        {reports.length >0 &&(
          <section className='recent-reports'>
          <h2>My Recent Interview plans</h2>
          <ul className="report-list">
            {reports.map((report) => (
              <li key={report._id} className="report-list-item" onClick={()=>navigate(`/interview/${report._id}`, {state:{report}})}>
                <strong>{report.title || 'Untitled Report'}</strong>
                <p>{report.description}</p>
                <p className="report-date">Created on {new Date(report.createdAt).toLocaleDateString()}</p>
                <p className={`match-score${report.matchScore >= 80 ? ' high' : report.matchScore >= 50 ? ' medium' : ' low'}`} />
                
              </li>
            ))}
          </ul>
        </section>
        )}

        <footer className="interview-footer">
          <span>© 2025 Interviewly</span>
          <span>Take it one question at a time <i aria-hidden="true">✦</i></span>
        </footer>
      </main>
    </div>
  )
}

export default Home
