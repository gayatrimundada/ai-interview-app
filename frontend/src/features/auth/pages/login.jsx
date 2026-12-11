import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import '../auth.form.scss'
import { useAuth } from '../hooks/use.auth'



const Login = () => {
  const navigate =useNavigate()
   const {loading, handleLogin }= useAuth();
   const [email, setemail] = useState("")
   const [password, setpassword] = useState("")
   const [error, setError] = useState("")

   const handleSubmit=async (e)=>{
    e.preventDefault()
    setError("")
    const result = await handleLogin({email, password})
    if (result.success) {
      navigate('/')
    } else {
      setError(result.message)
    }

   }

   if(loading){
    return <main role="status" aria-live="polite">Signing you in…</main>
   }


  return (
    <main className="auth-page">
      <aside className="auth-aside">
        <Link className="brand" to="/login" aria-label="Interviewly home">
          <span className="brand-mark" aria-hidden="true">i</span>
          <span>interviewly</span>
        </Link>

        <div className="aside-copy">
          <span className="eyebrow">YOUR NEXT CHAPTER</span>
          <h1>Make every answer <span>count.</span></h1>
          <p>Practice with purpose, build your confidence, and walk into your next interview ready.</p>
        </div>

        <div className="practice-card" aria-label="Interview practice progress">
          <div className="practice-card-top">
            <span className="practice-icon" aria-hidden="true">✦</span>
            <span>YOUR PRACTICE SPACE</span>
            <span className="live-dot" aria-hidden="true" />
          </div>
          <p className="practice-question">Tell me about a challenge you overcame.</p>
          <div className="practice-footer">
            <div className="avatar-stack" aria-hidden="true"><span>A</span><span>J</span><span>M</span></div>
            <span>Small steps. Big confidence.</span>
          </div>
          <div className="practice-orbit orbit-one" aria-hidden="true" />
          <div className="practice-orbit orbit-two" aria-hidden="true" />
        </div>

        <p className="aside-caption">A little practice can change everything.</p>
      </aside>

      <section className="auth-content" aria-labelledby="login-title">
        <div className="auth-mobile-brand">
          <span className="brand-mark" aria-hidden="true">i</span>
          <span>interviewly</span>
        </div>
        <div className="auth-form-wrap">
          <span className="form-kicker">WELCOME BACK</span>
          <h2 id="login-title">Good to see you again</h2>
          <p className="form-description">Pick up where you left off and keep getting interview-ready.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input 
              onChange={(e)=>{setemail(e.target.value)}}
              type="email" id="email" name="email" placeholder="you@example.com" autoComplete="email" required  />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input 
              onChange={(e)=>{setpassword(e.target.value)}}
              type="password" id="password" name="password" placeholder="Enter your password" autoComplete="current-password" required />
            </div>
            {error && <p className="login-error" role="alert">{error}</p>}
            <button className="auth-button" type="submit">
              Sign in <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="auth-switch">New to Interviewly? <Link to="/register">Create an account</Link></p>
          <p className="auth-note"><span aria-hidden="true">✦</span> Your next great interview starts here.</p>
        </div>
        <p className="content-footer">© 2025 Interviewly <span>·</span> Practice with confidence</p>
      </section>
    </main>
  )
}

export default Login
