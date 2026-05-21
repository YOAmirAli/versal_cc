import { useState } from 'react'
import { supabase } from '../supabaseClient'

function NoticeForm({ user }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('general')

  const addNotice = async () => {
    await supabase.from('notices').insert([
      {
        title,
        body,
        category,
        user_id: user.id
      }
    ])

    setTitle('')
    setBody('')
  }

  return (
    <div>
      <h3>Post Notice</h3>

      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Body" value={body} onChange={e => setBody(e.target.value)} />

      <select onChange={e => setCategory(e.target.value)}>
        <option value="general">General</option>
        <option value="academic">Academic</option>
        <option value="event">Event</option>
      </select>

      <button onClick={addNotice}>Post</button>
    </div>
  )
}

export default NoticeForm