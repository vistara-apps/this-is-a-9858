import React, { useState } from 'react'
import { Plus, MapPin, DollarSign, Clock, User } from 'lucide-react'
import Card from './Card'
import Button from './Button'
import Avatar from './Avatar'

const mockGigs = [
  {
    id: 1,
    title: "Walk my dog for 30 minutes",
    description: "Need someone to walk my golden retriever Charlie around the neighborhood. He's very friendly!",
    payment: 25,
    location: "0.3 miles away",
    timePosted: "2 hours ago",
    poster: { name: "Sarah M.", avatar: "S" },
    status: "open"
  },
  {
    id: 2,
    title: "Help move furniture",
    description: "Moving a couch and some boxes to a new apartment. Should take about 2 hours.",
    payment: 80,
    location: "0.5 miles away",
    timePosted: "4 hours ago",
    poster: { name: "Mike R.", avatar: "M" },
    status: "open"
  },
  {
    id: 3,
    title: "Grocery shopping assistance",
    description: "Need help picking up groceries from the local store. List provided.",
    payment: 35,
    location: "0.8 miles away",
    timePosted: "1 day ago",
    poster: { name: "Elena K.", avatar: "E" },
    status: "open"
  },
  {
    id: 4,
    title: "Garden cleanup",
    description: "Spring cleaning for my backyard garden. Weeding and basic maintenance.",
    payment: 60,
    location: "1.2 miles away",
    timePosted: "2 days ago",
    poster: { name: "Tom B.", avatar: "T" },
    status: "open"
  }
]

export default function GigDiscovery({ onCreateGig }) {
  const [selectedGig, setSelectedGig] = useState(null)

  return (
    <div className="p-4">
      {/* Header with Create Button */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Available Gigs</h2>
          <p className="text-white/70 text-sm">Quick tasks near you</p>
        </div>
        <Button onClick={onCreateGig} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Post Gig
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        <button className="px-3 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium">
          All
        </button>
        <button className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10">
          Errands
        </button>
        <button className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10">
          Physical
        </button>
        <button className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10">
          Quick Help
        </button>
      </div>

      {/* Gigs List */}
      <div className="space-y-4">
        {mockGigs.map((gig) => (
          <Card key={gig.id} variant="gig" className="cursor-pointer hover:bg-white/15 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar alt={gig.poster.name} size="default" />
                <div>
                  <h3 className="font-semibold text-white">{gig.title}</h3>
                  <p className="text-white/70 text-sm">{gig.poster.name}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-green-400 font-semibold">
                  <DollarSign className="w-4 h-4" />
                  {gig.payment}
                </div>
                <p className="text-white/50 text-xs">{gig.timePosted}</p>
              </div>
            </div>

            <p className="text-white/80 text-sm mb-3 leading-relaxed">{gig.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-white/60 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {gig.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {gig.timePosted}
                </div>
              </div>
              <Button size="sm" onClick={() => setSelectedGig(gig)}>
                Apply
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Gig Details Modal */}
      {selectedGig && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Gig Details</h3>
              <button 
                onClick={() => setSelectedGig(null)}
                className="text-white/60 hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <Avatar alt={selectedGig.poster.name} size="lg" />
              <div>
                <h4 className="font-semibold text-white">{selectedGig.title}</h4>
                <p className="text-white/70">{selectedGig.poster.name}</p>
                <div className="flex items-center gap-1 text-green-400 font-semibold">
                  <DollarSign className="w-4 h-4" />
                  {selectedGig.payment}
                </div>
              </div>
            </div>

            <p className="text-white/80 mb-4 leading-relaxed">{selectedGig.description}</p>

            <div className="flex items-center gap-4 text-white/60 text-sm mb-6">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {selectedGig.location}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {selectedGig.timePosted}
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setSelectedGig(null)}
              >
                Cancel
              </Button>
              <Button className="flex-1">
                Apply for Gig
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}