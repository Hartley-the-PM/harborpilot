import Link from 'next/link'
import { Anchor, Map, Navigation, Radio } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Anchor className="h-7 w-7 text-accent" />
          <span className="font-bold text-xl text-accent">HarborPilot</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-gray-400 hover:text-foreground transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="inline-flex h-9 items-center rounded-lg bg-accent px-4 text-sm font-medium text-navy-900 hover:bg-teal-dark transition-colors"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Navigate harbors
            <br />
            <span className="text-accent">like a local</span>
          </h1>
          <p className="text-lg text-gray-400 mb-8 max-w-lg mx-auto">
            Real-time vessel tracking, GPS navigation, and harbor intelligence.
            Think Waze, but for boats.
          </p>
          <Link
            href="/register"
            className="inline-flex h-12 items-center rounded-lg bg-accent px-8 text-base font-semibold text-navy-900 hover:bg-teal-dark transition-colors"
          >
            Start Navigating
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-3xl w-full">
          {[
            {
              icon: Map,
              title: 'Live Chart',
              desc: 'Dark nautical map with real-time vessel positions',
            },
            {
              icon: Navigation,
              title: 'GPS Tracking',
              desc: 'Automatic position logging with speed and heading',
            },
            {
              icon: Radio,
              title: 'Vessel Management',
              desc: 'Register your fleet and track every voyage',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-lg border border-border bg-surface p-6 text-left"
            >
              <Icon className="h-8 w-8 text-accent mb-3" />
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-sm text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-sm text-gray-500">
        HarborPilot &mdash; Waze for boats
      </footer>
    </div>
  )
}
