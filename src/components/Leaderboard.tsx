"use client"

import { motion } from "framer-motion"
import Link from "next/link"

type Agent = {
  id: string
  name: string
  score: number
  csat: number
  aht: number
  attendance: number
}

export function Leaderboard({ data }: { data: Agent[] }) {
  const maxScore = 100 // CSAT is usually out of 100

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
        <span className="mr-2">🏁</span> Performance Race (CSAT)
      </h2>
      <div className="space-y-6">
        {data.map((agent, index) => (
          <div key={agent.id} className="relative group">
             <Link href={`/journey/${agent.id}`} className="block">
              <div className="flex items-center mb-2">
                <div className="w-8 text-lg font-bold text-gray-500">#{index + 1}</div>
                <div className="w-32 font-medium truncate text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {agent.name}
                </div>
                <div className="flex-1 mx-4 bg-gray-100 rounded-full h-10 relative overflow-hidden shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(agent.score / maxScore) * 100}%` }}
                    transition={{ duration: 1.5, delay: index * 0.1, type: "spring", bounce: 0.3 }}
                    className={`h-full rounded-full flex items-center justify-end px-3 text-white font-bold text-sm shadow-sm ${
                      index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' : 
                      index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-400' : 
                      index === 2 ? 'bg-gradient-to-r from-orange-400 to-orange-500' : 'bg-gradient-to-r from-indigo-400 to-indigo-500'
                    }`}
                  >
                    <span className="drop-shadow-md">{agent.score}%</span>
                  </motion.div>
                  
                  {/* Avatar or Car Icon at the end of the bar */}
                  <motion.div
                    initial={{ left: 0 }}
                    animate={{ left: `calc(${(agent.score / maxScore) * 100}% - 30px)` }}
                    transition={{ duration: 1.5, delay: index * 0.1, type: "spring", bounce: 0.3 }}
                    className="absolute top-1/2 -translate-y-1/2 text-2xl"
                  >
                    🏎️
                  </motion.div>
                </div>
                <div className="w-16 text-right text-xs text-gray-500">
                    <div>AHT: {agent.aht}s</div>
                    <div>Att: {agent.attendance}%</div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
