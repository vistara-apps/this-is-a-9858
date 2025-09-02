import React, { useState } from 'react';
import { MapPin, Clock, DollarSign, User, MessageCircle, CheckCircle, XCircle } from 'lucide-react';
import Button from './Button';
import Avatar from './Avatar';
import { useAuth } from '../hooks/useAuth';
import { useGigs } from '../hooks/useGigs';
import { useMessages } from '../hooks/useMessages';
import { formatDistanceToNow } from 'date-fns';

/**
 * GigDetail component
 * Displays detailed information about a gig
 * @param {Object} props - Component props
 * @param {Object} props.gig - Gig object
 * @param {Function} props.onClose - Function to call when closing the detail view
 * @param {Function} props.onApply - Function to call when applying for the gig
 */
const GigDetail = ({ gig, onClose, onApply }) => {
  const { user } = useAuth();
  const { hasUserApplied } = useGigs();
  const { getOrCreateGigConversation, setActiveConversationAndMarkRead } = useMessages();
  const [isApplying, setIsApplying] = useState(false);
  const [error, setError] = useState('');

  if (!gig) return null;

  const isUserPoster = user?.user_id === gig.poster_id;
  const hasApplied = hasUserApplied(gig.gig_id, user?.user_id);
  const isAssigned = gig.assigned_user_id === user?.user_id;
  const isCompleted = gig.status === 'completed';
  const isCancelled = gig.status === 'cancelled';
  const isOpen = gig.status === 'open';
  const isInProgress = gig.status === 'in_progress';

  /**
   * Handle applying for the gig
   */
  const handleApply = async () => {
    setIsApplying(true);
    setError('');
    
    try {
      const result = await onApply(gig.gig_id);
      
      if (!result.success) {
        setError(result.error || 'Failed to apply for gig');
      }
    } catch (err) {
      console.error('Error applying for gig:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsApplying(false);
    }
  };

  /**
   * Handle messaging the gig poster
   */
  const handleMessage = async () => {
    try {
      const conversation = await getOrCreateGigConversation(
        gig.gig_id,
        user.user_id,
        gig.poster_id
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
            <h2 className="text-xl font-semibold text-white">{gig.title}</h2>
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
            {isOpen && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30">
                <CheckCircle size={12} className="mr-1" />
                Open
              </span>
            )}
          </div>
          
          {/* Gig details */}
          <div className="space-y-4 mb-6">
            <p className="text-white/90">{gig.description}</p>
            
            <div className="flex items-center text-white/70">
              <MapPin size={16} className="mr-2" />
              <span>{gig.location_proximity || 'Remote'}</span>
            </div>
            
            <div className="flex items-center text-white/70">
              <DollarSign size={16} className="mr-2" />
              <span>${gig.payment_amount.toFixed(2)}</span>
            </div>
            
            <div className="flex items-center text-white/70">
              <Clock size={16} className="mr-2" />
              <span>Posted {formatDistanceToNow(new Date(gig.created_at))} ago</span>
            </div>
            
            {gig.expires_at && (
              <div className="flex items-center text-white/70">
                <Clock size={16} className="mr-2" />
                <span>Expires {formatDistanceToNow(new Date(gig.expires_at))} from now</span>
              </div>
            )}
          </div>
          
          {/* Poster info */}
          <div className="flex items-center mb-6">
            <Avatar 
              src={gig.poster?.profile_picture_url} 
              alt={gig.poster?.username || 'Poster'} 
              size="md"
            />
            <div className="ml-3">
              <div className="text-white font-medium">{gig.poster?.username || 'Anonymous'}</div>
              <div className="text-white/70 text-sm">Gig Poster</div>
            </div>
          </div>
          
          {/* Applicants (only visible to poster) */}
          {isUserPoster && gig.applicants && gig.applicants.length > 0 && (
            <div className="mb-6">
              <h3 className="text-white font-medium mb-2">Applicants</h3>
              <div className="space-y-2">
                {gig.applicants.map(applicant => (
                  <div key={applicant.user_id} className="flex items-center justify-between bg-white/5 p-2 rounded-md">
                    <div className="flex items-center">
                      <Avatar 
                        src={applicant.user?.profile_picture_url} 
                        alt={applicant.user?.username || 'Applicant'} 
                        size="sm"
                      />
                      <span className="ml-2 text-white">{applicant.user?.username || 'Anonymous'}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleMessage(applicant.user_id)}
                      >
                        <MessageCircle size={14} className="mr-1" />
                        Message
                      </Button>
                      {isOpen && (
                        <Button 
                          variant="primary" 
                          size="sm"
                          // This would need to be implemented
                          onClick={() => {}}
                        >
                          <User size={14} className="mr-1" />
                          Assign
                        </Button>
                      )}
                    </div>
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
            {!isUserPoster && isOpen && !hasApplied && (
              <Button
                onClick={handleApply}
                disabled={isApplying}
                className="w-full"
              >
                {isApplying ? 'Applying...' : 'Apply for this Gig'}
              </Button>
            )}
            
            {!isUserPoster && hasApplied && (
              <div className="text-center text-green-300 mb-2">
                <CheckCircle size={16} className="inline mr-1" />
                You've applied for this gig
              </div>
            )}
            
            {!isUserPoster && (
              <Button
                variant="outline"
                onClick={handleMessage}
                className="w-full"
              >
                <MessageCircle size={16} className="mr-2" />
                Message Poster
              </Button>
            )}
            
            {isUserPoster && (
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

export default GigDetail;

