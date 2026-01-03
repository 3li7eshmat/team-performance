"use client"

import { useState } from "react"

type User = {
    id: string
    name: string
    email: string
}

export function AdminBoard({ agents, updateAction }: { agents: User[], updateAction: any }) {
    const [selectedMonth, setSelectedMonth] = useState('2023-12')
    
    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="mb-6 flex items-center gap-4">
                <label className="font-semibold text-gray-700">Select Month to Update:</label>
                <input 
                    type="month" 
                    value={selectedMonth} 
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="border rounded px-3 py-2"
                />
            </div>

            <div className="space-y-4">
                <div className="grid grid-cols-5 gap-4 px-4 font-semibold text-gray-500 text-sm uppercase">
                    <div>Agent</div>
                    <div>CSAT</div>
                    <div>AHT</div>
                    <div>Attendance</div>
                    <div>Action</div>
                </div>
                {agents.map((agent) => (
                    <AgentRowForm 
                        key={agent.id} 
                        agent={agent} 
                        month={selectedMonth} 
                        updateAction={updateAction} 
                    />
                ))}
            </div>
        </div>
    )
}

function AgentRowForm({ agent, month, updateAction }: any) {
    return (
        <form action={updateAction} className="grid grid-cols-5 gap-4 items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <input type="hidden" name="userId" value={agent.id} />
            <input type="hidden" name="month" value={month} />
            <div className="font-medium text-gray-900">{agent.name}</div>
            <div>
                <input type="number" name="csat" placeholder="%" className="w-full border rounded px-2 py-1" required step="0.1" />
            </div>
            <div>
                <input type="number" name="aht" placeholder="sec" className="w-full border rounded px-2 py-1" required step="1" />
            </div>
            <div>
                <input type="number" name="attendance" placeholder="%" className="w-full border rounded px-2 py-1" required step="0.1" />
            </div>
            <div>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm w-full">Update</button>
            </div>
        </form>
    )
}
