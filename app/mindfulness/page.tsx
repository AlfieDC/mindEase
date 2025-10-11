"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"

const exercises = [
  {
    title: "2-Minute Calm",
    description: "Quick breathing exercise to center yourself",
    duration: "2 min",
    icon: "🌬️",
    color: "bg-secondary/20 border-secondary/30 text-foreground",
  },
  {
    title: "Focus Reset",
    description: "Clear your mind and regain concentration",
    duration: "5 min",
    icon: "🧠",
    color: "bg-primary/20 border-primary/30 text-foreground",
  },
  {
    title: "Deep Relaxation",
    description: "Guided meditation for stress relief",
    duration: "10 min",
    icon: "✨",
    color: "bg-accent/20 border-accent/30 text-foreground",
  },
]

const sounds = [
  { name: "Rain", emoji: "🌧️" },
  { name: "Ocean", emoji: "🌊" },
  { name: "Forest", emoji: "🌲" },
  { name: "Café", emoji: "☕" },
  { name: "Fire", emoji: "🔥" },
  { name: "Birds", emoji: "🐦" },
]

function MindfulnessPageContent() {
  const [playingExercise, setPlayingExercise] = useState<string | null>(null)
  const [playingSound, setPlayingSound] = useState<string | null>(null)

  const handleExerciseClick = (title: string) => {
    if (playingExercise === title) {
      setPlayingExercise(null)
    } else {
      setPlayingExercise(title)
      setTimeout(() => setPlayingExercise(null), 3000)
    }
  }

  const handleSoundClick = (name: string) => {
    if (playingSound === name) {
      setPlayingSound(null)
    } else {
      setPlayingSound(name)
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm bg-card/80">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <h1 className="text-xl md:text-2xl font-semibold text-foreground">Mindfulness</h1>
          <p className="text-xs md:text-sm text-muted-foreground">Tools to help you relax and focus</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 md:py-6 space-y-4 md:space-y-6 max-w-4xl">
        {/* Breathing Exercises */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
              <span className="text-lg md:text-xl">🌬️</span>
              Breathing & Meditation
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">Guided exercises to calm your mind</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {exercises.map((exercise) => (
              <div
                key={exercise.title}
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 md:p-4 rounded-lg border ${exercise.color}`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center flex-shrink-0">
                    <span className="text-xl md:text-2xl">{exercise.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm md:text-base text-foreground">{exercise.title}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">{exercise.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                    <span>⏱️</span>
                    {exercise.duration}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => handleExerciseClick(exercise.title)}
                    className={`${
                      playingExercise === exercise.title
                        ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    {playingExercise === exercise.title ? "⏸️" : "▶️"}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Ambient Sounds */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
              <span className="text-lg md:text-xl">🎵</span>
              Soothing Sounds
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">Background ambiance for relaxation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3">
              {sounds.map((sound) => (
                <Button
                  key={sound.name}
                  variant="outline"
                  onClick={() => handleSoundClick(sound.name)}
                  className={`h-auto flex-col gap-2 p-3 md:p-4 transition-all ${
                    playingSound === sound.name
                      ? "bg-accent/30 border-accent scale-105 text-foreground"
                      : "hover:bg-accent/10 hover:border-accent/30 hover:scale-105 bg-transparent text-foreground"
                  }`}
                >
                  <span className="text-2xl md:text-3xl">{sound.emoji}</span>
                  <span className="text-xs md:text-sm font-medium">{sound.name}</span>
                  {playingSound === sound.name && (
                    <span className="text-[10px] md:text-xs text-accent-foreground">Playing...</span>
                  )}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <Navigation />
    </div>
  )
}

export default function MindfulnessPage() {
  return (
    <AuthGuard>
      <MindfulnessPageContent />
    </AuthGuard>
  )
}
