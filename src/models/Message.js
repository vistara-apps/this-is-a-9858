/**
 * Message model
 * Represents a message in the application
 * 
 * Attributes:
 * - message_id: Unique identifier for the message
 * - conversation_id: ID of the conversation the message belongs to
 * - sender_id: ID of the user who sent the message
 * - content: Message content
 * - timestamp: Time the message was sent
 * 
 * Relationships:
 * - belongs to Conversation
 * - belongs to User (sender)
 */

/**
 * Message class
 */
class Message {
  /**
   * Create a new Message instance
   * @param {Object} data - Message data
   */
  constructor(data = {}) {
    this.message_id = data.message_id || null;
    this.conversation_id = data.conversation_id || null;
    this.sender_id = data.sender_id || null;
    this.content = data.content || '';
    this.timestamp = data.timestamp || new Date().toISOString();
    this.read = data.read || false;
    
    // Related entities
    this.sender = data.sender || null;
    this.conversation = data.conversation || null;
  }

  /**
   * Validate message data
   * @returns {Object} - Validation result with isValid and errors
   */
  validate() {
    const errors = {};

    if (!this.content) {
      errors.content = 'Content is required';
    }

    if (!this.sender_id) {
      errors.sender_id = 'Sender ID is required';
    }

    if (!this.conversation_id) {
      errors.conversation_id = 'Conversation ID is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * Convert Message instance to plain object
   * @returns {Object} - Plain object representation of Message
   */
  toObject() {
    return {
      message_id: this.message_id,
      conversation_id: this.conversation_id,
      sender_id: this.sender_id,
      content: this.content,
      timestamp: this.timestamp,
      read: this.read
    };
  }

  /**
   * Create a Message instance from a plain object
   * @param {Object} data - Message data
   * @returns {Message} - Message instance
   */
  static fromObject(data) {
    return new Message(data);
  }

  /**
   * Mark the message as read
   * @returns {Message} - Updated Message instance
   */
  markAsRead() {
    this.read = true;
    return this;
  }

  /**
   * Check if the message is from a specific user
   * @param {string} userId - User ID
   * @returns {boolean} - Whether the message is from the user
   */
  isFromUser(userId) {
    return this.sender_id === userId;
  }

  /**
   * Format the message timestamp
   * @param {string} format - Format to use (default: 'relative')
   * @returns {string} - Formatted timestamp
   */
  formatTimestamp(format = 'relative') {
    const date = new Date(this.timestamp);
    
    if (format === 'relative') {
      const now = new Date();
      const diffMs = now - date;
      const diffSec = Math.floor(diffMs / 1000);
      const diffMin = Math.floor(diffSec / 60);
      const diffHour = Math.floor(diffMin / 60);
      const diffDay = Math.floor(diffHour / 24);
      
      if (diffSec < 60) {
        return 'just now';
      } else if (diffMin < 60) {
        return `${diffMin}m ago`;
      } else if (diffHour < 24) {
        return `${diffHour}h ago`;
      } else if (diffDay < 7) {
        return `${diffDay}d ago`;
      } else {
        return date.toLocaleDateString();
      }
    } else if (format === 'time') {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (format === 'date') {
      return date.toLocaleDateString();
    } else if (format === 'datetime') {
      return date.toLocaleString();
    }
    
    return this.timestamp;
  }

  /**
   * Check if the message contains a specific text
   * @param {string} text - Text to search for
   * @returns {boolean} - Whether the message contains the text
   */
  containsText(text) {
    return this.content.toLowerCase().includes(text.toLowerCase());
  }
}

export default Message;

