import { Input } from "@/styles/radix-vega/ui/input"

import { GallerySection } from "./gallery-section"
import { PreviewTile } from "./preview-tile"

export function InputPage() {
  return (
    <GallerySection
      title="Input"
      description="Core states for the generated radix-vega Input."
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
