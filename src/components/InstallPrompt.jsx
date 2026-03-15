import { useEffect, useState } from 'react'

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onBeforeInstallPrompt = (event) => {
      event.preventDefault()
      setDeferredPrompt(event)
      setVisible(true)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
  }, [])

  if (!visible || !deferredPrompt) return null

  return (
    <div className="install-prompt" role="status" aria-live="polite">
      <p className="install-title">📲 Install ZaraBeauty</p>
      <span className="install-subtitle">Get faster access, smooth performance, and home-screen launch.</span>
      <div className="install-actions">
        <button
          className="btn btn-primary"
          onClick={async () => {
            deferredPrompt.prompt()
            await deferredPrompt.userChoice
            setVisible(false)
            setDeferredPrompt(null)
          }}
        >
          Install
        </button>
        <button className="btn btn-outline install-later-btn" onClick={() => setVisible(false)}>Later</button>
      </div>
    </div>
  )
}
