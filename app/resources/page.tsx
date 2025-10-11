"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"

const helplines = [
  { name: "Campus Counseling", phone: "(555) 123-4567", available: "24/7" },
  { name: "Crisis Text Line", phone: "Text HOME to 741741", available: "24/7" },
  { name: "Student Support", phone: "(555) 987-6543", available: "Mon-Fri 9AM-5PM" },
]

const articles = [
  {
    title: "Managing Academic Stress",
    description: "Practical strategies for handling coursework pressure",
    readTime: "5 min read",
    category: "Stress",
    icon: "🧠",
  },
  {
    title: "Understanding Anxiety",
    description: "Learn about anxiety symptoms and coping mechanisms",
    readTime: "7 min read",
    category: "Anxiety",
    icon: "❤️",
  },
  {
    title: "Preventing Burnout",
    description: "Recognize the signs and take action early",
    readTime: "6 min read",
    category: "Burnout",
    icon: "📚",
  },
]

const videos = [
  { title: "Breathing Techniques for Anxiety", duration: "8:32" },
  { title: "Building Healthy Study Habits", duration: "12:15" },
  { title: "Self-Compassion Practice", duration: "10:45" },
]

function ResourcesPageContent() {
  const [bookedAppointment, setBookedAppointment] = useState(false)

  const handleBookAppointment = () => {
    setBookedAppointment(true)
    setTimeout(() => setBookedAppointment(false), 3000)
  }

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm bg-card/80">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <h1 className="text-xl md:text-2xl font-semibold text-foreground">Resources</h1>
          <p className="text-xs md:text-sm text-muted-foreground">Support and information when you need it</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 md:py-6 space-y-4 md:space-y-6 max-w-4xl">
        {/* Emergency Helplines */}
        <Card className="border-destructive/30 bg-destructive/10">
          <CardHeader>
            <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
              <span className="text-lg md:text-xl">📞</span>
              Need Immediate Help?
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">Professional support is available 24/7</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {helplines.map((helpline) => (
              <div
                key={helpline.name}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3 rounded-lg bg-background border border-border"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-sm md:text-base text-foreground">{helpline.name}</h3>
                  <p className="text-xs md:text-sm text-foreground/70">{helpline.phone}</p>
                </div>
                <span className="text-[10px] md:text-xs font-medium text-foreground bg-accent/30 px-2 py-1 rounded-full">
                  {helpline.available}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Articles */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
              <span className="text-lg md:text-xl">📚</span>
              Helpful Articles
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">Learn about mental health and wellness</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {articles.map((article, index) => (
              <div
                key={index}
                className="flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg md:text-xl">{article.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-sm md:text-base text-foreground break-words flex-1">
                      {article.title}
                    </h3>
                    <span className="text-lg md:text-xl ml-2 flex-shrink-0">🔗</span>
                  </div>
                  <p className="text-xs md:text-sm text-foreground/70 mb-2">{article.description}</p>
                  <div className="flex items-center gap-2 text-[10px] md:text-xs flex-wrap">
                    <span className="text-foreground/70">{article.readTime}</span>
                    <span className="px-2 py-0.5 bg-secondary/20 text-foreground rounded-full">{article.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Videos */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
              <span className="text-lg md:text-xl">🎥</span>
              Video Resources
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">Watch and learn at your own pace</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {videos.map((video, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg md:text-2xl">▶️</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm md:text-base text-foreground break-words">{video.title}</h3>
                    <p className="text-xs md:text-sm text-foreground/70">{video.duration}</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost" className="hover:bg-background text-foreground flex-shrink-0">
                  <span className="text-base md:text-lg">🔗</span>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Book Counseling */}
        <Card className="bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 border-primary/30">
          <CardContent className="pt-4 md:pt-6 text-center space-y-3">
            <h3 className="text-base md:text-lg font-semibold text-foreground">Ready to talk to someone?</h3>
            <p className="text-xs md:text-sm text-foreground/70">Book a session with a campus counselor</p>
            <Button
              onClick={handleBookAppointment}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs md:text-sm w-full sm:w-auto"
            >
              {bookedAppointment ? "✓ Appointment Requested!" : "Book Appointment"}
            </Button>
          </CardContent>
        </Card>
      </main>

      <Navigation />
    </div>
  )
}

export default function ResourcesPage() {
  return (
    <AuthGuard>
      <ResourcesPageContent />
    </AuthGuard>
  )
}
