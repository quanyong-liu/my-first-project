import Link from "next/link"
import { Banana } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-banana">
            <Banana className="h-5 w-5 text-banana-foreground" />
          </div>
          <span className="text-xl font-bold">Nano Banana</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#editor" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Editor
          </Link>
          <Link href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="#showcase" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Showcase
          </Link>
          <Link href="#faq" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            FAQ
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Link href="/api/auth/google">Sign In</Link>
          </Button>
          <Button size="sm" className="bg-banana text-banana-foreground hover:bg-banana/90">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  )
}
