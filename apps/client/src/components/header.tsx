// components/header.tsx
import { cn } from "@workspace/ui/lib/utils"
import { BadgeCheck } from "lucide-react"

export function Header({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      className={cn("flex items-center justify-center gap-1", className)}
      {...props}
    >
      <div className="select-none">
        <span className="text-2xl font-bold text-primary">Lift.</span>
        <span className="text-2xl font-thin">Eat</span>
      </div>
      <BadgeCheck className="h-4 w-4" />
    </header>
  )
}
