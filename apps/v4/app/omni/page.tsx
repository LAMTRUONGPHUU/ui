"use client"

import { type ReactNode, useMemo, useState } from "react"
import {
  Bell,
  Download,
  Loader2,
  Plus,
  Search,
  Settings,
  Trash2,
} from "lucide-react"

import { Button } from "@/styles/radix-vega/ui/button"
import { Input } from "@/styles/radix-vega/ui/input"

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

const componentPages = [
  {
    id: "button",
    name: "Button",
    description: "Variants, sizes, icon buttons, and interaction states.",
  },
  {
    id: "input",
    name: "Input",
    description: "Core field states for forms and settings surfaces.",
  },
] as const

type ComponentPageId = (typeof componentPages)[number]["id"]

export default function OmniPage() {
  const [activePage, setActivePage] = useState<ComponentPageId>("button")
  const page = useMemo(
    () => componentPages.find((item) => item.id === activePage),
    [activePage]
  )

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b bg-card/60 lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-b-0">
          <div className="flex h-full flex-col">
            <div className="border-b px-5 py-5">
              <p className="text-sm font-medium text-muted-foreground">
                Radix Vega
              </p>
              <h1 className="mt-1 text-xl font-semibold tracking-normal">
                Omni UI
              </h1>
            </div>

            <nav className="flex gap-2 overflow-x-auto p-3 lg:flex-col lg:overflow-visible">
              {componentPages.map((item) => {
                const isActive = item.id === activePage

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "flex min-w-52 flex-col rounded-lg border px-3 py-2.5 text-left transition-colors lg:min-w-0",
                      isActive
                        ? "border-primary/25 bg-primary/10 text-foreground shadow-xs"
                        : "border-transparent text-muted-foreground hover:border-border hover:bg-muted/60 hover:text-foreground",
                    ].join(" ")}
                    onClick={() => setActivePage(item.id)}
                  >
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="mt-1 line-clamp-2 text-xs leading-5">
                      {item.description}
                    </span>
                  </button>
                )
              })}
            </nav>
          </div>
        </aside>

        <section className="px-6 py-8 md:px-10 lg:px-12">
          <div className="mx-auto flex max-w-6xl flex-col gap-8">
            <header className="border-b pb-6">
              <p className="text-sm font-medium text-muted-foreground">
                Components
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-normal md:text-4xl">
                {page?.name}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                {page?.description}
              </p>
            </header>

            {activePage === "button" ? <ButtonPage /> : <InputPage />}
          </div>
        </section>
      </div>
    </main>
  )
}

function ButtonPage() {
  return (
    <>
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
    </>
  )
}

function InputPage() {
  return (
    <GallerySection
      title="Input"
      description="Các trạng thái cơ bản của generated radix-vega Input."
    >
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <PreviewTile label="default">
          <Input aria-label="Default input" />
        </PreviewTile>
        <PreviewTile label="disabled">
          <Input
            aria-label="Disabled input"
            disabled
            readOnly
            value="Disabled"
          />
        </PreviewTile>
        <PreviewTile label="invalid">
          <Input
            aria-invalid
            aria-label="Invalid input"
            readOnly
            value="Invalid"
          />
        </PreviewTile>
        <PreviewTile label="placeholder">
          <Input aria-label="Placeholder input" placeholder="Email address" />
        </PreviewTile>
        <PreviewTile label="value">
          <Input
            aria-label="Input with value"
            readOnly
            value="omni@example.com"
          />
        </PreviewTile>
      </div>
    </GallerySection>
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
        <h3 className="text-xl font-semibold tracking-normal">{title}</h3>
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
