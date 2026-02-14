'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Navbar } from '@/components/layout/Navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Ship, Plus } from 'lucide-react'

interface Vessel {
  id: string
  name: string
  type: string
  length: number | null
}

const VESSEL_TYPES = ['SAILBOAT', 'MOTORBOAT', 'FISHING', 'CARGO', 'OTHER'] as const

export default function SettingsPage() {
  const { data: session } = useSession()
  const [vessels, setVessels] = useState<Vessel[]>([])
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [type, setType] = useState<string>('SAILBOAT')
  const [length, setLength] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/vessels')
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setVessels(data) })
      .catch(() => {})
  }, [])

  const handleAddVessel = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/vessels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          type,
          length: length ? parseFloat(length) : null,
        }),
      })

      if (res.ok) {
        const vessel = await res.json()
        setVessels(prev => [vessel, ...prev])
        setName('')
        setType('SAILBOAT')
        setLength('')
        setShowForm(false)
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-14 max-w-2xl mx-auto px-4 py-8">
        {/* Profile Section */}
        <section className="mb-10">
          <h1 className="text-2xl font-bold mb-4">Settings</h1>
          <div className="rounded-lg border border-border bg-surface p-6">
            <h2 className="text-lg font-semibold mb-4">Profile</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Name</span>
                <span>{session?.user?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Email</span>
                <span>{session?.user?.email}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Vessels Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Your Vessels</h2>
            <Button size="sm" onClick={() => setShowForm(!showForm)}>
              <Plus className="h-4 w-4 mr-1" />
              Add Vessel
            </Button>
          </div>

          {showForm && (
            <form onSubmit={handleAddVessel} className="rounded-lg border border-border bg-surface p-4 mb-4 space-y-3">
              <Input
                id="vessel-name"
                label="Vessel Name"
                placeholder="Sea Breeze"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="flex h-10 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  {VESSEL_TYPES.map(t => (
                    <option key={t} value={t}>{t.charAt(0) + t.slice(1).toLowerCase()}</option>
                  ))}
                </select>
              </div>
              <Input
                id="vessel-length"
                label="Length (ft)"
                type="number"
                placeholder="32"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
              <div className="flex gap-2">
                <Button type="submit" size="sm" disabled={loading}>
                  {loading ? 'Adding...' : 'Add'}
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {vessels.length === 0 && !showForm ? (
            <div className="rounded-lg border border-border bg-surface p-8 text-center">
              <Ship className="h-10 w-10 text-gray-500 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No vessels yet. Add your first vessel to start tracking.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {vessels.map(vessel => (
                <div key={vessel.id} className="rounded-lg border border-border bg-surface p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Ship className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-medium">{vessel.name}</p>
                      <p className="text-xs text-gray-400">
                        {vessel.type.charAt(0) + vessel.type.slice(1).toLowerCase()}
                        {vessel.length && ` · ${vessel.length} ft`}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
