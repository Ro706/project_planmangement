'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import redis from '@/lib/redis'

export async function getPlans() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) throw new Error('Unauthorized')

  const cacheKey = `plans:${session.user.id}`
  const cachedPlans = await redis.get(cacheKey)

  if (cachedPlans) {
    return JSON.parse(cachedPlans)
  }

  const plans = await prisma.plan.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' }
  })

  await redis.set(cacheKey, JSON.stringify(plans), 'EX', 300) // Cache for 5 minutes

  return plans
}

export async function createPlan(data: { title: string, description?: string, priority: string, status: string }) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) throw new Error('Unauthorized')

  const plan = await prisma.plan.create({
    data: {
      ...data,
      userId: session.user.id
    }
  })

  await redis.del(`plans:${session.user.id}`)
  revalidatePath('/dashboard')
  return plan
}

export async function updatePlan(id: string, data: Partial<{ title: string, description: string, priority: string, status: string }>) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) throw new Error('Unauthorized')

  const plan = await prisma.plan.update({
    where: { id, userId: session.user.id },
    data
  })

  await redis.del(`plans:${session.user.id}`)
  revalidatePath('/dashboard')
  return plan
}

export async function deletePlan(id: string) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) throw new Error('Unauthorized')

  await prisma.plan.delete({
    where: { id, userId: session.user.id }
  })

  await redis.del(`plans:${session.user.id}`)
  revalidatePath('/dashboard')
}
