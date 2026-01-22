import { ArrowRight, Banana } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BananaDecoration } from "@/components/banana-decoration"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Banana decorations */}
      <BananaDecoration className="absolute left-[5%] top-20 h-16 w-16 rotate-12 text-banana/30" />
      <BananaDecoration className="absolute right-[10%] top-32 h-12 w-12 -rotate-12 text-banana/20" />
      <BananaDecoration className="absolute bottom-20 left-[15%] h-10 w-10 rotate-45 text-banana/25" />

      <div className="container mx-auto px-4">
        {/* Badge */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-banana/30 bg-banana/10 px-4 py-2 text-sm">
            <Banana className="h-4 w-4 text-banana" />
            <span className="text-foreground">The AI model that outperforms Flux Kontext</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {/* Main heading */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">Nano Banana</h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Transform any image with simple text prompts. Nano Banana&apos;s advanced model delivers consistent
            character editing and scene preservation that surpasses Flux Kontext. Experience the future of AI image
            editing.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="gap-2 bg-banana text-banana-foreground hover:bg-banana/90">
            Start Editing
            <Banana className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline">
            View Examples
          </Button>
        </div>

        {/* Feature tags */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-banana" />
            One-shot editing
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-banana" />
            Multi-image support
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-banana" />
            Natural language
          </span>
        </div>
      </div>
    </section>
  )
}
