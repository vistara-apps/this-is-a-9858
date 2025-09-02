import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import Button from './Button';

/**
 * ProjectFilters component
 * Provides filtering options for projects
 * @param {Object} props - Component props
 * @param {Object} props.filters - Current filter values
 * @param {Function} props.onApplyFilters - Function to call when filters are applied
 * @param {Function} props.onResetFilters - Function to call when filters are reset
 * @param {Array} props.availableSkills - Available skills to filter by
 */
const ProjectFilters = ({ filters, onApplyFilters, onResetFilters, availableSkills = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);

  /**
   * Handle filter change
   * @param {string} key - Filter key
   * @param {any} value - Filter value
   */
  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  /**
   * Handle applying filters
   */
  const handleApply = () => {
    onApplyFilters(localFilters);
    setIsOpen(false);
  };

  /**
   * Handle resetting filters
   */
  const handleReset = () => {
    const resetFilters = {
      status: 'seeking_members',
      skill: null
    };
    
    setLocalFilters(resetFilters);
    onResetFilters(resetFilters);
    setIsOpen(false);
  };

  /**
   * Toggle filter panel
   */
  const toggleFilters = () => {
    setIsOpen(prev => !prev);
  };

  /**
   * Get active filter count
   * @returns {number} - Number of active filters
   */
  const getActiveFilterCount = () => {
    let count = 0;
    
    if (filters.status && filters.status !== 'seeking_members') count++;
    if (filters.skill) count++;
    
    return count;
  };

  return (
    <div className="mb-4">
      <Button
        variant="outline"
        size="sm"
        onClick={toggleFilters}
        className="flex items-center"
      >
        <Filter size={16} className="mr-2" />
        Filters
        {getActiveFilterCount() > 0 && (
          <span className="ml-2 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {getActiveFilterCount()}
          </span>
        )}
      </Button>
      
      {isOpen && (
        <div className="mt-2 p-4 glass rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-medium">Filter Projects</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
          
          <div className="space-y-4">
            {/* Status filter */}
            <div>
              <label className="block text-white/70 text-sm mb-1">Status</label>
              <select
                value={localFilters.status || 'seeking_members'}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="seeking_members">Seeking Members</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            
            {/* Skill filter */}
            <div>
              <label className="block text-white/70 text-sm mb-1">Required Skill</label>
              <select
                value={localFilters.skill || ''}
                onChange={(e) => handleFilterChange('skill', e.target.value || null)}
                className="w-full bg-white/10 border border-white/20 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Any Skill</option>
                {availableSkills.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>
            
            {/* Action buttons */}
            <div className="flex space-x-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="w-1/2"
              >
                Reset
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleApply}
                className="w-1/2"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFilters;

