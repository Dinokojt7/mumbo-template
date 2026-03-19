"use client"
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[var(--skin-btn-bg,var(--skin-accent))] text-[var(--skin-btn-text,#fff)] hover:opacity-90",
        outline: "border border-[var(--skin-border)] bg-transparent text-[var(--skin-text)] hover:bg-[var(--skin-surface,var(--skin-bg))]",
        ghost: "bg-transparent text-[var(--skin-text)] hover:bg-[var(--skin-surface,var(--skin-bg))]",
        accent: "bg-[var(--skin-accent)] text-white hover:opacity-90",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4",
        lg: "h-14 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, style, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      style={{ borderRadius: 'var(--skin-radius-btn, 0.5rem)', ...style }}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"
export { Button, buttonVariants }
