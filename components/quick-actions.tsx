import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const actions = [
  {
    icon: "🌬️",
    label: "Breathe",
    description: "2-min calm",
    href: "/mindfulness",
    color: "bg-secondary/20 text-foreground border-secondary/30 hover:bg-secondary/30",
  },
  {
    icon: "🎵",
    label: "Sounds",
    description: "Relax",
    href: "/mindfulness",
    color: "bg-accent/20 text-foreground border-accent/30 hover:bg-accent/30",
  },
  {
    icon: "📅",
    label: "Schedule",
    description: "Plan day",
    href: "/schedule",
    color: "bg-primary/20 text-foreground border-primary/30 hover:bg-primary/30",
  },
  {
    icon: "👥",
    label: "Community",
    description: "Connect",
    href: "/community",
    color: "bg-chart-5/20 text-foreground border-chart-5/30 hover:bg-chart-5/30",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Quick Actions</CardTitle>
        <CardDescription>Tools to help you feel better right now</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Link key={action.label} href={action.href}>
              <Button
                variant="outline"
                className={`w-full h-auto flex-col gap-2 p-4 ${action.color} hover:scale-105 transition-transform`}
              >
                <span className="text-3xl">{action.icon}</span>
                <div className="text-center">
                  <div className="font-semibold text-foreground">{action.label}</div>
                  <div className="text-xs text-foreground/70">{action.description}</div>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
