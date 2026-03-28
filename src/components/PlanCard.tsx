'use client'

import { useRef, useEffect } from 'react'
import { Plan } from '@/hooks/useStore'
import { deletePlan } from '@/app/actions/plans'
import { useStore } from '@/hooks/useStore'
import gsap from 'gsap'
import { Trash2 } from 'lucide-react'

export function PlanCard({ plan, onDragStart }: { plan: Plan; onDragStart: (e: React.DragEvent) => void }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const deleteLocalPlan = useStore(state => state.deletePlan)

  const handleDelete = async () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        onComplete: async () => {
          deleteLocalPlan(plan.id)
          await deletePlan(plan.id)
        }
      })
    }
  }

  const priorityColors = {
    Low: 'bg-green-500/10 text-green-500 border-green-500/20',
    Medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    High: 'bg-red-500/10 text-red-500 border-red-500/20',
  }

  return (
    <div
      ref={cardRef}
      draggable
      onDragStart={onDragStart}
      className="group relative bg-zinc-800 p-4 rounded-lg border border-zinc-700 cursor-grab active:cursor-grabbing hover:border-blue-500/50 transition-colors"
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-zinc-100">{plan.title}</h4>
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-400 transition-all"
        >
          <Trash2 size={16} />
        </button>
      </div>
      {plan.description && (
        <p className="text-sm text-zinc-400 mb-3 line-clamp-2">{plan.description}</p>
      )}
      <div className="flex items-center gap-2 mt-auto">
        <span className={`text-xs px-2 py-1 rounded-md border ${priorityColors[plan.priority]}`}>
          {plan.priority}
        </span>
        {plan.deadline && (
          <span className="text-xs text-zinc-500 ml-auto">
            {new Date(plan.deadline).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  )
}
