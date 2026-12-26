import { useRef, useState } from 'react'

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  download,
  target,
  rel,
  type = 'button',
  ariaLabel,
  strength = 0.28,
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength
    setPos({ x, y })
  }

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 })
  }

  const style = {
    transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
    transition: pos.x === 0 && pos.y === 0 ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.1s ease-out',
  }

  const commonProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style,
    'aria-label': ariaLabel,
    'data-cursor': 'hover',
    className: `inline-flex items-center justify-center gap-2 ${className}`,
  }

  if (href) {
    return (
      <a href={href} download={download} target={target} rel={rel} onClick={onClick} {...commonProps}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} {...commonProps}>
      {children}
    </button>
  )
}
