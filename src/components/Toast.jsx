import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'
import '../styles/toast.css'

export default function ToastContainer({ toasts, onRemove }) {
  if (toasts.length === 0) return null

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle width="20" height="20" aria-hidden="true" />
      case 'error':
        return <AlertCircle width="20" height="20" aria-hidden="true" />
      case 'info':
      default:
        return <Info width="20" height="20" aria-hidden="true" />
    }
  }

  return (
    <div className="toast-container" role="region" aria-label="Notifications" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast ${toast.type} ${toast.removing ? 'removing' : ''}`}
          role="alert"
        >
          <span className="toast-icon">{getIcon(toast.type)}</span>
          <p className="toast-message">{toast.message}</p>
          <button
            className="toast-close"
            onClick={() => onRemove(toast.id)}
            aria-label="Dismiss notification"
          >
            <X width="16" height="16" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  )
}
