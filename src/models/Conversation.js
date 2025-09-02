/**
 * Conversation model
 * @typedef {Object} Conversation
 * @property {string} conversation_id - Conversation ID
 * @property {string} gig_id - Gig ID
 * @property {string} project_id - Project ID
 * @property {string} created_at - Creation timestamp
 * @property {string} updated_at - Update timestamp
 * @property {Array} participants - Participants array
 * @property {Array} messages - Messages array
 * @property {number} unread_count - Unread message count
 * @property {Object} gig - Gig object
 * @property {Object} project - Project object
 */

/**
 * Create a new Conversation object
 * @param {Object} data - Conversation data
 * @returns {Conversation} - Conversation object
 */
export const createConversation = (data) => {
  return {
    conversation_id: data.conversation_id || null,
    gig_id: data.gig_id || null,
    project_id: data.project_id || null,
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString(),
    participants: data.participants || [],
    messages: data.messages || [],
    unread_count: data.unread_count || 0,
    gig: data.gig || null,
    project: data.project || null
  };
};

export default {
  createConversation
};

