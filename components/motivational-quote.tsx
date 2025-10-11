"use client"

import { Card } from "@/components/ui/card"

const quotes = [
  "You are capable of amazing things. Take it one step at a time. 🌟",
  "Progress, not perfection. Every small step counts. 💫",
  "Your mental health matters. It's okay to take a break. 🌸",
  "Breathe. You've got this. One moment at a time. 🌿",
  "Be kind to yourself. You're doing better than you think. 💙",
]

export function MotivationalQuote() {
  const quote = quotes[Math.floor(Math.random() * quotes.length)]

  return (
    <Card className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-primary/20 p-6">
      <div className="flex items-start gap-3">
        <span className="text-2xl">✨</span>
        <p className="text-foreground text-pretty leading-relaxed font-medium">{quote}</p>
      </div>
    </Card>
  )
}
