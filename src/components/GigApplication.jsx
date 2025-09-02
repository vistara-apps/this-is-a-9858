import React, { useState } from 'react';
import { XCircle } from 'lucide-react';
import Button from './Button';
import { useAuth } from '../hooks/useAuth';

/**
 * GigApplication component
 * Allows users to apply for a gig
 * @param {Object} props - Component props
 * @param {Object} props.gig - Gig object
 * @param {Function} props.onClose - Function to call when closing the application
 * @param {Function} props.onSubmit - Function to call when submitting the application
 */
const GigApplication = ({ gig, onClose, onSubmit }) => {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!gig) return null;

  /**
   * Handle application submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      // In a real implementation, this would include the message
      const result = await onSubmit(gig.gig_id);
      
      if (result.success) {
        onClose();
      } else {
        setError(result.error || 'Failed to submit application');
      }
    } catch (err) {
      console.error('Error submitting application:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold text-white">Apply for Gig</h2>
            <button 
              onClick={onClose}
              className="text-white/70 hover:text-white"
            >
              <XCircle size={20} />
            </button>
          </div>
          
          <div className="mb-4">
            <h3 className="text-white font-medium">{gig.title}</h3>
            <p className="text-white/70 text-sm">${gig.payment_amount.toFixed(2)} • {gig.location_proximity || 'Remote'}</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-1">
                Message to Gig Poster (Optional)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Introduce yourself and explain why you're a good fit for this gig..."
                className="w-full bg-white/10 border border-white/20 rounded-md px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[100px]"
              />
            </div>
            
            {/* Skills match */}
            {user?.skills && user.skills.length > 0 && (
              <div className="mb-4 p-3 bg-primary/10 border border-primary/30 rounded-md">
                <h4 className="text-white font-medium text-sm mb-1">Your Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {user.skills.map(skill => (
                    <span 
                      key={skill}
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white"
                    >
                      {skill}
                    </span>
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
            
            <div className="flex space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="w-1/2"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-1/2"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GigApplication;

