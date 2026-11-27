import { LayoutGroup, motion } from "motion/react"
import type { ReactNode } from "react"

/**
 * Shared-element Magic Move transition primitives inspired by react-native-magic-move.
 * Wraps Motion's LayoutGroup + shared layoutId with a unified spring curve.
 */
export const MAGIC_MOVE_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
}

export function MagicMoveProvider({ children }: { children: ReactNode }) {
  return <LayoutGroup>{children}</LayoutGroup>
}

interface MagicMoveBoxProps {
  id: string
  children: ReactNode
  className?: string
  onClick?: () => void
  cursorLabel?: string
}

export function MagicMoveBox({
  id,
  children,
  className,
  onClick,
  cursorLabel,
}: MagicMoveBoxProps) {
  return (
    <motion.div
      layoutId={`magic-box-${id}`}
      transition={MAGIC_MOVE_SPRING}
      onClick={onClick}
      data-cursor={cursorLabel}
      className={className}
    >
      {children}
    </motion.div>
  )
}
