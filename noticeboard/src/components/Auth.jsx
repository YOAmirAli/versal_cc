import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)

  const handleAuth = async (e) => {
    e.preventDefault()
    setError(null)
    setMessage(null)

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setError(error.message)
      else setMessage('Account registered successfully! Logging you in...')
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    }
  }

  return (
    <div className="auth-box">
      <h2>{isSignUp ? 'Create Account' : 'Staff & Student Login'}</h2>
      <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>
        Please input a valid email formatting structure (e.g., name@domain.com).
      </p>
      
      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
      {message && <div style={{ color: 'green', marginBottom: '1rem' }}>{message}</div>}

      <form onSubmit={handleAuth}>
        <div className="form-group">
          <label>Campus Email</label>
          <input 
            type="email" 
            className="form-control" 
            placeholder="your-name@domain.com"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            className="form-control" 
            placeholder="••••••••"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          {isSignUp ? 'Register Account' : 'Sign In'}
        </button>
      </form>

      <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
        {isSignUp ? 'Already have an account?' : 'Need a campus account?'} {' '}
        <span 
          style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }}
          onClick={() => { setIsSignUp(!isSignUp); setError(null); setMessage(null); }}
        >
          {isSignUp ? 'Sign In Here' : 'Create One Here'}
        </span>
      </p>
    </div>
  )
}