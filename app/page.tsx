"use client"

import { MoodTracker } from "@/components/mood-tracker"
import { QuickActions } from "@/components/quick-actions"
import { MotivationalQuote } from "@/components/motivational-quote"
import { WeeklyInsights } from "@/components/weekly-insights"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"

function HomePageContent() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm bg-card/80">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xl md:text-2xl">🧠</span>
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-semibold text-foreground">MindEase</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Your Wellness Companion</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xs md:text-sm text-muted-foreground hidden sm:inline">
                Hi, {user?.name?.split(" ")[0]}
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={logout}
                className="text-xs md:text-sm hover:bg-destructive/10 hover:text-destructive bg-transparent"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-4 md:py-6 space-y-4 md:space-y-6 max-w-4xl">
        {/* Motivational Quote */}
        <MotivationalQuote />

        {/* Mood Tracker */}
        <MoodTracker />

        {/* Quick Actions */}
        <QuickActions />

        {/* Weekly Insights */}
        <WeeklyInsights />
      </main>

      {/* Bottom Navigation */}
      <Navigation />
    </div>
  )
}

export default function HomePage() {
  return (
    <AuthGuard>
      <HomePageContent />
    </AuthGuard>
  )
}
