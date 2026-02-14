import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await hash('demo1234', 12)

  const user = await prisma.user.upsert({
    where: { email: 'demo@harborpilot.app' },
    update: {},
    create: {
      name: 'Demo Captain',
      email: 'demo@harborpilot.app',
      password,
    },
  })

  const vessel = await prisma.vessel.upsert({
    where: { id: 'demo-vessel-1' },
    update: {},
    create: {
      id: 'demo-vessel-1',
      name: 'Sea Breeze',
      type: 'SAILBOAT',
      length: 32,
      userId: user.id,
    },
  })

  // Add a sample position in Boston Harbor
  await prisma.vesselPosition.create({
    data: {
      vesselId: vessel.id,
      latitude: 42.3601,
      longitude: -71.0489,
      heading: 45,
      speed: 5.2,
    },
  })

  console.log('Seeded demo user:', user.email)
  console.log('Seeded demo vessel:', vessel.name)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
