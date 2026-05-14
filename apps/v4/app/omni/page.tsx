"use client"

import { useMemo, useState } from "react"

import {
  componentPages,
  type ComponentPageId,
} from "./_components/component-pages"
import { ButtonPage } from "./_components/button-page"
import { CardPage } from "./_components/card-page"
import { InputPage } from "./_components/input-page"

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

            {activePage === "button" ? (
              <ButtonPage />
            ) : activePage === "input" ? (
              <InputPage />
            ) : (
              <CardPage />
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
