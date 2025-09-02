import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import supabaseService from '../services/supabaseService';

// Create context
const AppContext = createContext();

/**
 * AppProvider component
 * Provides application state and functions to the application
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export const AppProvider = ({ children }) => {
  const { user } = useAuth();
  
  // Gigs state
  const [gigs, setGigs] = useState([]);
  const [loadingGigs, setLoadingGigs] = useState(false);
  const [gigFilters, setGigFilters] = useState({
    status: 'open',
    location: null,
    minPayment: null,
    maxPayment: null
  });
  
  // Projects state
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [projectFilters, setProjectFilters] = useState({
    status: 'seeking_members',
    skill: null
  });
  
  // Messages state
  const [conversations, setConversations] = useState([]);
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [activeConversation, setActiveConversation] = useState(null);
  
  // Notifications state
  const [notifications, setNotifications] = useState([]);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);

  // Load gigs when user or filters change
  useEffect(() => {
    if (user) {
      loadGigs();
    }
  }, [user, gigFilters]);

  // Load projects when user or filters change
  useEffect(() => {
    if (user) {
      loadProjects();
    }
  }, [user, projectFilters]);

  // Load conversations when user changes
  useEffect(() => {
    if (user) {
      loadConversations();
    }
  }, [user]);

  // Load notifications when user changes
  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  // Set up real-time subscriptions
  useEffect(() => {
    if (user) {
      // Subscribe to new messages
      const messagesSubscription = supabaseService.realtime.subscribeToMessages(
        user.user_id,
        (message) => {
          // Update conversations with new message
          setConversations(prevConversations => {
            const conversationIndex = prevConversations.findIndex(
              conv => conv.conversation_id === message.conversation_id
            );
            
            if (conversationIndex === -1) {
              // Conversation not found, reload conversations
              loadConversations();
              return prevConversations;
            }
            
            // Update conversation with new message
            const updatedConversations = [...prevConversations];
            const conversation = { ...updatedConversations[conversationIndex] };
            
            // Add message to conversation
            conversation.messages = [...(conversation.messages || []), message];
            
            // Update unread count if not active conversation
            if (activeConversation?.conversation_id !== conversation.conversation_id) {
              conversation.unread_count = (conversation.unread_count || 0) + 1;
            }
            
            updatedConversations[conversationIndex] = conversation;
            
            return updatedConversations;
          });
        }
      );
      
      // Subscribe to new notifications
      const notificationsSubscription = supabaseService.realtime.subscribeToNotifications(
        user.user_id,
        (notification) => {
          // Add notification to notifications
          setNotifications(prevNotifications => [notification, ...prevNotifications]);
          
          // Update unread count
          setUnreadNotificationsCount(prevCount => prevCount + 1);
        }
      );
      
      // Clean up subscriptions
      return () => {
        messagesSubscription.unsubscribe();
        notificationsSubscription.unsubscribe();
      };
    }
  }, [user, activeConversation]);

  /**
   * Load gigs
   */
  const loadGigs = async () => {
    if (!user) return;
    
    setLoadingGigs(true);
    
    try {
      const gigsData = await supabaseService.gig.getGigs(gigFilters);
      setGigs(gigsData);
    } catch (err) {
      console.error('Error loading gigs:', err);
    } finally {
      setLoadingGigs(false);
    }
  };

  /**
   * Load projects
   */
  const loadProjects = async () => {
    if (!user) return;
    
    setLoadingProjects(true);
    
    try {
      const projectsData = await supabaseService.project.getProjects(projectFilters);
      setProjects(projectsData);
    } catch (err) {
      console.error('Error loading projects:', err);
    } finally {
      setLoadingProjects(false);
    }
  };

  /**
   * Load conversations
   */
  const loadConversations = async () => {
    if (!user) return;
    
    setLoadingConversations(true);
    
    try {
      const conversationsData = await supabaseService.message.getConversations(user.user_id);
      setConversations(conversationsData);
      
      // Calculate unread notifications count
      const unreadCount = conversationsData.reduce(
        (count, conv) => count + (conv.unread_count || 0),
        0
      );
      
      setUnreadNotificationsCount(unreadCount);
    } catch (err) {
      console.error('Error loading conversations:', err);
    } finally {
      setLoadingConversations(false);
    }
  };

  /**
   * Load notifications
   */
  const loadNotifications = async () => {
    if (!user) return;
    
    try {
      const notificationsData = await supabaseService.notification.getNotifications(user.user_id);
      setNotifications(notificationsData);
      
      // Calculate unread notifications count
      const unreadCount = notificationsData.filter(notif => !notif.read).length;
      
      setUnreadNotificationsCount(prevCount => prevCount + unreadCount);
    } catch (err) {
      console.error('Error loading notifications:', err);
    }
  };

  /**
   * Create a gig
   * @param {Object} gigData - Gig data
   * @returns {Promise} - Promise that resolves when gig is created
   */
  const createGig = async (gigData) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      const gig = await supabaseService.gig.createGig({
        ...gigData,
        poster_id: user.user_id
      });
      
      // Reload gigs
      loadGigs();
      
      return { success: true, gig };
    } catch (err) {
      console.error('Error creating gig:', err);
      return { success: false, error: err.message || 'Failed to create gig' };
    }
  };

  /**
   * Apply for a gig
   * @param {string} gigId - Gig ID
   * @returns {Promise} - Promise that resolves when application is submitted
   */
  const applyForGig = async (gigId) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      const application = await supabaseService.gig.applyForGig(gigId, user.user_id);
      
      // Reload gigs
      loadGigs();
      
      return { success: true, application };
    } catch (err) {
      console.error('Error applying for gig:', err);
      return { success: false, error: err.message || 'Failed to apply for gig' };
    }
  };

  /**
   * Create a project
   * @param {Object} projectData - Project data
   * @returns {Promise} - Promise that resolves when project is created
   */
  const createProject = async (projectData) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      const project = await supabaseService.project.createProject({
        ...projectData,
        creator_id: user.user_id
      });
      
      // Reload projects
      loadProjects();
      
      return { success: true, project };
    } catch (err) {
      console.error('Error creating project:', err);
      return { success: false, error: err.message || 'Failed to create project' };
    }
  };

  /**
   * Join a project
   * @param {string} projectId - Project ID
   * @returns {Promise} - Promise that resolves when project is joined
   */
  const joinProject = async (projectId) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      const membership = await supabaseService.project.joinProject(projectId, user.user_id);
      
      // Reload projects
      loadProjects();
      
      return { success: true, membership };
    } catch (err) {
      console.error('Error joining project:', err);
      return { success: false, error: err.message || 'Failed to join project' };
    }
  };

  /**
   * Create a conversation
   * @param {Object} conversationData - Conversation data
   * @param {Array} participants - Participant user IDs
   * @returns {Promise} - Promise that resolves when conversation is created
   */
  const createConversation = async (conversationData, participants) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      const conversation = await supabaseService.message.createConversation(
        conversationData,
        [...participants, user.user_id]
      );
      
      // Reload conversations
      loadConversations();
      
      return { success: true, conversation };
    } catch (err) {
      console.error('Error creating conversation:', err);
      return { success: false, error: err.message || 'Failed to create conversation' };
    }
  };

  /**
   * Send a message
   * @param {string} conversationId - Conversation ID
   * @param {string} content - Message content
   * @returns {Promise} - Promise that resolves when message is sent
   */
  const sendMessage = async (conversationId, content) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      const message = await supabaseService.message.sendMessage(
        conversationId,
        user.user_id,
        content
      );
      
      // Update conversations with new message
      setConversations(prevConversations => {
        const conversationIndex = prevConversations.findIndex(
          conv => conv.conversation_id === conversationId
        );
        
        if (conversationIndex === -1) {
          // Conversation not found, reload conversations
          loadConversations();
          return prevConversations;
        }
        
        // Update conversation with new message
        const updatedConversations = [...prevConversations];
        const conversation = { ...updatedConversations[conversationIndex] };
        
        // Add message to conversation
        conversation.messages = [...(conversation.messages || []), message];
        
        updatedConversations[conversationIndex] = conversation;
        
        return updatedConversations;
      });
      
      return { success: true, message };
    } catch (err) {
      console.error('Error sending message:', err);
      return { success: false, error: err.message || 'Failed to send message' };
    }
  };

  /**
   * Mark conversation as read
   * @param {string} conversationId - Conversation ID
   * @returns {Promise} - Promise that resolves when conversation is marked as read
   */
  const markConversationAsRead = async (conversationId) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      await supabaseService.message.markConversationAsRead(conversationId, user.user_id);
      
      // Update conversations
      setConversations(prevConversations => {
        const conversationIndex = prevConversations.findIndex(
          conv => conv.conversation_id === conversationId
        );
        
        if (conversationIndex === -1) {
          return prevConversations;
        }
        
        // Update conversation
        const updatedConversations = [...prevConversations];
        const conversation = { ...updatedConversations[conversationIndex] };
        
        // Reset unread count
        const oldUnreadCount = conversation.unread_count || 0;
        conversation.unread_count = 0;
        
        updatedConversations[conversationIndex] = conversation;
        
        // Update unread notifications count
        setUnreadNotificationsCount(prevCount => Math.max(0, prevCount - oldUnreadCount));
        
        return updatedConversations;
      });
      
      return { success: true };
    } catch (err) {
      console.error('Error marking conversation as read:', err);
      return { success: false, error: err.message || 'Failed to mark conversation as read' };
    }
  };

  /**
   * Mark notification as read
   * @param {string} notificationId - Notification ID
   * @returns {Promise} - Promise that resolves when notification is marked as read
   */
  const markNotificationAsRead = async (notificationId) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      await supabaseService.notification.markNotificationAsRead(notificationId);
      
      // Update notifications
      setNotifications(prevNotifications => {
        const notificationIndex = prevNotifications.findIndex(
          notif => notif.notification_id === notificationId
        );
        
        if (notificationIndex === -1) {
          return prevNotifications;
        }
        
        // Update notification
        const updatedNotifications = [...prevNotifications];
        const notification = { ...updatedNotifications[notificationIndex] };
        
        // Mark as read
        if (!notification.read) {
          notification.read = true;
          
          // Update unread notifications count
          setUnreadNotificationsCount(prevCount => Math.max(0, prevCount - 1));
        }
        
        updatedNotifications[notificationIndex] = notification;
        
        return updatedNotifications;
      });
      
      return { success: true };
    } catch (err) {
      console.error('Error marking notification as read:', err);
      return { success: false, error: err.message || 'Failed to mark notification as read' };
    }
  };

  // Context value
  const value = {
    // Gigs
    gigs,
    loadingGigs,
    gigFilters,
    setGigFilters,
    loadGigs,
    createGig,
    applyForGig,
    
    // Projects
    projects,
    loadingProjects,
    projectFilters,
    setProjectFilters,
    loadProjects,
    createProject,
    joinProject,
    
    // Messages
    conversations,
    loadingConversations,
    activeConversation,
    setActiveConversation,
    loadConversations,
    createConversation,
    sendMessage,
    markConversationAsRead,
    
    // Notifications
    notifications,
    unreadNotificationsCount,
    loadNotifications,
    markNotificationAsRead
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

/**
 * useApp hook
 * @returns {Object} - Application state and functions
 */
export const useApp = () => {
  const context = useContext(AppContext);
  
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  
  return context;
};

