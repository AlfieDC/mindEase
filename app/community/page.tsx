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
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"

type Reply = {
  author: string
  content: string
  time: string
  likes: number
}

type Discussion = {
  title: string
  author: string
  content: string
  replies: Reply[]
  replyCount: number
  likes: number
  time: string
  category: string
  userReacted: boolean
}

const initialDiscussions: Discussion[] = [
  {
    title: "Dealing with exam anxiety",
    author: "Anonymous",
    content:
      "I've been feeling really anxious about my upcoming exams. Does anyone have tips on how to manage this stress?",
    replies: [
      {
        author: "Anonymous",
        content:
          "I find that breaking down study material into smaller chunks helps. Also, practice breathing exercises!",
        time: "1h ago",
        likes: 12,
      },
      {
        author: "Anonymous",
        content:
          "Try the Pomodoro technique - 25 min study, 5 min break. It really helps me stay focused without burning out.",
        time: "30m ago",
        likes: 8,
      },
    ],
    replyCount: 24,
    likes: 45,
    time: "2h ago",
    category: "Study Stress",
    userReacted: false,
  },
  {
    title: "Tips for better sleep schedule",
    author: "Anonymous",
    content:
      "I've been staying up late and it's affecting my energy levels. How do you maintain a healthy sleep schedule?",
    replies: [
      {
        author: "Anonymous",
        content: "Set a consistent bedtime and avoid screens 1 hour before sleep. Game changer for me!",
        time: "2h ago",
        likes: 15,
      },
    ],
    replyCount: 18,
    likes: 32,
    time: "5h ago",
    category: "Self-Care",
    userReacted: false,
  },
  {
    title: "Feeling homesick - anyone else?",
    author: "Anonymous",
    content: "Being away from home for the first time is harder than I expected. Missing my family a lot.",
    replies: [
      {
        author: "Anonymous",
        content: "You're not alone! Video calls with family help me. Also, try to build a support network on campus.",
        time: "12h ago",
        likes: 20,
      },
    ],
    replyCount: 31,
    likes: 58,
    time: "1d ago",
    category: "Homesickness",
    userReacted: false,
  },
]

const initialGroups = [
  { name: "Study Stress Support", members: 234, color: "bg-primary/20 border-primary/30", joined: false },
  { name: "Mindfulness Together", members: 189, color: "bg-secondary/20 border-secondary/30", joined: false },
  { name: "Burnout Recovery", members: 156, color: "bg-accent/20 border-accent/30", joined: false },
]

