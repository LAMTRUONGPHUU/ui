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

import { GallerySection } from "./gallery-section"
import { PreviewTile } from "./preview-tile"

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

export function ButtonPage() {
  return (
    <>
      <GallerySection
        title="Button Variants"
        description="All variants currently available in the generated radix-vega Button."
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
        description="Text button sizes: xs, sm, default, and lg."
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
        description="Icon-only sizes: icon-xs, icon-sm, icon, and icon-lg."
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
        description="Common Button states used in the Omni UI workflow."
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
