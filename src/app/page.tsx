'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      const elements = containerRef.current.children
      gsap.fromTo(elements, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }
      )
    }
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-zinc-950">
      <div 
        ref={containerRef}
        className="w-full max-w-3xl text-center space-y-8"
      >
        <div className="inline-block px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 text-sm font-medium text-zinc-300 backdrop-blur-md">
          Introducing Plan Manager
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
          Manage your plans with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">precision</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          A production-grade SaaS platform to track tasks, organize workflows, and boost productivity using a drag-and-drop Kanban interface.
        </p>

        <div className="flex items-center justify-center gap-4 pt-8">
          <Link 
            href="/register" 
            className="px-8 py-4 bg-white text-zinc-950 rounded-full font-semibold hover:bg-zinc-200 transition-colors"
          >
            Get Started Free
          </Link>
          <Link 
            href="/login" 
            className="px-8 py-4 bg-zinc-900 text-white rounded-full font-semibold border border-zinc-800 hover:bg-zinc-800 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
    </main>
  )
}
