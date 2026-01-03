import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Leaderboard } from "@/components/Leaderboard"

export default async function Home() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  // Fetch latest month performance for all agents
  // In a real app, calculate "current month" dynamically
  const month = '2023-12' 
  
  const performances = await prisma.performance.findMany({
    where: {
      month: month
    },
    include: {
      user: true
    },
    orderBy: [
      { csat: 'desc' },
    ]
  })

  const leaderboardData = performances.map(p => {
    return {
        id: p.userId,
        name: p.user.name,
        csat: p.csat,
        aht: p.aht,
        attendance: p.attendance,
        score: p.csat 
    }
  })

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-indigo-900">🏁 Performance Arena</h1>
            <p className="text-gray-500 mt-1">Current Month Race: {month}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
                <div className="font-semibold text-gray-900">{session.user?.name}</div>
                <div className="text-xs text-gray-500">{session.user?.role}</div>
            </div>
            {session.user.role === 'ADMIN' && (
               <a href="/admin" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                 Update Board
               </a>
            )}
          </div>
        </header>

        <Leaderboard data={leaderboardData} />
        
        <div className="mt-12">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Team Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h4 className="text-gray-500 text-sm font-medium uppercase">Avg CSAT</h4>
                    <p className="text-3xl font-bold text-indigo-600 mt-2">
                        {Math.round(leaderboardData.reduce((acc, curr) => acc + curr.csat, 0) / (leaderboardData.length || 1))}%
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h4 className="text-gray-500 text-sm font-medium uppercase">Avg AHT</h4>
                    <p className="text-3xl font-bold text-blue-600 mt-2">
                        {Math.round(leaderboardData.reduce((acc, curr) => acc + curr.aht, 0) / (leaderboardData.length || 1))}s
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h4 className="text-gray-500 text-sm font-medium uppercase">Avg Attendance</h4>
                    <p className="text-3xl font-bold text-green-600 mt-2">
                        {Math.round(leaderboardData.reduce((acc, curr) => acc + curr.attendance, 0) / (leaderboardData.length || 1))}%
                    </p>
                </div>
            </div>
        </div>
      </div>
    </main>
  )
}
