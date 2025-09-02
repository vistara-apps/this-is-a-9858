import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import Button from './Button';

/**
 * SkillsManager component
 * Allows users to manage their skills
 * @param {Object} props - Component props
 * @param {Array} props.skills - Current skills
 * @param {Function} props.onAddSkill - Function to call when adding a skill
 * @param {Function} props.onRemoveSkill - Function to call when removing a skill
 * @param {Array} props.suggestedSkills - Suggested skills to show
 */
const SkillsManager = ({ 
  skills = [], 
  onAddSkill, 
  onRemoveSkill,
  suggestedSkills = []
}) => {
  const [newSkill, setNewSkill] = useState('');
  const [error, setError] = useState('');

  /**
   * Handle adding a skill
   */
  const handleAddSkill = () => {
    if (!newSkill.trim()) {
      setError('Please enter a skill');
      return;
    }
    
    if (skills.includes(newSkill.trim())) {
      setError('This skill is already in your profile');
      return;
    }
    
    onAddSkill(newSkill.trim());
    setNewSkill('');
    setError('');
  };

  /**
   * Handle adding a suggested skill
   * @param {string} skill - Skill to add
   */
  const handleAddSuggested = (skill) => {
    if (skills.includes(skill)) {
      setError('This skill is already in your profile');
      return;
    }
    
    onAddSkill(skill);
    setError('');
  };

  return (
    <div>
      <div className="mb-2">
        <div className="flex flex-wrap gap-2 mb-2">
          {skills.map(skill => (
            <div 
              key={skill}
              className="inline-flex items-center px-2 py-1 rounded-full text-sm font-medium bg-white/10 text-white"
            >
              {skill}
              <button
                type="button"
                onClick={() => onRemoveSkill(skill)}
                className="ml-1 text-white/70 hover:text-white"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          
          {skills.length === 0 && (
            <div className="text-white/50 text-sm">
              No skills added yet
            </div>
          )}
        </div>
      </div>
      
      <div className="flex mb-2">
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
      
      {/* Error message */}
      {error && (
        <div className="mb-2 p-2 bg-red-500/20 border border-red-500/30 rounded-md text-white text-xs">
          {error}
        </div>
      )}
      
      {/* Suggested skills */}
      {suggestedSkills.length > 0 && (
        <div>
          <div className="text-white/70 text-xs mb-1">Suggested Skills</div>
          <div className="flex flex-wrap gap-1">
            {suggestedSkills
              .filter(skill => !skills.includes(skill))
              .map(skill => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleAddSuggested(skill)}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <Plus size={10} className="mr-1" />
                  {skill}
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsManager;

