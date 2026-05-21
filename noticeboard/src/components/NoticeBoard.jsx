import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import NoticeForm from './NoticeForm'
import NoticeCard from './NoticeCard'

function NoticeBoard({ user }) {
  const [notices, setNotices] = useState([])
  const [category, setCategory] = useState('all')

  const getNotices = async () => {
    const { data } = await supabase
      .from('notices')
      .select('*')
      .order('created_at', { ascending: false })

    setNotices(data)
  }

  useEffect(() => {
    getNotices()

    const channel = supabase
      .channel('notices')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'notices' },
        () => getNotices()
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  const filtered = category === 'all'
    ? notices
    : notices.filter(n => n.category === category)

  return (
    <div>
      <h2>Notice Board</h2>

      <button onClick={() => supabase.auth.signOut()}>Logout</button>

      <NoticeForm user={user} />

      <select onChange={e => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="general">General</option>
        <option value="academic">Academic</option>
        <option value="event">Event</option>
      </select>

      {filtered.map(n => (
        <NoticeCard key={n.id} notice={n} user={user} />
      ))}
    </div>
  )
}

export default NoticeBoard