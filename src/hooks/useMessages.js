import { useApp } from '../context/AppContext';

/**
 * Hook to use message-related functionality
 * @returns {Object} - Message-related functions and state
 */
export const useMessages = () => {
  const {
    conversations,
    loadingConversations,
    activeConversation,
    setActiveConversation,
    loadConversations,
    sendMessage,
    createConversation,
    markConversationAsRead
  } = useApp();

  /**
   * Get a conversation by ID
   * @param {string} conversationId - Conversation ID
   * @returns {Object|null} - Conversation object or null if not found
   */
  const getConversationById = (conversationId) => {
    return conversations.find(conv => conv.conversation_id === conversationId) || null;
  };

  /**
   * Get conversations for a gig
   * @param {string} gigId - Gig ID
   * @returns {Array} - Conversations for the gig
   */
  const getConversationsForGig = (gigId) => {
    return conversations.filter(conv => conv.gig_id === gigId);
  };

  /**
   * Get conversations for a project
   * @param {string} projectId - Project ID
   * @returns {Array} - Conversations for the project
   */
  const getConversationsForProject = (projectId) => {
    return conversations.filter(conv => conv.project_id === projectId);
  };

  /**
   * Get conversations with a user
   * @param {string} userId - User ID
   * @returns {Array} - Conversations with the user
   */
  const getConversationsWithUser = (userId) => {
    return conversations.filter(conv => {
      if (!conv.participants) return false;
      
      return conv.participants.some(participant => 
        participant === userId || 
        participant.user_id === userId || 
        participant.user?.user_id === userId
      );
    });
  };

  /**
   * Get or create a conversation for a gig
   * @param {string} gigId - Gig ID
   * @param {string} userId - User ID
   * @param {string} otherUserId - Other user ID
   * @returns {Promise} - Promise that resolves to the conversation
   */
  const getOrCreateGigConversation = async (gigId, userId, otherUserId) => {
    // Check if conversation already exists
    const existingConversation = conversations.find(conv => 
      conv.gig_id === gigId && 
      conv.participants && 
      conv.participants.some(p => p.user_id === userId || p.user?.user_id === userId) &&
      conv.participants.some(p => p.user_id === otherUserId || p.user?.user_id === otherUserId)
    );
    
    if (existingConversation) {
      return existingConversation;
    }
    
    // Create new conversation
    const result = await createConversation(
      { gig_id: gigId },
      [userId, otherUserId]
    );
    
    return result.conversation;
  };

  /**
   * Get or create a conversation for a project
   * @param {string} projectId - Project ID
   * @param {string} userId - User ID
   * @param {string} otherUserId - Other user ID
   * @returns {Promise} - Promise that resolves to the conversation
   */
  const getOrCreateProjectConversation = async (projectId, userId, otherUserId) => {
    // Check if conversation already exists
    const existingConversation = conversations.find(conv => 
      conv.project_id === projectId && 
      conv.participants && 
      conv.participants.some(p => p.user_id === userId || p.user?.user_id === userId) &&
      conv.participants.some(p => p.user_id === otherUserId || p.user?.user_id === otherUserId)
    );
    
    if (existingConversation) {
      return existingConversation;
    }
    
    // Create new conversation
    const result = await createConversation(
      { project_id: projectId },
      [userId, otherUserId]
    );
    
    return result.conversation;
  };

  /**
   * Get unread conversations
   * @returns {Array} - Unread conversations
   */
  const getUnreadConversations = () => {
    return conversations.filter(conv => (conv.unread_count || 0) > 0);
  };

  /**
   * Get total unread message count
   * @returns {number} - Total unread message count
   */
  const getTotalUnreadCount = () => {
    return conversations.reduce((count, conv) => count + (conv.unread_count || 0), 0);
  };

  /**
   * Set active conversation and mark as read
   * @param {string} conversationId - Conversation ID
   */
  const setActiveConversationAndMarkRead = async (conversationId) => {
    const conversation = getConversationById(conversationId);
    if (conversation) {
      setActiveConversation(conversation);
      await markConversationAsRead(conversationId);
    }
  };

  return {
    conversations,
    loadingConversations,
    activeConversation,
    setActiveConversation,
    loadConversations,
    sendMessage,
    createConversation,
    markConversationAsRead,
    getConversationById,
    getConversationsForGig,
    getConversationsForProject,
    getConversationsWithUser,
    getOrCreateGigConversation,
    getOrCreateProjectConversation,
    getUnreadConversations,
    getTotalUnreadCount,
    setActiveConversationAndMarkRead
  };
};

