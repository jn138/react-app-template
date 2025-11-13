import React from "react"
import { cn } from "../../utils/styles/cn"

const DEFAULT_BUTTON_CLASS_LIST =
  "rounded-xl px-4 py-2 cursor-pointer border border-gray-200 hover:bg-gray-200 hover:text-background duration-100"

type ButtonProps = {
  classList?: string
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  content: React.ReactNode
}

const Button = ({
  classList,
  onClick,
  content,
}: ButtonProps): React.ReactElement => {
  return (
    <button
      className={cn(DEFAULT_BUTTON_CLASS_LIST, classList)}
      onClick={onClick}
    >
      {content}
    </button>
  )
}

export { Button, type ButtonProps }
