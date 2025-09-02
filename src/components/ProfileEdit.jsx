import React, { useState } from 'react';
import { XCircle, Plus, X } from 'lucide-react';
import Button from './Button';
import Avatar from './Avatar';
import { useAuth } from '../hooks/useAuth';
import { useProfile } from '../hooks/useProfile';

/**
 * ProfileEdit component
 * Allows users to edit their profile
 * @param {Object} props - Component props
 * @param {Function} props.onClose - Function to call when closing the editor
 */
const ProfileEdit = ({ onClose }) => {
  const { user } = useAuth();
  const { updateUserBio, updateUserLocation, updateUserSkills, addUserSkill, removeUserSkill } = useProfile();
  
  const [bio, setBio] = useState(user?.bio || '');
  const [location, setLocation] = useState(user?.location || '');
  const [skills, setSkills] = useState(user?.skills || []);
  const [newSkill, setNewSkill] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  /**
   * Handle adding a skill
   */
  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    
    if (skills.includes(newSkill.trim())) {
      setError('This skill is already in your profile');
      return;
    }
    
    setSkills([...skills, newSkill.trim()]);
    setNewSkill('');
    setError('');
  };

  /**
   * Handle removing a skill
   * @param {string} skill - Skill to remove
   */
  const handleRemoveSkill = (skill) => {
    setSkills(skills.filter(s => s !== skill));
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');
    
    try {
      // Update bio
      if (bio !== user?.bio) {
        const bioResult = await updateUserBio(bio);
        if (!bioResult.success) {
          throw new Error(bioResult.error || 'Failed to update bio');
        }
      }
      
      // Update location
      if (location !== user?.location) {
        const locationResult = await updateUserLocation(location);
        if (!locationResult.success) {
          throw new Error(locationResult.error || 'Failed to update location');
        }
      }
      
      // Update skills
      if (JSON.stringify(skills) !== JSON.stringify(user?.skills || [])) {
        const skillsResult = await updateUserSkills(skills);
        if (!skillsResult.success) {
          throw new Error(skillsResult.error || 'Failed to update skills');
        }
      }
      
      setSuccess('Profile updated successfully');
      
      // Close after a short delay
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      console.error('Error updating profile:', err);
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold text-white">Edit Profile</h2>
            <button 
              onClick={onClose}
              className="text-white/70 hover:text-white"
            >
              <XCircle size={20} />
            </button>
          </div>
          
          <div className="flex items-center mb-6">
            <Avatar 
              src={user?.profile_picture_url} 
              alt={user?.username || 'User'} 
              size="lg"
            />
            <div className="ml-4">
              <div className="text-white font-medium">{user?.username || 'Anonymous'}</div>
              <div className="text-white/70 text-sm">Farcaster ID: {user?.farcaster_id || 'Unknown'}</div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            {/* Bio */}
            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-1">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell others about yourself..."
                className="w-full bg-white/10 border border-white/20 rounded-md px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[100px]"
              />
            </div>
            
            {/* Location */}
            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-1">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Your location"
                className="w-full bg-white/10 border border-white/20 rounded-md px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            
            {/* Skills */}
            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-1">
                Skills
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {skills.map(skill => (
                  <div 
                    key={skill}
                    className="inline-flex items-center px-2 py-1 rounded-full text-sm font-medium bg-white/10 text-white"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-1 text-white/70 hover:text-white"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill"
                  className="flex-1 bg-white/10 border border-white/20 rounded-l-md px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <Button
                  type="button"
                  onClick={handleAddSkill}
                  className="rounded-l-none"
                >
                  <Plus size={16} />
                </Button>
              </div>
            </div>
            
            {/* Error message */}
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-md text-white text-sm">
                {error}
              </div>
            )}
            
            {/* Success message */}
            {success && (
              <div className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-md text-green-300 text-sm">
                {success}
              </div>
            )}
            
            <div className="flex space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="w-1/2"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-1/2"
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;

