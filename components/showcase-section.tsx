import { Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const showcases = [
  {
    image: "/ai-generated-majestic-mountain-landscape-with-snow.jpg",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
  },
  {
    image: "/ai-generated-beautiful-zen-garden-with-cherry-blos.jpg",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
  },
  {
    image: "/ai-generated-tropical-beach-with-crystal-clear-wat.jpg",
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
  },
  {
    image: "/ai-generated-northern-lights-aurora-over-snowy-lan.jpg",
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="border-t bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-banana">Showcase</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Lightning-Fast AI Creations</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">See what Nano Banana generates in milliseconds</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {showcases.map((item, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-border/50 bg-card/50 transition-all hover:border-banana/30 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-banana px-3 py-1 text-xs font-medium text-banana-foreground">
                  <Zap className="h-3 w-3" />
                  Nano Banana Speed
                </div>
              </div>
              <CardContent className="p-5">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">Experience the power of Nano Banana yourself</p>
          <Button size="lg" className="bg-banana text-banana-foreground hover:bg-banana/90">
            Try Nano Banana Generator
          </Button>
        </div>
      </div>
    </section>
  )
}
