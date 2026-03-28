'use client'

import { useEffect, useRef } from 'react'
import { Plan, useStore } from '@/hooks/useStore'
import { PlanCard } from './PlanCard'
import { AddPlanDialog } from './AddPlanDialog'
import gsap from 'gsap'
import { updatePlan } from '@/app/actions/plans'

const columns = ['Pending', 'In Progress', 'Completed'] as const

export function KanbanBoard({ initialPlans }: { initialPlans: Plan[] }) {
  const { plans, setPlans, updatePlan: updateLocalPlan } = useStore()
  const boardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPlans(initialPlans)
  }, [initialPlans, setPlans])

  useEffect(() => {
    if (boardRef.current) {
      gsap.fromTo(
        boardRef.current.children,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
      )
    }
  }, [])

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('planId', id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = async (e: React.DragEvent, status: Plan['status']) => {
    e.preventDefault()
    const planId = e.dataTransfer.getData('planId')
    if (planId) {
      const plan = plans.find(p => p.id === planId)
      if (plan && plan.status !== status) {
        // Optimistic update
        updateLocalPlan(planId, { status })
        // Server update
        await updatePlan(planId, { status })
      }
    }
  }

  return (
    <div>
      <div className="mb-4">
        <AddPlanDialog />
      </div>
      <div ref={boardRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((column) => (
          <div
            key={column}
            className="flex flex-col bg-zinc-900/50 rounded-xl p-4 min-h-[500px] border border-zinc-800"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column)}
          >
            <h3 className="font-semibold text-lg mb-4 text-zinc-300 flex items-center justify-between">
              {column}
              <span className="text-sm bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
                {plans.filter((p) => p.status === column).length}
              </span>
            </h3>
            <div className="flex-1 space-y-3">
              {plans
                .filter((p) => p.status === column)
                .map((plan) => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    onDragStart={(e) => handleDragStart(e, plan.id)}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
