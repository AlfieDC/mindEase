"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function WeeklyInsights() {
  const weekData = [
    { day: "Mon", mood: 4 },
    { day: "Tue", mood: 3 },
    { day: "Wed", mood: 5 },
    { day: "Thu", mood: 4 },
    { day: "Fri", mood: 3 },
    { day: "Sat", mood: 5 },
    { day: "Sun", mood: 4 },
  ]

  const maxMood = 5
  const avgMood = (weekData.reduce((sum, d) => sum + d.mood, 0) / weekData.length).toFixed(1)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-foreground">Weekly Mood Trend</CardTitle>
            <CardDescription>Your emotional journey this week</CardDescription>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-foreground bg-accent/30 px-3 py-1 rounded-full">
            <span>📈</span>
            {avgMood}/5
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between gap-2 h-32">
          {weekData.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-muted rounded-t-lg relative overflow-hidden" style={{ height: "100%" }}>
                <div
                  className="absolute bottom-0 w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all"
                  style={{ height: `${(data.mood / maxMood) * 100}%` }}
                />
              </div>
              <span className="text-xs font-medium text-muted-foreground">{data.day}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
          <div className="flex items-start gap-3">
            <span className="text-xl">📅</span>
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Insight</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your mood has been stable this week. Keep up the self-care routine! 💙
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
