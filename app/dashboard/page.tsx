"use client"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { SYLLABUS, SUBJECT_META, Subject } from "@/lib/syllabus"

type ProgressMap = Record<string, boolean>

function progressKey(weekIndex: number, topicKey: string) {
  return `${weekIndex}:${topicKey}`
}

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [progress, setProgress] = useState<ProgressMap>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  useEffect(() => {
    if (status !== "authenticated") return
    fetch("/api/progress")
      .then(r => r.json())
      .then(rows => {
        const map: ProgressMap = {}
        rows.forEach((r: any) => {
          map[progressKey(r.weekIndex, r.topicKey)] = r.done
        })
        setProgress(map)
        setLoading(false)
      })
  }, [status])

  async function toggle(weekIndex: number, topicKey: string) {
    const key = progressKey(weekIndex, topicKey)
    const newDone = !progress[key]
    setProgress(prev => ({ ...prev, [key]: newDone }))
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weekIndex, topicKey, done: newDone }),
    })
  }

  const allTopics = SYLLABUS.flatMap((w, wi) => w.topics.map((_, ti) => progressKey(wi, String(ti))))
  const completed = allTopics.filter(k => progress[k]).length
  const pct = allTopics.length ? Math.round((completed / allTopics.length) * 100) : 0

  const subjectStats = Object.keys(SUBJECT_META).map(s => {
    const weeks = SYLLABUS.filter(w => w.subject === s)
    const total = weeks.flatMap((w, _) => w.topics).length
    const done = weeks.reduce((acc, w) => {
      const wi = SYLLABUS.indexOf(w)
      return acc + w.topics.filter((_, ti) => progress[progressKey(wi, String(ti))]).length
    }, 0)
    return { subject: s as Subject, total, done }
  }).filter(s => s.total > 0)

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg">GATE DA Tracker</h1>
          <p className="text-slate-400 text-sm">GATE 2027 · Data Science & AI</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-slate-400 text-sm hidden sm:block">{session?.user?.name || session?.user?.email}</span>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-sm text-slate-400 hover:text-white border border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Overall progress */}
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-slate-400 text-sm">Overall progress</p>
              <p className="text-4xl font-bold mt-1">{pct}%</p>
            </div>
            <p className="text-slate-400 text-sm">{completed} / {allTopics.length} topics</p>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Subject breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {subjectStats.map(({ subject, total, done }) => {
            const meta = SUBJECT_META[subject]
            const p = total ? Math.round((done / total) * 100) : 0
            return (
              <div key={subject} className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                <p className="text-xs text-slate-400 truncate">{meta.label}</p>
                <p className="text-xl font-bold mt-1">{p}%</p>
                <div className="h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${p}%`, backgroundColor: meta.color }}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">{done}/{total}</p>
              </div>
            )
          })}
        </div>

        {/* Week list */}
        <div className="space-y-3">
          {SYLLABUS.map((week, wi) => {
            const meta = SUBJECT_META[week.subject]
            const doneCount = week.topics.filter((_, ti) => progress[progressKey(wi, String(ti))]).length
            const weekPct = Math.round((doneCount / week.topics.length) * 100)
            return (
              <div key={wi} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                {/* Week header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-slate-500">W{week.week.toString().padStart(2, "0")}</span>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: meta.bg, color: meta.color }}
                    >
                      {meta.label}
                    </span>
                    <span className="text-slate-400 text-sm hidden sm:block">{week.dates}</span>
                  </div>
                  <span className="text-sm text-slate-400">{doneCount}/{week.topics.length}</span>
                </div>
                {/* Progress bar */}
                <div className="h-0.5 bg-slate-800">
                  <div
                    className="h-full transition-all duration-300"
                    style={{ width: `${weekPct}%`, backgroundColor: meta.color }}
                  />
                </div>
                {/* Topics */}
                <div className="divide-y divide-slate-800/50">
                  {week.topics.map((topic, ti) => {
                    const key = progressKey(wi, String(ti))
                    const done = !!progress[key]
                    return (
                      <button
                        key={ti}
                        onClick={() => toggle(wi, String(ti))}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800/50 transition-colors text-left"
                      >
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border transition-all ${
                            done
                              ? "border-transparent"
                              : "border-slate-600 bg-transparent"
                          }`}
                          style={done ? { backgroundColor: meta.color } : {}}
                        >
                          {done && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={`text-sm ${done ? "line-through text-slate-500" : "text-slate-200"}`}>
                          {topic}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
