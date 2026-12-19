function ToastNotification({ toast }) {
  if (!toast) {
    return null
  }

  return (
    <div className="toast glass-hud" role="status">
      <strong className="gaming-font text-amber">{toast.title}</strong>
      <span>{toast.message}</span>
    </div>
  )
}

export default ToastNotification
