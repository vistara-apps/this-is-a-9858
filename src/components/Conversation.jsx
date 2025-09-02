import React, { useState, useRef, useEffect } from 'react';
import { Send, ArrowLeft } from 'lucide-react';
import Avatar from './Avatar';
import Button from './Button';
import { useAuth } from '../hooks/useAuth';
import { useMessages } from '../hooks/useMessages';
import { formatDistanceToNow } from 'date-fns';

/**
 * Conversation component
 * Displays a conversation between users
 * @param {Object} props - Component props
 * @param {Object} props.conversation - Conversation object
 * @param {Function} props.onBack - Function to call when going back to conversation list
 */
const Conversation = ({ conversation, onBack }) => {
  const { user } = useAuth();
  const { sendMessage } = useMessages();
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  if (!conversation) return null;

  const messages = conversation.messages || [];
  const participants = conversation.participants || [];
  const otherParticipants = participants.filter(participant => {
    const participantId = participant.user_id || participant.user?.user_id || participant;
    return participantId !== user?.user_id;
  });

  /**
   * Get conversation title
   * @returns {string} - Conversation title
   */
  const getConversationTitle = () => {
    // If the conversation is about a gig
    if (conversation.gig) {
      return `Gig: ${conversation.gig.title}`;
    }
    
    // If the conversation is about a project
    if (conversation.project) {
      return `Project: ${conversation.project.title}`;
    }
    
    // Otherwise, use the names of the other participants
    const otherUsernames = otherParticipants.map(participant => {
      if (participant.user) {
        return participant.user.username;
      }
      return 'Unknown User';
    });
    
    if (otherUsernames.length === 0) {
      return 'Conversation';
    } else if (otherUsernames.length === 1) {
      return otherUsernames[0];
    } else {
      return `${otherUsernames[0]} and ${otherUsernames.length - 1} others`;
    }
  };

  /**
   * Handle sending a message
   */
  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!message.trim()) return;
    
    setIsSending(true);
    setError('');
    
    try {
      const result = await sendMessage(conversation.conversation_id, message);
      
      if (result.success) {
        setMessage('');
      } else {
        setError(result.error || 'Failed to send message');
      }
    } catch (err) {
      console.error('Error sending message:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsSending(false);
    }
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      {/* Conversation header */}
      <div className="glass px-4 py-3 border-b border-white/10 flex items-center">
        <button 
          onClick={onBack}
          className="text-white/70 hover:text-white mr-2"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h2 className="text-white font-medium">{getConversationTitle()}</h2>
          <p className="text-white/50 text-xs">
            {participants.length} participants
          </p>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-white/50 py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map(msg => {
            const isCurrentUser = msg.sender_id === user?.user_id;
            
            return (
              <div 
                key={msg.message_id} 
                className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'} items-end max-w-[80%]`}>
                  <Avatar 
                    src={msg.sender?.profile_picture_url} 
                    alt={msg.sender?.username || 'User'} 
                    size="sm"
                    className={`${isCurrentUser ? 'ml-2' : 'mr-2'}`}
                  />
                  <div>
                    <div 
                      className={`rounded-lg px-3 py-2 ${
                        isCurrentUser 
                          ? 'bg-primary text-white rounded-tr-none' 
                          : 'bg-white/10 text-white rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                    <div 
                      className={`text-white/50 text-xs mt-1 ${
                        isCurrentUser ? 'text-right' : 'text-left'
                      }`}
                    >
                      {formatDistanceToNow(new Date(msg.timestamp))} ago
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Message input */}
      <div className="p-4 border-t border-white/10">
        {error && (
          <div className="mb-2 p-2 bg-red-500/20 border border-red-500/30 rounded-md text-white text-xs">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSendMessage} className="flex items-center">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-white/10 border border-white/20 rounded-l-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
            disabled={isSending}
          />
          <Button
            type="submit"
            disabled={isSending || !message.trim()}
            className="rounded-l-none"
          >
            {isSending ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Send size={16} />
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Conversation;

