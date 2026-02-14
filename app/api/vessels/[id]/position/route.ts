import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/get-session'
import { positionSchema } from '@/lib/validators'

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const vessel = await prisma.vessel.findFirst({
    where: { id: params.id, userId: session.user.id },
  })

  if (!vessel) {
    return NextResponse.json({ error: 'Vessel not found' }, { status: 404 })
  }

  const { searchParams } = new URL(req.url)
  const limit = parseInt(searchParams.get('limit') || '100')

  const positions = await prisma.vesselPosition.findMany({
    where: { vesselId: params.id },
    orderBy: { timestamp: 'desc' },
    take: Math.min(limit, 1000),
  })

  return NextResponse.json(positions)
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const vessel = await prisma.vessel.findFirst({
    where: { id: params.id, userId: session.user.id },
  })

  if (!vessel) {
    return NextResponse.json({ error: 'Vessel not found' }, { status: 404 })
  }

  try {
    const body = await req.json()
    const parsed = positionSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      )
    }

    const position = await prisma.vesselPosition.create({
      data: {
        vesselId: params.id,
        latitude: parsed.data.latitude,
        longitude: parsed.data.longitude,
        heading: parsed.data.heading ?? null,
        speed: parsed.data.speed ?? null,
      },
    })

    return NextResponse.json(position, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
