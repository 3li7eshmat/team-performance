import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { JourneyBoard } from "@/components/JourneyBoard"

export default async function JourneyPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const { id } = await params
  
  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      performances: {
        orderBy: { month: 'desc' }
      }
    }
  })

  if (!user) {
    return <div>User not found</div>
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">
         <div className="mb-6">
            <a href="/" className="text-indigo-600 hover:underline">← Back to Race</a>
         </div>
         <h1 className="text-3xl font-bold text-gray-900 mb-8">{user.name}&apos;s Journey</h1>
         <JourneyBoard performances={user.performances} />
      </div>
    </main>
  )
}
