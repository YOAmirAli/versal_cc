import { supabase } from '../supabaseClient'

function NoticeCard({ notice, user }) {

  const deleteNotice = async () => {
    await supabase
      .from('notices')
      .delete()
      .eq('id', notice.id)
  }

  return (
    <div style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
      <h3>{notice.title}</h3>
      <p>{notice.body}</p>
      <p><b>{notice.category}</b></p>

      {user.id === notice.user_id && (
        <button onClick={deleteNotice}>Delete</button>
      )}
    </div>
  )
}

export default NoticeCard