import { Button } from "@/styles/radix-vega/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/radix-vega/ui/card"

import { GallerySection } from "./gallery-section"

export function CardPage() {
  return (
    <GallerySection
      title="Card"
      description="Common Card compositions built from radix-vega primitives."
    >
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Default Card</CardTitle>
            <CardDescription>
              A compact surface for grouped content and supporting copy.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              Use this layout for summaries, notes, or small blocks of related
              information.
            </p>
          </CardContent>
        </Card>

        <Card variant="omni">
          <CardHeader>
            <CardTitle>Omni Card</CardTitle>
            <CardDescription>
              Premium surface for important content.
            </CardDescription>
            <CardAction>
              <Button size="sm" variant="omni">
                Publish
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              A subtle primary tint and glow help this card stand out without
              dominating the page.
            </p>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader>
            <CardTitle>Glass Card</CardTitle>
            <CardDescription>
              Translucent panel with backdrop blur.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              Use glass cards sparingly for layered layouts and preview
              surfaces.
            </p>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Elevated Card</CardTitle>
            <CardDescription>
              Raised container for dashboard metrics.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tracking-normal">24,892</div>
            <p className="mt-2 text-sm text-muted-foreground">
              Components rendered this month
            </p>
          </CardContent>
          <CardFooter className="border-t">
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              +12.4%
            </span>
            <span className="ml-2 text-sm text-muted-foreground">
              from last month
            </span>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader>
            <CardTitle>Outline Card</CardTitle>
            <CardDescription>
              Low-emphasis container with a clear border.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              Outline cards work well inside dense settings pages and form
              sections.
            </p>
          </CardContent>
        </Card>
      </div>
    </GallerySection>
  )
}
