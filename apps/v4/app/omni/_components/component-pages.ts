export const componentPages = [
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
  {
    id: "card",
    name: "Card",
    description: "Content containers for summaries, metrics, and actions.",
  },
] as const

export type ComponentPageId = (typeof componentPages)[number]["id"]
