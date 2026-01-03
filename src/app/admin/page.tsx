import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { AdminBoard } from "@/components/AdminBoard"
import { revalidatePath } from "next/cache"

export default async function AdminPage() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'ADMIN') {
    redirect("/")
  }

  const agents = await prisma.user.findMany({
    where: { role: 'AGENT' },
    orderBy: { name: 'asc' }
  })

  async function updatePerformance(formData: FormData) {
    "use server"
    
    const userId = formData.get('userId') as string
    const month = formData.get('month') as string
    const csat = parseFloat(formData.get('csat') as string)
    const aht = parseFloat(formData.get('aht') as string)
    const attendance = parseFloat(formData.get('attendance') as string)
    
    if (!userId || !month || isNaN(csat) || isNaN(aht) || isNaN(attendance)) {
        return
    }

    await prisma.performance.upsert({
        where: {
            userId_month: {
                userId,
                month
            }
        },
        update: {
            csat,
            aht,
            attendance
        },
        create: {
            userId,
            month,
            csat,
            aht,
            attendance
        }
    })

    revalidatePath('/')
    revalidatePath(`/journey/${userId}`)
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">
         <header className="mb-8">
            <a href="/" className="text-indigo-600 hover:underline">← Back to Dashboard</a>
            <h1 className="text-3xl font-bold text-gray-900 mt-2">Admin Control Center</h1>
            <p className="text-gray-500">Update Agent Performance Data</p>
         </header>

         <AdminBoard agents={agents} updateAction={updatePerformance} />
      </div>
    </main>
  )
}
