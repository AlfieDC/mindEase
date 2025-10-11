"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const moods = [
  { emoji: "😊", label: "Great", value: 5 },
  { emoji: "🙂", label: "Good", value: 4 },
  { emoji: "😐", label: "Okay", value: 3 },
  { emoji: "😔", label: "Low", value: 2 },
  { emoji: "😰", label: "Stressed", value: 1 },
]

export function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (selectedMood !== null) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground text-base md:text-lg">How are you feeling today?</CardTitle>
        <CardDescription className="text-xs md:text-sm">Track your daily mood to understand patterns</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2 md:gap-3">
          {moods.map((mood) => (
            <button
              key={mood.value}
              onClick={() => setSelectedMood(mood.value)}
              className={`flex flex-col items-center gap-1 sm:gap-1.5 md:gap-2 p-2 sm:p-2.5 md:p-3 rounded-lg border-2 transition-all ${
                selectedMood === mood.value
                  ? "border-primary bg-primary/10 scale-105"
                  : "border-border hover:border-primary/50 hover:bg-muted"
              }`}
            >
              <span className="text-2xl sm:text-3xl md:text-4xl">{mood.emoji}</span>
              <span className="text-[9px] sm:text-[10px] md:text-xs font-medium text-foreground leading-tight text-center">
                {mood.label}
              </span>
            </button>
          ))}
        </div>

        {selectedMood !== null && !submitted && (
          <Button onClick={handleSubmit} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Log Mood
          </Button>
        )}

        {submitted && (
          <div className="text-center p-3 bg-accent/20 rounded-lg border border-accent/30">
            <p className="text-xs sm:text-sm font-medium text-accent-foreground">
              ✓ Mood logged! Keep taking care of yourself.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
