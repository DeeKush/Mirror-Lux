import { useStore } from '../context/StoreContext'
import './Notifications.css'

export default function Notifications() {
  const { notifications, markNotificationRead, clearNotifications } = useStore()

  return (
    <section className="notifications-page container">
      <div className="notifications-head">
        <h1>Notifications</h1>
        <button className="btn btn-outline" onClick={clearNotifications}>Clear All</button>
      </div>

      {notifications.length === 0 ? (
        <p className="notifications-empty">No notifications yet.</p>
      ) : (
        <div className="notifications-list">
          {notifications.map((note) => (
            <article key={note.id} className={`notification-card ${note.read ? 'read' : ''}`}>
              <div>
                <h3>{note.title}</h3>
                <p>{note.message}</p>
                <small>{new Date(note.createdAt).toLocaleString()}</small>
              </div>
              {!note.read && (
                <button className="btn btn-primary" onClick={() => markNotificationRead(note.id)}>
                  Mark Read
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
