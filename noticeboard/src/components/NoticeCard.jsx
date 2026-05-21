import { supabase } from '../supabaseClient'

export default function NoticeCard({ notice, user }) {
  
  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this notice permanently?")
    if (!confirmDelete) return

    const { error } = await supabase
      .from('notices')
      .delete()
      .eq('id', notice.id) // Enforces target deletion targeting exact constraint IDs [cite: 88, 133]

    if (error) {
      alert(`Database rejected deletion: ${error.message}`)
    }
  }

  // Determine if the current active session context authored this entry
  const isAuthor = user && user.id === notice.user_id

  return (
    <div className="notice-card">
      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <span className="badge" style={{
          backgroundColor: notice.category === 'urgent' ? '#fee2e2' : '#e0f2fe',
          color: notice.category === 'urgent' ? '#991b1b' : '#0369a1'
        }}>
          {notice.category}
        </span>
      </div>
      
      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.35rem' }}>{notice.title}</h3>
      <p style={{ margin: 0, color: '#334155', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>{notice.body}</p>
      
      <div className="notice-meta">
        <span>Posted on: {new Date(notice.created_at).toLocaleString()}</span>
        
        {/* Conditional visual check for ownership protection */}
        {isAuthor && (
          <button onClick={handleDelete} className="btn btn-danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
            Delete
          </button>
        )}
      </div>
    </div>
  )
}