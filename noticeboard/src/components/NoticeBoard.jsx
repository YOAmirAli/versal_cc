import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import NoticeForm from './NoticeForm'
import NoticeCard from './NoticeCard'

export default function NoticeBoard({ user }) {
  const [notices, setNotices] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')

  // Data pulling controller
  const fetchNotices = async () => {
    const { data, error } = await supabase
      .from('notices')
      .select('*')
      .order('created_at', { ascending: false }) // Requirement R1: Most recent first [cite: 22, 88]

    if (error) console.error("Error pulling feed:", error.message)
    else setNotices(data)
  }

  useEffect(() => {
    // 1. Initial hydration pull
    fetchNotices()

    // 2. Realtime listener setup (Requirement R6)
    const noticesSubscription = supabase
      .channel('public-notices-channel')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'notices' },
        (payload) => {
          console.log('Change observed:', payload)
          // Re-fetch clean dataset sequence to sync all clients immediately
          fetchNotices()
        }
      )
      .subscribe()

    // 3. Prevent memory leaks on context shifts
    return () => {
      supabase.removeChannel(noticesSubscription)
    }
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  // Client side non-reloading component filtering matrix (Requirement R2) 
  const filteredNotices = activeCategory === 'all' 
    ? notices 
    : notices.filter(n => n.category === activeCategory)

  const categories = ['all', 'general', 'academic', 'event', 'urgent']

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 style={{ margin: 0 }}>Campus Notice Board</h1>
          <p style={{ margin: '0.25rem 0 0 0', color: '#64748b' }}>
            {user ? `Logged in as: ${user.email}` : "Visitor Access (Read-Only Mode)"}
          </p>
        </div>
        {user ? (
          <button onClick={handleLogout} className="btn btn-danger">Sign Out</button>
        ) : (
          <div style={{ fontStyle: 'italic', color: '#64748b', fontSize: '0.9rem' }}>
            Sign in via your code to add/remove postings.
          </div>
        )}
      </div>

      <div className="board-layout">
        {/* Left Side: Submit Panel (Visible conditionally based on state contexts) */}
        <div>
          {user ? (
            <NoticeForm user={user} />
          ) : (
            <div style={{ background: '#f1f5f9', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}>
              <h4>Authorization Needed</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0 }}>
                You must login at the root switch panel to gain ingestion write access rules.
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Render Stream List */}
        <div>
          <h3>Live Announcements Feed</h3>
          
          <div className="filter-bar">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {filteredNotices.length === 0 ? (
            <p style={{ color: '#64748b', fontStyle: 'italic' }}>No active notices matching this configuration framework.</p>
          ) : (
            filteredNotices.map(notice => (
              <NoticeCard key={notice.id} notice={notice} user={user} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}