import { getPlans } from "@/app/actions/plans"
import { KanbanBoard } from "@/components/KanbanBoard"

export default async function DashboardPage() {
  const plans = await getPlans()

  // Serialize the plans to pass them safely to the client component
  const serializedPlans = plans.map(plan => ({
    id: plan.id,
    title: plan.title,
    description: plan.description,
    deadline: plan.deadline ? plan.deadline.toISOString() : null,
    priority: plan.priority as 'Low' | 'Medium' | 'High',
    status: plan.status as 'Pending' | 'In Progress' | 'Completed',
    userId: plan.userId
  }))

  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Plans</h1>
      </div>
      <KanbanBoard initialPlans={serializedPlans} />
    </div>
  )
}
