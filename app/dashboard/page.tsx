'use client'

import { Navbar } from '@/components/layout/Navbar'
import { MapView } from '@/components/map/MapView'

export default function DashboardPage() {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14">
        <MapView />
      </main>
    </div>
  )
}
