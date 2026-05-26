import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const rows = await prisma.progress.findMany({
    where: { userId: session.user.id },
  })
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { weekIndex, topicKey, done } = await req.json()
  const row = await prisma.progress.upsert({
    where: { userId_weekIndex_topicKey: { userId: session.user.id, weekIndex, topicKey } },
    update: { done },
    create: { userId: session.user.id, weekIndex, topicKey, done },
  })
  return NextResponse.json(row)
}
