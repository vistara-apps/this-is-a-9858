import React, { useState } from 'react'
import { Send, ArrowLeft } from 'lucide-react'
import Card from './Card'
import Button from './Button'
import Avatar from './Avatar'

const mockConversations = [
  {
    id: 1,
    user: { name: "Sarah M.", avatar: "S" },
    lastMessage: "Great! I'll be there at 3 PM to walk Charlie.",
    timestamp: "5 min ago",
    unread: true,
    gigTitle: "Walk my dog for 30 minutes"
  },
  {
    id: 2,
    user: { name: "Mike R.", avatar: "M" },
    lastMessage: "Thanks for helping with the move! Payment sent.",
    timestamp: "2 hours ago",
    unread: false,
    gigTitle: "Help move furniture"
  },
  {
    id: 3,
    user: { name: "Elena K.", avatar: "E" },
    lastMessage: "Do you need the receipt for the groceries?",
    timestamp: "1 day ago",
    unread: false,
    gigTitle: "Grocery shopping assistance"
  }
]

const mockMessages = [
  {
    id: 1,
    senderId: "sarah",
    content: "Hi! I saw you applied for the dog walking gig. Are you available this afternoon?",
    timestamp: "2:15 PM"
  },
  {
    id: 2,
    senderId: "me",
    content: "Yes, I'm free after 3 PM. Charlie looks adorable in the photos!",
    timestamp: "2:18 PM"
  },
  {
    id: 3,
    senderId: "sarah",
    content: "Perfect! He loves meeting new people. I'll have his leash and some treats ready.",
    timestamp: "2:20 PM"
  },
  {
    id: 4,
    senderId: "me",
    content: "Great! I'll be there at 3 PM to walk Charlie.",
    timestamp: "2:22 PM"
  }
]

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [newMessage, setNewMessage] = useState('')

  const sendMessage = () => {
    if (newMessage.trim()) {
      // Add message logic here
      setNewMessage('')
    }
  }

  if (selectedConversation) {
    return (
      <div className="h-full flex flex-col">
        {/* Chat Header */}
        <div className="glass p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedConversation(null)}
              className="text-white/60 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <Avatar alt={selectedConversation.user.name} size="default" />
            <div className="flex-1">
              <h3 className="font-semibold text-white">{selectedConversation.user.name}</h3>
              <p className="text-white/60 text-sm">{selectedConversation.gigTitle}</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {mockMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2 rounded-lg ${
                  message.senderId === 'me'
                    ? 'bg-primary text-white'
                    : 'glass text-white'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.senderId === 'me' ? 'text-white/70' : 'text-white/50'
                }`}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="glass p-4 border-t border-white/10">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <Button onClick={sendMessage} className="p-2">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-white">Messages</h2>
        <p className="text-white/70 text-sm">Your conversations</p>
      </div>

      <div className="space-y-3">
        {mockConversations.map((conversation) => (
          <Card
            key={conversation.id}
            className="p-4 cursor-pointer hover:bg-white/15 transition-colors"
            onClick={() => setSelectedConversation(conversation)}
          >
            <div className="flex items-center gap-3">
              <Avatar alt={conversation.user.name} size="default" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-white truncate">{conversation.user.name}</h3>
                  <span className="text-white/50 text-xs">{conversation.timestamp}</span>
                </div>
                <p className="text-white/60 text-sm truncate">{conversation.gigTitle}</p>
                <p className="text-white/80 text-sm truncate">{conversation.lastMessage}</p>
              </div>
              {conversation.unread && (
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}