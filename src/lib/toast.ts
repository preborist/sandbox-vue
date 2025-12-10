import { toast as api, type ToasterProps } from 'vue-sonner'

type ToastType = 'success' | 'error' | 'info' | 'warning'

const showToast = (type: ToastType, message: string, options?: ToasterProps) => {
  api[type](message, options)
}

const toast = {
  success: (message: string, options?: ToasterProps) => showToast('success', message, options),
  error: (message: string, options?: ToasterProps) => showToast('error', message, options),
  info: (message: string, options?: ToasterProps) => showToast('info', message, options),
  warning: (message: string, options?: ToasterProps) => showToast('warning', message, options),
}

export default toast
