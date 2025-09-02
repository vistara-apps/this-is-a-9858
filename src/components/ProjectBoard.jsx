import React, { useState } from 'react'
import { Plus, Users, Tag, Calendar } from 'lucide-react'
import Card from './Card'
import Button from './Button'
import Avatar from './Avatar'

const mockProjects = [
  {
    id: 1,
    title: "Local Event Website Design",
    description: "Need a modern website for our community summer festival. Looking for someone with web design experience.",
    skills: ["Web Design", "UI/UX", "HTML/CSS"],
    status: "seeking_members",
    creator: { name: "Community Center", avatar: "C" },
    members: 2,
    maxMembers: 4,
    createdAt: "3 days ago"
  },
  {
    id: 2,
    title: "Neighborhood Garden Planning",
    description: "Collaborative project to design and plan a community garden. Need landscape designers and gardening enthusiasts.",
    skills: ["Landscape Design", "Gardening", "Project Planning"],
    status: "seeking_members",
    creator: { name: "Green Initiative", avatar: "G" },
    members: 5,
    maxMembers: 8,
    createdAt: "1 week ago"
  },
  {
    id: 3,
    title: "Local Business Directory App",
    description: "Building a mobile app to showcase local businesses. Looking for developers and content creators.",
    skills: ["Mobile Development", "React Native", "Content Writing"],
    status: "in_progress",
    creator: { name: "Tech Collective", avatar: "T" },
    members: 3,
    maxMembers: 6,
    createdAt: "2 weeks ago"
  }
]

export default function ProjectBoard({ onCreateProject }) {
  const [selectedProject, setSelectedProject] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case 'seeking_members': return 'text-yellow-400'
      case 'in_progress': return 'text-blue-400'
      case 'completed': return 'text-green-400'
      default: return 'text-white/60'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'seeking_members': return 'Seeking Members'
      case 'in_progress': return 'In Progress'
      case 'completed': return 'Completed'
      default: return status
    }
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Project Board</h2>
          <p className="text-white/70 text-sm">Collaborative projects in your area</p>
        </div>
        <Button onClick={onCreateProject} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        <button className="px-3 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium">
          All
        </button>
        <button className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10">
          Design
        </button>
        <button className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10">
          Development
        </button>
        <button className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10">
          Community
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {mockProjects.map((project) => (
          <Card key={project.id} variant="project" className="cursor-pointer hover:bg-white/15 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar alt={project.creator.name} size="default" />
                <div>
                  <h3 className="font-semibold text-white">{project.title}</h3>
                  <p className="text-white/70 text-sm">{project.creator.name}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full bg-white/10 ${getStatusColor(project.status)}`}>
                {getStatusText(project.status)}
              </span>
            </div>

            <p className="text-white/80 text-sm mb-3 leading-relaxed">{project.description}</p>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.skills.map((skill, index) => (
                <span key={index} className="inline-flex items-center gap-1 px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">
                  <Tag className="w-3 h-3" />
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-white/60 text-sm">
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {project.members}/{project.maxMembers} members
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {project.createdAt}
                </div>
              </div>
              <Button size="sm" onClick={() => setSelectedProject(project)}>
                Join Project
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Project Details</h3>
              <button 
                onClick={() => setSelectedProject(null)}
                className="text-white/60 hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <Avatar alt={selectedProject.creator.name} size="lg" />
              <div className="flex-1">
                <h4 className="font-semibold text-white">{selectedProject.title}</h4>
                <p className="text-white/70">{selectedProject.creator.name}</p>
                <span className={`text-xs px-2 py-1 rounded-full bg-white/10 ${getStatusColor(selectedProject.status)}`}>
                  {getStatusText(selectedProject.status)}
                </span>
              </div>
            </div>

            <p className="text-white/80 mb-4 leading-relaxed">{selectedProject.description}</p>

            <div className="mb-4">
              <h5 className="text-white font-medium mb-2">Required Skills:</h5>
              <div className="flex flex-wrap gap-2">
                {selectedProject.skills.map((skill, index) => (
                  <span key={index} className="inline-flex items-center gap-1 px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">
                    <Tag className="w-3 h-3" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 text-white/60 text-sm mb-6">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {selectedProject.members}/{selectedProject.maxMembers} members
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Created {selectedProject.createdAt}
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setSelectedProject(null)}
              >
                Cancel
              </Button>
              <Button className="flex-1">
                Join Project
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}