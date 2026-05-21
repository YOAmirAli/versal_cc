import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function NoticeForm({ user }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('general')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase
      .from('notices')
      .insert([
        { 
          title, 
          body, 
          category, 
          user_id: user.id  // Securely attaching the authenticated user UUID
        }
      ])

    setLoading(false)
    if (error) {
      alert(`Submission Error: ${error.message}`)
    } else {
      setTitle('')
      setBody('')
      setCategory('general')
    }
  }

  return (
    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}>
      <h3>Post a New Notice</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Notice Title</label>
          <input 
            type="text" 
            className="form-control" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select 
            className="form-control" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="general">General</option>
            <option value="academic">Academic</option>
            <option value="event">Campus Event</option>
            <option value="urgent">Urgent / Warning</option>
          </select>
        </div>
        <div className="form-group">
          <label>Notice Description / Content</label>
          <textarea 
            className="form-control" 
            rows="5" 
            value={body} 
            onChange={(e) => setBody(e.target.value)} 
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Publishing...' : 'Publish Notice'}
        </button>
      </form>
    </div>
  )
}