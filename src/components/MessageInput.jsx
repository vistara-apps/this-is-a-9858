import React, { useState } from 'react';
import { Send } from 'lucide-react';
import Button from './Button';

/**
 * MessageInput component
 * Input for sending messages
 * @param {Object} props - Component props
 * @param {Function} props.onSendMessage - Function to call when sending a message
 * @param {boolean} props.disabled - Whether the input is disabled
 */
const MessageInput = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  /**
   * Handle sending a message
   */
  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!message.trim() || disabled || isSending) return;
    
    setIsSending(true);
    setError('');
    
    try {
      const result = await onSendMessage(message);
      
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

  return (
    <div>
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
          disabled={disabled || isSending}
        />
        <Button
          type="submit"
          disabled={disabled || isSending || !message.trim()}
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
  );
};

export default MessageInput;

