/**
 * Message model
 * @typedef {Object} Message
 * @property {string} message_id - Message ID
 * @property {string} conversation_id - Conversation ID
 * @property {string} sender_id - Sender ID
 * @property {string} content - Content
 * @property {string} timestamp - Timestamp
 * @property {boolean} read - Read status
 * @property {Object} sender - Sender user object
 */

/**
 * Create a new Message object
 * @param {Object} data - Message data
 * @returns {Message} - Message object
 */
export const createMessage = (data) => {
  return {
    message_id: data.message_id || null,
    conversation_id: data.conversation_id || null,
    sender_id: data.sender_id || null,
    content: data.content || null,
    timestamp: data.timestamp || new Date().toISOString(),
    read: data.read || false,
    sender: data.sender || null
  };
};

export default {
  createMessage
};

