"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"

type ScheduleItem = {
  time: string
  title: string
  type: string
  icon: string
  color: string
}

const initialSchedule: ScheduleItem[] = [
  { time: "9:00 AM", title: "Study Session", type: "study", icon: "📚", color: "border-l-primary" },
  { time: "10:30 AM", title: "Break & Breathe", type: "break", icon: "☕", color: "border-l-accent" },
  { time: "11:00 AM", title: "Class", type: "study", icon: "📚", color: "border-l-primary" },
  { time: "1:00 PM", title: "Lunch Break", type: "break", icon: "☕", color: "border-l-accent" },
  { time: "2:00 PM", title: "Study Session", type: "study", icon: "📚", color: "border-l-primary" },
  { time: "4:00 PM", title: "Exercise", type: "selfcare", icon: "💪", color: "border-l-secondary" },
  { time: "6:00 PM", title: "Meditation", type: "selfcare", icon: "🧘", color: "border-l-secondary" },
]

function SchedulePageContent() {
  const [schedule, setSchedule] = useState(initialSchedule)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<ScheduleItem>({
    time: "",
    title: "",
    type: "study",
    icon: "📚",
    color: "border-l-primary",
  })

  const handleEditTask = (index: number) => {
    setEditingIndex(index)
    setEditForm(schedule[index])
    setShowEditDialog(true)
  }

  const handleSaveEdit = () => {
    if (editingIndex !== null) {
      const newSchedule = [...schedule]
      newSchedule[editingIndex] = editForm
      setSchedule(newSchedule)
      setShowEditDialog(false)
      setEditingIndex(null)
    }
  }

  const handleOpenAddDialog = () => {
    setEditForm({
      time: "7:00 PM",
      title: "New Activity",
      type: "selfcare",
      icon: "✨",
      color: "border-l-secondary",
    })
    setShowAddDialog(true)
  }

  const handleAddTask = () => {
    setSchedule([...schedule, editForm])
    setShowAddDialog(false)
  }

  const handleDeleteTask = (index: number) => {
    setSchedule(schedule.filter((_, i) => i !== index))
  }

  const handleTypeChange = (type: string) => {
    let icon = "📚"
    let color = "border-l-primary"

    if (type === "break") {
      icon = "☕"
      color = "border-l-accent"
    } else if (type === "selfcare") {
      icon = "🧘"
      color = "border-l-secondary"
    }

    setEditForm({ ...editForm, type, icon, color })
  }

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm bg-card/80">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <h1 className="text-xl md:text-2xl font-semibold text-foreground">Schedule</h1>
          <p className="text-xs md:text-sm text-muted-foreground">Balance your day with study and self-care</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 md:py-6 space-y-4 md:space-y-6 max-w-4xl">
        {/* Today's Overview */}
        <div className="grid grid-cols-3 gap-2 md:gap-3">
          <Card className="bg-primary/20 border-primary/30">
            <CardContent className="pt-4 md:pt-6 text-center">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {schedule.filter((s) => s.type === "study").length}
              </div>
              <div className="text-[10px] md:text-xs text-foreground/70 mt-1">Study blocks</div>
            </CardContent>
          </Card>
          <Card className="bg-accent/20 border-accent/30">
            <CardContent className="pt-4 md:pt-6 text-center">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {schedule.filter((s) => s.type === "break").length}
              </div>
              <div className="text-[10px] md:text-xs text-foreground/70 mt-1">Breaks</div>
            </CardContent>
          </Card>
          <Card className="bg-secondary/20 border-secondary/30">
            <CardContent className="pt-4 md:pt-6 text-center">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {schedule.filter((s) => s.type === "selfcare").length}
              </div>
              <div className="text-[10px] md:text-xs text-foreground/70 mt-1">Self-care</div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
                  <span className="text-lg md:text-xl">📅</span>
                  Today's Schedule
                </CardTitle>
                <CardDescription className="text-xs md:text-sm">Monday, October 10, 2025</CardDescription>
              </div>
              <Button
                size="sm"
                onClick={handleOpenAddDialog}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs md:text-sm w-full sm:w-auto"
              >
                <span className="mr-1">➕</span>
                Add
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {schedule.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3 rounded-lg border-l-4 bg-muted/30 ${item.color}`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0 w-full">
                  <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center flex-shrink-0">
                    <span className="text-xl md:text-2xl">{item.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm md:text-base text-foreground">{item.title}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground flex items-center gap-1">
                      <span>🕐</span>
                      {item.time}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto justify-end">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEditTask(index)}
                    className="text-foreground hover:bg-primary/20 flex-1 sm:flex-none"
                  >
                    ✏️
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteTask(index)}
                    className="text-foreground hover:bg-destructive/20 flex-1 sm:flex-none"
                  >
                    🗑️
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Reminder */}
        <Card className="bg-gradient-to-br from-accent/20 to-secondary/20 border-accent/30">
          <CardContent className="pt-4 md:pt-6">
            <p className="text-xs md:text-sm text-foreground text-center leading-relaxed">
              💡 <strong>Tip:</strong> Taking regular breaks improves focus and reduces stress. Don't forget to hydrate!
              💧
            </p>
          </CardContent>
        </Card>
      </main>

      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="bg-card text-foreground w-[calc(100vw-2rem)] sm:w-[95vw] max-w-md mx-4 sm:mx-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg">Edit Activity</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">Update the details of your activity</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 sm:space-y-4 py-3 sm:py-4">
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Time</label>
              <Input
                value={editForm.time}
                onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                placeholder="e.g., 9:00 AM"
                className="bg-background text-foreground text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Title</label>
              <Input
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                placeholder="e.g., Study Session"
                className="bg-background text-foreground text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Type</label>
              <div className="flex flex-col xs:flex-row gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTypeChange("study")}
                  className={`flex-1 text-xs sm:text-sm ${editForm.type === "study" ? "bg-primary/20 border-primary" : ""}`}
                >
                  📚 Study
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTypeChange("break")}
                  className={`flex-1 text-xs sm:text-sm ${editForm.type === "break" ? "bg-accent/20 border-accent" : ""}`}
                >
                  ☕ Break
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTypeChange("selfcare")}
                  className={`flex-1 text-xs sm:text-sm ${editForm.type === "selfcare" ? "bg-secondary/20 border-secondary" : ""}`}
                >
                  🧘 Self-care
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowEditDialog(false)} className="w-full sm:w-auto text-sm">
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto text-sm"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="bg-card text-foreground w-[calc(100vw-2rem)] sm:w-[95vw] max-w-md mx-4 sm:mx-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg">Add New Activity</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Create a new activity for your schedule
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 sm:space-y-4 py-3 sm:py-4">
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Time</label>
              <Input
                value={editForm.time}
                onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                placeholder="e.g., 9:00 AM"
                className="bg-background text-foreground text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Title</label>
              <Input
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                placeholder="e.g., Study Session"
                className="bg-background text-foreground text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Type</label>
              <div className="flex flex-col xs:flex-row gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTypeChange("study")}
                  className={`flex-1 text-xs sm:text-sm ${editForm.type === "study" ? "bg-primary/20 border-primary" : ""}`}
                >
                  📚 Study
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTypeChange("break")}
                  className={`flex-1 text-xs sm:text-sm ${editForm.type === "break" ? "bg-accent/20 border-accent" : ""}`}
                >
                  ☕ Break
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTypeChange("selfcare")}
                  className={`flex-1 text-xs sm:text-sm ${editForm.type === "selfcare" ? "bg-secondary/20 border-secondary" : ""}`}
                >
                  🧘 Self-care
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowAddDialog(false)} className="w-full sm:w-auto text-sm">
              Cancel
            </Button>
            <Button
              onClick={handleAddTask}
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto text-sm"
            >
              Add Activity
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Navigation />
    </div>
  )
}

export default function SchedulePage() {
  return (
    <AuthGuard>
      <SchedulePageContent />
    </AuthGuard>
  )
}
