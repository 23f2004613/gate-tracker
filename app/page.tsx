import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function Home() {
  const session = await getServerSession(authOptions)
  if (session) redirect("/dashboard")

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white px-4">
      <div className="max-w-lg text-center space-y-6">
        <div className="inline-block bg-purple-500/20 border border-purple-400/30 rounded-full px-4 py-1 text-sm text-purple-300 mb-2">
          GATE DA 2027
        </div>
        <h1 className="text-5xl font-bold tracking-tight">
          Study Tracker
        </h1>
        <p className="text-slate-400 text-lg">
          Track your GATE Data Science & AI preparation week by week. Stay on top of every topic from Probability to Deep Learning.
        </p>
        <div className="flex gap-4 justify-center pt-2">
          <Link
            href="/register"
            className="bg-purple-600 hover:bg-purple-500 transition-colors px-6 py-3 rounded-lg font-medium"
          >
            Get started
          </Link>
          <Link
            href="/login"
            className="border border-white/20 hover:bg-white/10 transition-colors px-6 py-3 rounded-lg font-medium"
          >
            Sign in
          </Link>
        </div>
        <p className="text-slate-500 text-sm pt-4">
          19 weeks · 7 subjects · Full GATE DA syllabus
        </p>
      </div>
    </main>
  )
}
