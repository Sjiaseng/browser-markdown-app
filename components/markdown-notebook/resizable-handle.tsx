"use client"

import { useCallback, useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { GripVertical, GripHorizontal } from "lucide-react"

interface ResizableHandleProps {
  onResize: (delta: number) => void
  direction?: "horizontal" | "vertical"
  className?: string
}

export function ResizableHandle({
  onResize,
  direction = "horizontal",
  className,
}: ResizableHandleProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      setIsDragging(true)
    },
    []
  )

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      if (direction === "horizontal") {
        onResize(e.movementX)
      } else {
        onResize(e.movementY)
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, onResize, direction])

  if (direction === "vertical") {
    return (
      <div
        onMouseDown={handleMouseDown}
        className={cn(
          "group relative flex h-2 w-full cursor-row-resize items-center justify-center border-y border-border bg-secondary/50 transition-colors hover:bg-accent",
          isDragging && "bg-accent",
          className
        )}
      >
        <GripHorizontal
          className={cn(
            "h-3 w-3 text-muted-foreground/50 transition-colors group-hover:text-muted-foreground",
            isDragging && "text-muted-foreground"
          )}
        />
      </div>
    )
  }

  return (
    <div
      onMouseDown={handleMouseDown}
      className={cn(
        "group relative flex h-full w-2 cursor-col-resize items-center justify-center border-x border-border bg-secondary/50 transition-colors hover:bg-accent",
        isDragging && "bg-accent",
        className
      )}
    >
      <GripVertical
        className={cn(
          "h-4 w-4 text-muted-foreground/50 transition-colors group-hover:text-muted-foreground",
          isDragging && "text-muted-foreground"
        )}
      />
    </div>
  )
}
