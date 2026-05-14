# Omni UI Workflow

## Mục tiêu

`omni-ui` là fork tuỳ biến của shadcn/ui để phục vụ workflow riêng của Omni UI: phát triển component, style preset, preview và registry trong cùng một codebase.

Public CLI của fork là `omni-ui`, nhưng internal package name vẫn giữ là `shadcn`. Không đổi package internal name này nếu không có lý do migration rõ ràng.

## Cấu trúc source

Source-of-truth của component nằm tại:

```txt
apps/v4/registry/bases/radix/ui
```

Style source của preset `vega` nằm tại:

```txt
apps/v4/registry/styles/style-vega.css
```

Generated files nằm trong:

```txt
apps/v4/styles
apps/v4/public/r
```

Không sửa trực tiếp các generated files. Nếu cần thay đổi component hoặc style, sửa source trong `apps/v4/registry/...` rồi để workflow generate tạo lại output khi cần.

## Registry và generated output

Sau khi sửa source/style, không chạy full build. Cụ thể, không dùng `pnpm build` hay các lệnh build toàn repo nếu chỉ cần cập nhật registry/style output.

Theo workflow hiện tại, sau khi sửa source/style không chạy:

```bash
pnpm --filter=v4 registry:build
```

Chỉ chạy registry build khi task hiện tại yêu cầu rõ ràng việc generate lại registry.

## Preview

Preview page nằm tại:

```txt
apps/v4/app/omni/page.tsx
```

Preview nên import component từ generated vega style:

```ts
import { Button } from "@/styles/radix-vega/ui/button"
```

Không nên import trực tiếp từ source registry trong preview:

```ts
import { Button } from "@/registry/bases/radix/ui/button"
```

Cách này giúp preview phản ánh đúng output mà người dùng sẽ nhận được từ registry.

## Dùng trong project cá nhân

Khi muốn cài hoặc cập nhật component trong project cá nhân, dùng public CLI:

```bash
omni-ui add <component> --overwrite
```

Ví dụ:

```bash
omni-ui add button --overwrite
```

## Các lệnh thường dùng

Chạy dev workspace:

```bash
pnpm dev
```

Chạy dev app v4:

```bash
pnpm v4:dev
```

Build CLI package `shadcn`:

```bash
pnpm omni-ui:build
```

Chạy Omni UI CLI từ repo:

```bash
pnpm omni-ui
```

Thêm component bằng public CLI:

```bash
omni-ui add <component> --overwrite
```

Kiểm tra dấu vết button custom khi cần:

```bash
rg "omni|glass|omni-button" apps/v4/styles/radix-vega/ui/button.tsx apps/v4/public/r/styles/radix-vega/button.json
```
