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
      <span>Install ZaraBeauty app for faster access.</span>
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
        <button className="btn btn-outline" onClick={() => setVisible(false)}>Later</button>
      </div>
    </div>
  )
}
