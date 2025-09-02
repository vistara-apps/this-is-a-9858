/**
 * Conversation model
 * Represents a conversation between users in the application
 * 
 * Attributes:
 * - conversation_id: Unique identifier for the conversation
 * - gig_id: Optional ID of the gig associated with the conversation
 * - project_id: Optional ID of the project associated with the conversation
 * - users: Array of user IDs participating in the conversation
 * 
 * Relationships:
 * - has many Messages
 * - has many Users (participants)
 * - belongs to Gig (optional)
 * - belongs to Project (optional)
 */

/**
 * Conversation class
 */
class Conversation {
  /**
   * Create a new Conversation instance
   * @param {Object} data - Conversation data
   */
  constructor(data = {}) {
    this.conversation_id = data.conversation_id || null;
    this.gig_id = data.gig_id || null;
    this.project_id = data.project_id || null;
    this.created_at = data.created_at || new Date().toISOString();
    this.updated_at = data.updated_at || new Date().toISOString();
    
    // Related entities
    this.participants = data.participants || [];
    this.messages = data.messages || [];
    this.gig = data.gig || null;
    this.project = data.project || null;
    this.last_message = data.last_message || null;
  }

  /**
   * Validate conversation data
   * @returns {Object} - Validation result with isValid and errors
   */
  validate() {
    const errors = {};

    if (!this.participants || this.participants.length < 2) {
      errors.participants = 'At least two participants are required';
    }

    if (!this.gig_id && !this.project_id) {
      errors.context = 'Either gig_id or project_id is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * Convert Conversation instance to plain object
   * @returns {Object} - Plain object representation of Conversation
   */
  toObject() {
    return {
      conversation_id: this.conversation_id,
      gig_id: this.gig_id,
      project_id: this.project_id,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }

  /**
   * Create a Conversation instance from a plain object
   * @param {Object} data - Conversation data
   * @returns {Conversation} - Conversation instance
   */
  static fromObject(data) {
    return new Conversation(data);
  }

  /**
   * Check if a user is a participant in the conversation
   * @param {string} userId - User ID
   * @returns {boolean} - Whether the user is a participant
   */
  hasParticipant(userId) {
    return this.participants.some(participant => 
      participant === userId || 
      participant.user_id === userId || 
      participant.user?.user_id === userId
    );
  }

  /**
   * Add a participant to the conversation
   * @param {string} userId - User ID
   * @returns {Conversation} - Updated Conversation instance
   */
  addParticipant(userId) {
    if (!this.hasParticipant(userId)) {
      this.participants.push({ user_id: userId });
      this.updated_at = new Date().toISOString();
    }
    return this;
  }

  /**
   * Remove a participant from the conversation
   * @param {string} userId - User ID
   * @returns {Conversation} - Updated Conversation instance
   */
  removeParticipant(userId) {
    this.participants = this.participants.filter(participant => 
      participant !== userId && 
      participant.user_id !== userId && 
      participant.user?.user_id !== userId
    );
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Add a message to the conversation
   * @param {Object} message - Message data
   * @returns {Conversation} - Updated Conversation instance
   */
  addMessage(message) {
    this.messages.push(message);
    this.last_message = message;
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Get the title of the conversation
   * @param {string} currentUserId - Current user ID
   * @returns {string} - Conversation title
   */
  getTitle(currentUserId) {
    // If the conversation is about a gig
    if (this.gig) {
      return `Gig: ${this.gig.title}`;
    }
    
    // If the conversation is about a project
    if (this.project) {
      return `Project: ${this.project.title}`;
    }
    
    // Otherwise, use the names of the other participants
    const otherParticipants = this.participants
      .filter(participant => {
        const participantId = participant.user_id || participant.user?.user_id || participant;
        return participantId !== currentUserId;
      })
      .map(participant => {
        if (participant.user) {
          return participant.user.username;
        }
        return 'Unknown User';
      });
    
    if (otherParticipants.length === 0) {
      return 'Conversation';
    } else if (otherParticipants.length === 1) {
      return otherParticipants[0];
    } else {
      return `${otherParticipants[0]} and ${otherParticipants.length - 1} others`;
    }
  }

  /**
   * Get the unread message count for a user
   * @param {string} userId - User ID
   * @returns {number} - Number of unread messages
   */
  getUnreadCount(userId) {
    return this.messages.filter(message => 
      !message.read && message.sender_id !== userId
    ).length;
  }

  /**
   * Mark all messages as read for a user
   * @param {string} userId - User ID
   * @returns {Conversation} - Updated Conversation instance
   */
  markAllAsRead(userId) {
    this.messages.forEach(message => {
      if (message.sender_id !== userId) {
        message.read = true;
      }
    });
    return this;
  }
}

export default Conversation;