function CommunityPageContent() {
  const [groups, setGroups] = useState(initialGroups)
  const [discussions, setDiscussions] = useState(initialDiscussions)
  const [showNewPostDialog, setShowNewPostDialog] = useState(false)
  const [showThreadDialog, setShowThreadDialog] = useState(false)
  const [selectedThread, setSelectedThread] = useState<Discussion | null>(null)
  const [newPostForm, setNewPostForm] = useState({ title: "", content: "", category: "General" })
  const [replyContent, setReplyContent] = useState("")

  const handleJoinGroup = (groupName: string) => {
    setGroups(
      groups.map((group) =>
        group.name === groupName
          ? { ...group, joined: !group.joined, members: group.joined ? group.members - 1 : group.members + 1 }
          : group,
      ),
    )
  }

  const handleOpenNewPost = () => {
    setNewPostForm({ title: "", content: "", category: "General" })
    setShowNewPostDialog(true)
  }

  const handleCreatePost = () => {
    if (newPostForm.title && newPostForm.content) {
      const newPost: Discussion = {
        title: newPostForm.title,
        content: newPostForm.content,
        author: "You",
        replies: [],
        replyCount: 0,
        likes: 0,
        time: "Just now",
        category: newPostForm.category,
        userReacted: false,
      }
      setDiscussions([newPost, ...discussions])
      setShowNewPostDialog(false)
    }
  }

  const handleOpenThread = (discussion: Discussion) => {
    setSelectedThread(discussion)
    setReplyContent("")
    setShowThreadDialog(true)
  }

  const handleAddReply = () => {
    if (replyContent && selectedThread) {
      const newReply: Reply = {
        author: "You",
        content: replyContent,
        time: "Just now",
        likes: 0,
      }

      const updatedDiscussions = discussions.map((d) =>
        d.title === selectedThread.title
          ? { ...d, replies: [...d.replies, newReply], replyCount: d.replyCount + 1 }
          : d,
      )

      setDiscussions(updatedDiscussions)
      setSelectedThread({
        ...selectedThread,
        replies: [...selectedThread.replies, newReply],
        replyCount: selectedThread.replyCount + 1,
      })
      setReplyContent("")
    }
  }

  const handleReact = (discussionTitle: string) => {
    const updatedDiscussions = discussions.map((d) =>
      d.title === discussionTitle
        ? { ...d, userReacted: !d.userReacted, likes: d.userReacted ? d.likes - 1 : d.likes + 1 }
        : d,
    )
    setDiscussions(updatedDiscussions)

    if (selectedThread && selectedThread.title === discussionTitle) {
      setSelectedThread({
        ...selectedThread,
        userReacted: !selectedThread.userReacted,
        likes: selectedThread.userReacted ? selectedThread.likes - 1 : selectedThread.likes + 1,
      })
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm bg-card/80">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <h1 className="text-xl md:text-2xl font-semibold text-foreground">Community</h1>
          <p className="text-xs md:text-sm text-muted-foreground">Connect with peers who understand</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 md:py-6 space-y-4 md:space-y-6 max-w-4xl">
        {/* Safety Notice */}
        <Card className="bg-accent/20 border-accent/30">
          <CardContent className="pt-4 md:pt-6">
            <div className="flex items-start gap-3">
              <span className="text-xl md:text-2xl flex-shrink-0">🛡️</span>
              <div>
                <p className="text-xs md:text-sm font-medium text-foreground mb-1">Safe Space</p>
                <p className="text-xs md:text-sm text-foreground/70 leading-relaxed">
                  All discussions are anonymous and moderated. Be kind and supportive to fellow students.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support Groups */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
              <span className="text-lg md:text-xl">👥</span>
              Support Groups
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">Join communities that match your needs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {groups.map((group) => (
              <div
                key={group.name}
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 md:p-4 rounded-lg border ${group.color}`}
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-sm md:text-base text-foreground">{group.name}</h3>
                  <p className="text-xs md:text-sm text-foreground/70">{group.members} members</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleJoinGroup(group.name)}
                  className={`text-xs md:text-sm w-full sm:w-auto ${
                    group.joined
                      ? "bg-primary/20 border-primary text-foreground hover:bg-primary/30"
                      : "hover:bg-background bg-transparent text-foreground"
                  }`}
                >
                  {group.joined ? "✓ Joined" : "Join"}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Discussions */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="text-base md:text-lg text-foreground flex items-center gap-2">
                  <span className="text-lg md:text-xl">💬</span>
                  Recent Discussions
                </CardTitle>
                <CardDescription className="text-xs md:text-sm">Share and learn from others</CardDescription>
              </div>
              <Button
                size="sm"
                onClick={handleOpenNewPost}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs md:text-sm w-full sm:w-auto"
              >
                New Post
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {discussions.map((discussion, index) => (
              <div
                key={index}
                onClick={() => handleOpenThread(discussion)}
                className="p-3 md:p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm md:text-base text-foreground mb-1 break-words">
                      {discussion.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] md:text-xs text-foreground/70 flex-wrap">
                      <span>{discussion.author}</span>
                      <span>•</span>
                      <span>{discussion.time}</span>
                      <span className="px-2 py-0.5 bg-primary/20 text-foreground rounded-full">
                        {discussion.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs md:text-sm text-foreground/70">
                  <span className="flex items-center gap-1">💬 {discussion.replyCount}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleReact(discussion.title)
                    }}
                    className={`flex items-center gap-1 hover:text-foreground transition-colors ${
                      discussion.userReacted ? "text-red-500" : ""
                    }`}
                  >
                    {discussion.userReacted ? "❤️" : "🤍"} {discussion.likes}
                  </button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>

      <Dialog open={showNewPostDialog} onOpenChange={setShowNewPostDialog}>
        <DialogContent className="bg-card text-foreground w-[calc(100vw-2rem)] sm:w-[95vw] max-w-md mx-4 sm:mx-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg">Create New Post</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">Share your thoughts or ask for support</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 sm:space-y-4 py-3 sm:py-4">
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Title</label>
              <Input
                value={newPostForm.title}
                onChange={(e) => setNewPostForm({ ...newPostForm, title: e.target.value })}
                placeholder="What's on your mind?"
                className="bg-background text-foreground text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Content</label>
              <Textarea
                value={newPostForm.content}
                onChange={(e) => setNewPostForm({ ...newPostForm, content: e.target.value })}
                placeholder="Share more details..."
                className="bg-background text-foreground min-h-[100px] sm:min-h-[120px] text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Category</label>
              <div className="grid grid-cols-2 gap-2">
                {["General", "Study Stress", "Self-Care", "Homesickness"].map((cat) => (
                  <Button
                    key={cat}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setNewPostForm({ ...newPostForm, category: cat })}
                    className={`text-xs ${newPostForm.category === cat ? "bg-primary/20 border-primary" : ""}`}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowNewPostDialog(false)} className="w-full sm:w-auto text-sm">
              Cancel
            </Button>
            <Button
              onClick={handleCreatePost}
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto text-sm"
            >
              Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showThreadDialog} onOpenChange={setShowThreadDialog}>
        <DialogContent className="bg-card text-foreground w-[calc(100vw-2rem)] sm:w-[95vw] max-w-2xl mx-4 sm:mx-auto max-h-[85vh] overflow-y-auto p-4 sm:p-6">
          {selectedThread && (
            <>
              <DialogHeader>
                <DialogTitle className="text-base sm:text-lg md:text-xl pr-6">{selectedThread.title}</DialogTitle>
                <DialogDescription>
                  <div className="flex items-center gap-2 text-[10px] sm:text-xs mt-2 flex-wrap">
                    <span>{selectedThread.author}</span>
                    <span>•</span>
                    <span>{selectedThread.time}</span>
                    <span className="px-2 py-0.5 bg-primary/20 text-foreground rounded-full">
                      {selectedThread.category}
                    </span>
                  </div>
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                {/* Original Post Content */}
                <div className="p-3 sm:p-4 bg-muted/30 rounded-lg">
                  <p className="text-foreground leading-relaxed text-sm sm:text-base">{selectedThread.content}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs sm:text-sm text-foreground/70">
                    <button
                      onClick={() => handleReact(selectedThread.title)}
                      className={`flex items-center gap-1 hover:text-foreground transition-colors ${
                        selectedThread.userReacted ? "text-red-500" : ""
                      }`}
                    >
                      {selectedThread.userReacted ? "❤️" : "🤍"} {selectedThread.likes}
                    </button>
                  </div>
                </div>

                {/* Replies */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground flex items-center gap-2 text-sm sm:text-base">
                    <span>💬</span>
                    Replies ({selectedThread.replies.length})
                  </h4>
                  {selectedThread.replies.map((reply, idx) => (
                    <div key={idx} className="p-3 bg-muted/20 rounded-lg border border-border">
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs text-foreground/70 mb-2">
                        <span className="font-medium">{reply.author}</span>
                        <span>•</span>
                        <span>{reply.time}</span>
                      </div>
                      <p className="text-foreground text-xs sm:text-sm leading-relaxed">{reply.content}</p>
                      <div className="flex items-center gap-2 mt-2 text-[10px] sm:text-xs text-foreground/70">
                        <span className="flex items-center gap-1">🤍 {reply.likes}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Form */}
                <div className="space-y-2 pt-4 border-t border-border">
                  <label className="text-xs sm:text-sm font-medium text-foreground">Add a reply</label>
                  <Textarea
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder="Share your thoughts or support..."
                    className="bg-background text-foreground min-h-[60px] sm:min-h-[80px] text-sm"
                  />
                  <Button
                    onClick={handleAddReply}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 w-full text-sm"
                    disabled={!replyContent.trim()}
                  >
                    Post Reply
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Navigation />
    </div>
  )
}

export default function CommunityPage() {
  return (
    <AuthGuard>
      <CommunityPageContent />
    </AuthGuard>
  )
}
