import { create } from 'zustand'

export type Plan = {
  id: string
  title: string
  description: string | null
  deadline: string | null
  priority: 'Low' | 'Medium' | 'High'
  status: 'Pending' | 'In Progress' | 'Completed'
  userId: string
}

interface PlanStore {
  plans: Plan[]
  setPlans: (plans: Plan[]) => void
  addPlan: (plan: Plan) => void
  updatePlan: (id: string, data: Partial<Plan>) => void
  deletePlan: (id: string) => void
}

export const useStore = create<PlanStore>((set) => ({
  plans: [],
  setPlans: (plans) => set({ plans }),
  addPlan: (plan) => set((state) => ({ plans: [...state.plans, plan] })),
  updatePlan: (id, data) => set((state) => ({
    plans: state.plans.map(p => p.id === id ? { ...p, ...data } : p)
  })),
  deletePlan: (id) => set((state) => ({
    plans: state.plans.filter(p => p.id !== id)
  }))
}))
