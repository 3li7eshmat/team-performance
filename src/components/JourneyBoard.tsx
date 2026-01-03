"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from "framer-motion"

type Performance = {
  id: string
  month: string
  csat: number
  aht: number
  attendance: number
  target_csat: number
  target_aht: number
  target_attendance: number
}

export function JourneyBoard({ performances }: { performances: Performance[] }) {
  const sortedData = [...performances].sort((a, b) => a.month.localeCompare(b.month))

  return (
    <div className="space-y-8">
      {/* Visual Journey - Charts */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Performance Trends</h2>
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sortedData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="csat" stroke="#8884d8" name="CSAT" strokeWidth={2} />
                    <Line type="monotone" dataKey="attendance" stroke="#82ca9d" name="Attendance" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Breakdown Cards */}
      <div className="grid grid-cols-1 gap-6">
        {performances.map((perf) => {
             const achievedCsat = perf.csat >= (perf.target_csat ?? 90)
             const achievedAht = perf.aht <= (perf.target_aht ?? 300)
             const achievedAtt = perf.attendance >= (perf.target_attendance ?? 95)

             return (
                 <motion.div 
                    key={perf.id} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl shadow-md overflow-hidden border-l-4 border-indigo-500"
                 >
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">{perf.month} Mission Report</h3>
                            <span className="text-sm text-gray-500">Target vs Actual</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <AchievementCard 
                                label="CSAT" 
                                value={perf.csat} 
                                target={perf.target_csat ?? 90} 
                                achieved={achievedCsat} 
                                unit="%"
                            />
                             <AchievementCard 
                                label="AHT" 
                                value={perf.aht} 
                                target={perf.target_aht ?? 300} 
                                achieved={achievedAht} 
                                unit="s"
                                inverse={true}
                            />
                             <AchievementCard 
                                label="Attendance" 
                                value={perf.attendance} 
                                target={perf.target_attendance ?? 95} 
                                achieved={achievedAtt} 
                                unit="%"
                            />
                        </div>
                    </div>
                 </motion.div>
             )
        })}
      </div>
    </div>
  )
}

function AchievementCard({ label, value, target, achieved, unit }: any) {
    return (
        <div className={`p-4 rounded-lg border ${achieved ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-700">{label}</span>
                {achieved ? <span className="text-green-600 text-xl">🏆</span> : <span className="text-red-500 text-xl">⚠️</span>}
            </div>
            <div className="flex items-end gap-2">
                <span className={`text-2xl font-bold ${achieved ? 'text-green-700' : 'text-red-700'}`}>
                    {value}{unit}
                </span>
                <span className="text-sm text-gray-500 mb-1">
                    / {target}{unit}
                </span>
            </div>
            <div className="mt-2 text-xs font-medium uppercase tracking-wide">
                {achieved ? <span className="text-green-600">Achieved</span> : <span className="text-red-500">Missed</span>}
            </div>
        </div>
    )
}
