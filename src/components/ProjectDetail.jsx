import React, { useState } from 'react';
import { Clock, User, MessageCircle, CheckCircle, XCircle, Tag } from 'lucide-react';
import Button from './Button';
import Avatar from './Avatar';
import { useAuth } from '../hooks/useAuth';
import { useProjects } from '../hooks/useProjects';
import { useMessages } from '../hooks/useMessages';
import { formatDistanceToNow } from 'date-fns';

/**
 * ProjectDetail component
 * Displays detailed information about a project
 * @param {Object} props - Component props
 * @param {Object} props.project - Project object
 * @param {Function} props.onClose - Function to call when closing the detail view
 * @param {Function} props.onJoin - Function to call when joining the project
 */
const ProjectDetail = ({ project, onClose, onJoin }) => {
  const { user } = useAuth();
  const { isUserMember } = useProjects();
  const { getOrCreateProjectConversation, setActiveConversationAndMarkRead } = useMessages();
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState('');

  if (!project) return null;

  const isUserCreator = user?.user_id === project.creator_id;
  const isMember = isUserMember(project.project_id, user?.user_id);
  const isCompleted = project.status === 'completed';
  const isCancelled = project.status === 'cancelled';
  const isSeekingMembers = project.status === 'seeking_members';
  const isInProgress = project.status === 'in_progress';

  /**
   * Handle joining the project
   */
  const handleJoin = async () => {
    setIsJoining(true);
    setError('');
    
    try {
      const result = await onJoin(project.project_id);
      
      if (!result.success) {
        setError(result.error || 'Failed to join project');
      }
    } catch (err) {
      console.error('Error joining project:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsJoining(false);
    }
  };

  /**
   * Handle messaging the project creator
   */
  const handleMessage = async () => {
    try {
      const conversation = await getOrCreateProjectConversation(
        project.project_id,
        user.user_id,
        project.creator_id
      );
      
      if (conversation) {
        setActiveConversationAndMarkRead(conversation.conversation_id);
        onClose(); // Close the detail view
      }
    } catch (err) {
      console.error('Error starting conversation:', err);
      setError('Failed to start conversation');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold text-white">{project.title}</h2>
            <button 
              onClick={onClose}
              className="text-white/70 hover:text-white"
            >
              <XCircle size={20} />
            </button>
          </div>
          
          {/* Status badge */}
          <div className="mb-4">
            {isCompleted && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30">
                <CheckCircle size={12} className="mr-1" />
                Completed
              </span>
            )}
            {isCancelled && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/20 text-red-300 border border-red-500/30">
                <XCircle size={12} className="mr-1" />
                Cancelled
              </span>
            )}
            {isInProgress && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                <Clock size={12} className="mr-1" />
                In Progress
              </span>
            )}
            {isSeekingMembers && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30">
                <User size={12} className="mr-1" />
                Seeking Members
              </span>
            )}
          </div>
          
          {/* Project details */}
          <div className="space-y-4 mb-6">
            <p className="text-white/90">{project.description}</p>
            
            <div className="flex items-center text-white/70">
              <Clock size={16} className="mr-2" />
              <span>Created {formatDistanceToNow(new Date(project.created_at))} ago</span>
            </div>
            
            {/* Required skills */}
            {project.required_skills && project.required_skills.length > 0 && (
              <div>
                <div className="flex items-center text-white/70 mb-1">
                  <Tag size={16} className="mr-2" />
                  <span>Required Skills</span>
                </div>
                <div className="flex flex-wrap gap-1 ml-6">
                  {project.required_skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white"
                    >
                      {typeof skill === 'string' ? skill : skill.skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Creator info */}
          <div className="flex items-center mb-6">
            <Avatar 
              src={project.creator?.profile_picture_url} 
              alt={project.creator?.username || 'Creator'} 
              size="md"
            />
            <div className="ml-3">
              <div className="text-white font-medium">{project.creator?.username || 'Anonymous'}</div>
              <div className="text-white/70 text-sm">Project Creator</div>
            </div>
          </div>
          
          {/* Members */}
          {project.members && project.members.length > 0 && (
            <div className="mb-6">
              <h3 className="text-white font-medium mb-2">Project Members</h3>
              <div className="space-y-2">
                {project.members.map(member => (
                  <div key={member.user_id} className="flex items-center justify-between bg-white/5 p-2 rounded-md">
                    <div className="flex items-center">
                      <Avatar 
                        src={member.user?.profile_picture_url} 
                        alt={member.user?.username || 'Member'} 
                        size="sm"
                      />
                      <span className="ml-2 text-white">{member.user?.username || 'Anonymous'}</span>
                    </div>
                    {!isUserCreator && member.user_id !== user?.user_id && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleMessage(member.user_id)}
                      >
                        <MessageCircle size={14} className="mr-1" />
                        Message
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-md text-white text-sm">
              {error}
            </div>
          )}
          
          {/* Action buttons */}
          <div className="flex flex-col space-y-2">
            {!isUserCreator && isSeekingMembers && !isMember && (
              <Button
                onClick={handleJoin}
                disabled={isJoining}
                className="w-full"
              >
                {isJoining ? 'Joining...' : 'Join Project'}
              </Button>
            )}
            
            {!isUserCreator && isMember && (
              <div className="text-center text-green-300 mb-2">
                <CheckCircle size={16} className="inline mr-1" />
                You're a member of this project
              </div>
            )}
            
            {!isUserCreator && (
              <Button
                variant="outline"
                onClick={handleMessage}
                className="w-full"
              >
                <MessageCircle size={16} className="mr-2" />
                Message Creator
              </Button>
            )}
            
            {isUserCreator && (
              <Button
                variant="outline"
                onClick={onClose}
                className="w-full"
              >
                Close
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;

