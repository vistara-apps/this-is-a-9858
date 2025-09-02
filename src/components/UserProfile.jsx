import React, { useState } from 'react'
import { X, MapPin, Star, Briefcase, Award, Edit } from 'lucide-react'
import Card from './Card'
import Button from './Button'
import Avatar from './Avatar'

const mockUser = {
  name: "Alex Johnson",
  username: "@alexj",
  bio: "Helpful neighbor who loves pets and gardening. Always ready to lend a hand!",
  location: "Downtown District",
  rating: 4.8,
  completedGigs: 24,
  skills: ["Pet Care", "Gardening", "Moving Help", "Tutoring"],
  badges: ["Top Helper", "Reliable", "5-Star Rated"]
}

export default function UserProfile({ onClose }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(mockUser)

  const handleSave = () => {
    // Save profile changes
    setIsEditing(false)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Profile</h3>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="text-white/60 hover:text-white"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button onClick={onClose} className="text-white/60 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Profile Header */}
        <div className="text-center mb-6">
          <Avatar alt={mockUser.name} size="xl" className="mx-auto mb-3" />
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-1 rounded bg-white/10 border border-white/20 text-white text-center"
              />
              <input
                type="text"
                value={editData.username}
                onChange={(e) => setEditData(prev => ({ ...prev, username: e.target.value }))}
                className="w-full px-3 py-1 rounded bg-white/10 border border-white/20 text-white/70 text-center text-sm"
              />
            </div>
          ) : (
            <>
              <h4 className="text-xl font-semibold text-white">{mockUser.name}</h4>
              <p className="text-white/70">{mockUser.username}</p>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-yellow-400 mb-1">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-semibold">{mockUser.rating}</span>
            </div>
            <p className="text-white/60 text-xs">Rating</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-green-400 mb-1">
              <Briefcase className="w-4 h-4" />
              <span className="font-semibold">{mockUser.completedGigs}</span>
            </div>
            <p className="text-white/60 text-xs">Gigs Done</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-blue-400 mb-1">
              <Award className="w-4 h-4" />
              <span className="font-semibold">{mockUser.badges.length}</span>
            </div>
            <p className="text-white/60 text-xs">Badges</p>
          </div>
        </div>

        {/* Bio */}
        <div className="mb-6">
          <h5 className="text-white font-medium mb-2">About</h5>
          {isEditing ? (
            <textarea
              value={editData.bio}
              onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 rounded bg-white/10 border border-white/20 text-white text-sm resize-none"
            />
          ) : (
            <p className="text-white/80 text-sm leading-relaxed">{mockUser.bio}</p>
          )}
        </div>

        {/* Location */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-white/70">
            <MapPin className="w-4 h-4" />
            {isEditing ? (
              <input
                type="text"
                value={editData.location}
                onChange={(e) => setEditData(prev => ({ ...prev, location: e.target.value }))}
                className="flex-1 px-2 py-1 rounded bg-white/10 border border-white/20 text-white text-sm"
              />
            ) : (
              <span className="text-sm">{mockUser.location}</span>
            )}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h5 className="text-white font-medium mb-2">Skills</h5>
          <div className="flex flex-wrap gap-2">
            {mockUser.skills.map((skill, index) => (
              <span key={index} className="px-2 py-1 bg-accent/20 text-accent text-sm rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="mb-6">
          <h5 className="text-white font-medium mb-2">Badges</h5>
          <div className="flex flex-wrap gap-2">
            {mockUser.badges.map((badge, index) => (
              <span key={index} className="flex items-center gap-1 px-2 py-1 bg-yellow-400/20 text-yellow-400 text-sm rounded-full">
                <Award className="w-3 h-3" />
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        {isEditing && (
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}