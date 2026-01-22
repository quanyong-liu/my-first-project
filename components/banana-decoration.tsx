import { Banana } from "lucide-react"
import { cn } from "@/lib/utils"

interface BananaDecorationProps {
  className?: string
}

export function BananaDecoration({ className }: BananaDecorationProps) {
  return (
    <div className={cn("pointer-events-none select-none", className)}>
      <Banana className="h-full w-full" />
    </div>
  )
}
