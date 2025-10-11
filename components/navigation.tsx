"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: "🏠", label: "Home", href: "/" },
  { icon: "🧘", label: "Mindfulness", href: "/mindfulness" },
  { icon: "📅", label: "Schedule", href: "/schedule" },
  { icon: "👥", label: "Community", href: "/community" },
  { icon: "📚", label: "Resources", href: "/resources" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-sm bg-card/95 z-50">
      <div className="container mx-auto px-1 sm:px-2">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 sm:gap-1 px-2 sm:px-4 py-2 rounded-lg transition-colors ${
                  isActive ? "text-primary bg-primary/10" : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
              >
                <span className="text-xl sm:text-2xl">{item.icon}</span>
                <span className="text-[10px] sm:text-xs font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
