import React, { useState } from 'react';
import { XCircle, Tag } from 'lucide-react';
import Button from './Button';
import { useAuth } from '../hooks/useAuth';

/**
 * JoinProject component
 * Allows users to join a project
 * @param {Object} props - Component props
 * @param {Object} props.project - Project object
 * @param {Function} props.onClose - Function to call when closing the join form
 * @param {Function} props.onSubmit - Function to call when submitting the join request
 */
const JoinProject = ({ project, onClose, onSubmit }) => {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!project) return null;

  /**
   * Handle join submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      // In a real implementation, this would include the message
      const result = await onSubmit(project.project_id);
      
      if (result.success) {
        onClose();
      } else {
        setError(result.error || 'Failed to join project');
      }
    } catch (err) {
      console.error('Error joining project:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Check if user has required skills
   * @returns {Object} - Object with hasSkills and matchingSkills
   */
  const checkSkillMatch = () => {
    if (!user?.skills || !project.required_skills) {
      return { hasSkills: false, matchingSkills: [] };
    }
    
    const matchingSkills = project.required_skills.filter(requiredSkill => {
      const skill = typeof requiredSkill === 'string' ? requiredSkill : requiredSkill.skill;
      return user.skills.includes(skill);
    });
    
    return {
      hasSkills: matchingSkills.length > 0,
      matchingSkills: matchingSkills.map(skill => typeof skill === 'string' ? skill : skill.skill)
    };
  };

  const { hasSkills, matchingSkills } = checkSkillMatch();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold text-white">Join Project</h2>
            <button 
              onClick={onClose}
              className="text-white/70 hover:text-white"
            >
              <XCircle size={20} />
            </button>
          </div>
          
          <div className="mb-4">
            <h3 className="text-white font-medium">{project.title}</h3>
            <p className="text-white/70 text-sm">Created by {project.creator?.username || 'Anonymous'}</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-1">
                Message to Project Creator (Optional)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Introduce yourself and explain why you'd like to join this project..."
                className="w-full bg-white/10 border border-white/20 rounded-md px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[100px]"
              />
            </div>
            
            {/* Required skills */}
            {project.required_skills && project.required_skills.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center text-white/70 mb-1">
                  <Tag size={16} className="mr-2" />
                  <span>Required Skills</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {project.required_skills.map((skill, index) => {
                    const skillName = typeof skill === 'string' ? skill : skill.skill;
                    const isMatch = matchingSkills.includes(skillName);
                    
                    return (
                      <span 
                        key={index}
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          isMatch 
                            ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        {skillName}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
            
            {/* User skills */}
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
            
            {/* Skill match message */}
            {project.required_skills && project.required_skills.length > 0 && (
              <div className={`mb-4 p-3 rounded-md ${
                hasSkills 
                  ? 'bg-green-500/20 border border-green-500/30 text-green-300' 
                  : 'bg-yellow-500/20 border border-yellow-500/30 text-yellow-300'
              }`}>
                {hasSkills ? (
                  <p className="text-sm">
                    Great! Your skills match {matchingSkills.length} of the required skills for this project.
                  </p>
                ) : (
                  <p className="text-sm">
                    You don't have any of the required skills for this project, but you can still join if you're interested.
                  </p>
                )}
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
                {isSubmitting ? 'Joining...' : 'Join Project'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JoinProject;

