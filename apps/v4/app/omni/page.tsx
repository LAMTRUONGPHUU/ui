import type { ReactNode } from "react"
import {
  ArrowRight,
  Bell,
  Download,
  Loader2,
  Plus,
  Search,
  Settings,
  Trash2,
} from "lucide-react"

import { Button } from "@/styles/radix-vega/ui/button"

const buttonVariants = [
  "default",
  "omni",
  "glass",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
] as const

const buttonSizes = [
  { label: "Extra Small", value: "xs" },
  { label: "Small", value: "sm" },
  { label: "Default", value: "default" },
  { label: "Large", value: "lg" },
] as const

const iconButtonSizes = [
  { label: "XS", value: "icon-xs", icon: Plus },
  { label: "SM", value: "icon-sm", icon: Search },
  { label: "MD", value: "icon", icon: Bell },
  { label: "LG", value: "icon-lg", icon: Settings },
] as const

export default function OmniPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground md:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="border-b pb-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Radix Vega
              </p>
              <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">
                Omni UI Button Gallery
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                Preview các Button variant, size và state custom đang được sinh
                từ registry source.
              </p>
            </div>
            <Button variant="omni">
              Open Registry
              <ArrowRight />
            </Button>
          </div>
        </section>

        <GallerySection
          title="Button Variants"
          description="Toàn bộ variant hiện có trong generated radix-vega Button."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {buttonVariants.map((variant) => (
              <PreviewTile key={variant} label={variant}>
                <Button variant={variant} className="w-fit capitalize">
                  {variant}
                </Button>
              </PreviewTile>
            ))}
          </div>
        </GallerySection>

        <GallerySection
          title="Button Sizes"
          description="Text button sizes: xs, sm, default và lg."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {buttonSizes.map((size) => (
              <PreviewTile key={size.value} label={size.value}>
                <Button size={size.value} variant="omni">
                  {size.label}
                </Button>
              </PreviewTile>
            ))}
          </div>
        </GallerySection>

        <GallerySection
          title="Icon Buttons"
          description="Icon-only sizes: icon-xs, icon-sm, icon và icon-lg."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {iconButtonSizes.map((size) => {
              const Icon = size.icon

              return (
                <PreviewTile key={size.value} label={size.value}>
                  <div className="flex items-center gap-3">
                    <Button
                      aria-label={`${size.label} icon button`}
                      size={size.value}
                      variant="omni"
                    >
                      <Icon />
                    </Button>
                    <Button
                      aria-label={`${size.label} outline icon button`}
                      size={size.value}
                      variant="outline"
                    >
                      <Icon />
                    </Button>
                  </div>
                </PreviewTile>
              )
            })}
          </div>
        </GallerySection>

        <GallerySection
          title="Button States"
          description="Các trạng thái thường gặp khi dùng Button trong workflow."
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <PreviewTile label="with icon">
              <Button variant="omni">
                Download
                <Download />
              </Button>
            </PreviewTile>
            <PreviewTile label="loading">
              <Button disabled variant="secondary">
                <Loader2 className="animate-spin" />
                Syncing
              </Button>
            </PreviewTile>
            <PreviewTile label="disabled">
              <Button disabled variant="outline">
                Disabled
              </Button>
            </PreviewTile>
            <PreviewTile label="invalid">
              <Button aria-invalid variant="destructive">
                <Trash2 />
                Delete
              </Button>
            </PreviewTile>
          </div>
        </GallerySection>
      </div>
    </main>
  )
}

function GallerySection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-normal">{title}</h2>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

function PreviewTile({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex min-h-28 flex-col justify-between gap-4 rounded-lg border bg-card p-4 text-card-foreground shadow-xs">
      <div className="text-xs font-medium uppercase text-muted-foreground">
        {label}
      </div>
      <div className="flex min-h-10 items-center">{children}</div>
    </div>
  )
}
