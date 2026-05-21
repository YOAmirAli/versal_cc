import { useEffect, useState } from 'react'
import { supabase } from "./supabaseClient" 
import Auth from './components/Auth'
import NoticeBoard from './components/NoticeBoard'

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return (
    <div>
      {!user ? <Auth /> : <NoticeBoard user={user} />}
    </div>
  )
}

export default App