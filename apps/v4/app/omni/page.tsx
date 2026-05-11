import { Button } from "@/styles/radix-vega/ui/button"

export default function OmniPage() {
  return (
    <main className="min-h-screen space-y-8 p-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold">Omni UI Preview</h1>
        <p className="text-muted-foreground">
          Preview các component custom trong repo.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-medium">Button</h2>

        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button variant="omni">Omni</Button>
          <Button variant="glass">Glass</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs" variant="omni">
            Extra Small
          </Button>
          <Button size="sm" variant="omni">
            Small
          </Button>
          <Button size="default" variant="omni">
            Default
          </Button>
          <Button size="lg" variant="omni">
            Large
          </Button>
        </div>
      </section>
    </main>
  )
}
