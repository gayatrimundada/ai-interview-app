import React from 'react'
import { Link, useNavigate } from 'react-router'
import '../auth.form.scss'
import { useState } from 'react'
import { useAuth } from '../hooks/use.auth'



const Register = () => {

  const navigate = useNavigate()
  const { loading, handleRegister } = useAuth()
  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")


  const handleSubmit= async(e)=>{
    e.preventDefault()
    const isRegistered = await handleRegister({username, email, password})
    if (isRegistered) {
      navigate("/")
    }

  }

  if(loading){
    return <main>Loading</main>
  }

  return (
    <main className="auth-page">
      <aside className="auth-aside">
        <Link className="brand" to="/login" aria-label="Interviewly home">
          <span className="brand-mark" aria-hidden="true">i</span>
          <span>interviewly</span>
        </Link>

        <div className="aside-copy">
          <span className="eyebrow">A BETTER WAY TO PREPARE</span>
          <h1>Confidence is a skill. <span>Build it.</span></h1>
          <p>Turn interview nerves into momentum with a practice space made for your next big opportunity.</p>
        </div>

        <div className="practice-card" aria-label="Interview practice progress">
          <div className="practice-card-top">
            <span className="practice-icon" aria-hidden="true">✦</span>
            <span>YOUR PRACTICE SPACE</span>
            <span className="live-dot" aria-hidden="true" />
          </div>
          <p className="practice-question">Your experience has a story. Let’s help you tell it.</p>
          <div className="practice-footer">
            <div className="avatar-stack" aria-hidden="true"><span>A</span><span>J</span><span>M</span></div>
            <span>Small steps. Big confidence.</span>
          </div>
          <div className="practice-orbit orbit-one" aria-hidden="true" />
          <div className="practice-orbit orbit-two" aria-hidden="true" />
        </div>

        <p className="aside-caption">A little practice can change everything.</p>
      </aside>

      <section className="auth-content" aria-labelledby="register-title">
        <div className="auth-mobile-brand">
          <span className="brand-mark" aria-hidden="true">i</span>
          <span>interviewly</span>
        </div>
        <div className="auth-form-wrap">
          <span className="form-kicker">GET STARTED — IT’S FREE</span>
          <h2 id="register-title">Make room for your next big thing</h2>
          <p className="form-description">Create your account and start practicing at your own pace.</p>

          <form className="auth-form" onSubmit={handleSubmit} >
            <div className="input-group">
              <label htmlFor="username">Your name</label>
              <input onChange={(e)=>{setusername(e.target.value)}} type="text" id="username" name="username" placeholder="How should we call you?" autoComplete="username" required />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input onChange={(e)=>{setemail(e.target.value)}} type="email" id="email" name="email" placeholder="you@example.com" autoComplete="email" required />
            </div>
            <div className="input-group">
              <label htmlFor="password">Create a password</label>
              <input onChange={(e)=>{setpassword(e.target.value)}} type="password" id="password" name="password" placeholder="At least 8 characters" autoComplete="new-password" minLength="8" required />
            </div>
            <button className="auth-button" type="submit">
              Create my account <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
          <p className="auth-note"><span aria-hidden="true">✦</span> Your next great interview starts here.</p>
        </div>
        <p className="content-footer">© 2025 Interviewly <span>·</span> Practice with confidence</p>
      </section>
    </main>
  )
}

export default Register
