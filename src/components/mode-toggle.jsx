"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Exemplo "mode toggle" do shadcn/ui: sol no claro, meia lua no escuro. Textos em content.menu.tema.
export function ModeToggle({ textos, className = "" }) {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className={`relative shrink-0 ${className}`}>
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">{textos.rotulo}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>{textos.claro}</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>{textos.escuro}</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>{textos.sistema}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
