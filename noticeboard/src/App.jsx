import { useEffect, useState } from 'react'
import { supabase } from "./supabaseClient" 
import Auth from './components/Auth'
import NoticeBoard from './components/NoticeBoard'

function App() {
  const [user, setUser] = useState(null)
  const [showLogin, setShowLogin] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) setShowLogin(false) // Dismiss login overlay once authenticated
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return (
    <div>
      {/* Submits to Requirement R1: Allows general users to toggle views between login page and broad board freely */}
      {!user && (
        <div style={{ textAlign: 'right', padding: '1rem 2rem 0 0', background: '#f8fafc' }}>
          <button className="btn btn-primary" onClick={() => setShowLogin(!showLogin)}>
            {showLogin ? "Back to Public Notice Feed" : "Go to Sign In / Register"}
          </button>
        </div>
      )}

      {showLogin && !user ? <Auth /> : <NoticeBoard user={user} />}
    </div>
  )
}

export default App