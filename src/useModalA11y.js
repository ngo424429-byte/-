import { useEffect, useRef } from 'react'

// 弹窗无障碍：Esc 关闭、Tab 焦点陷阱、打开时聚焦关闭按钮、关闭后回焦到触发元素。
export function useModalA11y(open, onClose) {
  const ref = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return undefined
    const panel = ref.current
    const previouslyFocused = document.activeElement
    const focusables = () =>
      panel
        ? [...panel.querySelectorAll('a[href], button:not([disabled]), select, [tabindex]:not([tabindex="-1"])')]
            .filter((el) => el.offsetParent !== null || el === document.activeElement)
        : []
    const first = panel?.querySelector('[aria-label="关闭"]') || focusables()[0]
    first?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRef.current()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (!items.length) return
      const firstEl = items[0]
      const lastEl = items[items.length - 1]
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault()
        lastEl.focus()
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault()
        firstEl.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus()
    }
  }, [open])

  return ref
}
