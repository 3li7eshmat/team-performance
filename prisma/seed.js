const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash('password123', 10)

  // Admin
  const admin = await prisma.user.upsert({
    where: { username: 'ali.heshmat' },
    update: {},
    create: {
      username: 'ali.heshmat',
      email: 'ali.heshmat@example.com',
      name: 'Ali Heshmat',
      password,
      role: 'ADMIN',
      team: 'Management'
    },
  })

  console.log({ admin })

  // Agents
  const agents = ['Agent 1', 'Agent 2', 'Agent 3', 'Agent 4', 'Agent 5']
  for (const name of agents) {
    const username = name.replace(' ', '.').toLowerCase()
    const email = `${username}@example.com`
    const user = await prisma.user.upsert({
      where: { username },
      update: {},
      create: {
        username,
        email,
        name,
        password,
        role: 'AGENT',
        team: 'Alpha Team'
      },
    })
    
    // Check if performance exists
    const existingPerf = await prisma.performance.findUnique({
        where: {
            userId_month: {
                userId: user.id,
                month: '2023-12'
            }
        }
    })

    if (!existingPerf) {
        await prisma.performance.create({
        data: {
            userId: user.id,
            month: '2023-12',
            csat: Math.floor(Math.random() * (100 - 80) + 80),
            aht: Math.floor(Math.random() * (400 - 200) + 200),
            attendance: Math.floor(Math.random() * (100 - 90) + 90),
        }
        })
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
