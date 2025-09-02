/**
 * Project model
 * Represents a skill-based project in the application
 * 
 * Attributes:
 * - project_id: Unique identifier for the project
 * - creator_id: ID of the user who created the project
 * - title: Project title
 * - description: Project description
 * - required_skills: Skills required for the project
 * - status: Project status (seeking_members, in_progress, completed, cancelled)
 * - created_at: Date the project was created
 * 
 * Relationships:
 * - belongs to User (creator)
 * - has many Members
 * - has many RequiredSkills
 */

/**
 * Project class
 */
class Project {
  /**
   * Create a new Project instance
   * @param {Object} data - Project data
   */
  constructor(data = {}) {
    this.project_id = data.project_id || null;
    this.creator_id = data.creator_id || null;
    this.title = data.title || '';
    this.description = data.description || '';
    this.status = data.status || 'seeking_members';
    this.created_at = data.created_at || new Date().toISOString();
    this.updated_at = data.updated_at || new Date().toISOString();
    this.completed_at = data.completed_at || null;
    
    // Related entities
    this.creator = data.creator || null;
    this.members = data.members || [];
    this.required_skills = data.required_skills || [];
  }

  /**
   * Validate project data
   * @returns {Object} - Validation result with isValid and errors
   */
  validate() {
    const errors = {};

    if (!this.title) {
      errors.title = 'Title is required';
    }

    if (!this.description) {
      errors.description = 'Description is required';
    }

    if (!this.creator_id) {
      errors.creator_id = 'Creator ID is required';
    }

    if (!['seeking_members', 'in_progress', 'completed', 'cancelled'].includes(this.status)) {
      errors.status = 'Invalid status';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * Convert Project instance to plain object
   * @returns {Object} - Plain object representation of Project
   */
  toObject() {
    return {
      project_id: this.project_id,
      creator_id: this.creator_id,
      title: this.title,
      description: this.description,
      status: this.status,
      created_at: this.created_at,
      updated_at: this.updated_at,
      completed_at: this.completed_at
    };
  }

  /**
   * Create a Project instance from a plain object
   * @param {Object} data - Project data
   * @returns {Project} - Project instance
   */
  static fromObject(data) {
    return new Project(data);
  }

  /**
   * Check if the project is seeking members
   * @returns {boolean} - Whether the project is seeking members
   */
  isSeekingMembers() {
    return this.status === 'seeking_members';
  }

  /**
   * Check if the project is in progress
   * @returns {boolean} - Whether the project is in progress
   */
  isInProgress() {
    return this.status === 'in_progress';
  }

  /**
   * Check if the project is completed
   * @returns {boolean} - Whether the project is completed
   */
  isCompleted() {
    return this.status === 'completed';
  }

  /**
   * Check if the project is cancelled
   * @returns {boolean} - Whether the project is cancelled
   */
  isCancelled() {
    return this.status === 'cancelled';
  }

  /**
   * Check if a user is a member of the project
   * @param {string} userId - User ID
   * @returns {boolean} - Whether the user is a member
   */
  hasMember(userId) {
    return this.members.some(member => 
      member.user_id === userId || member.user?.user_id === userId
    );
  }

  /**
   * Check if the project requires a specific skill
   * @param {string} skill - Skill to check
   * @returns {boolean} - Whether the project requires the skill
   */
  requiresSkill(skill) {
    return this.required_skills.some(s => 
      s === skill || s.skill === skill
    );
  }

  /**
   * Add a required skill to the project
   * @param {string} skill - Skill to add
   * @returns {Project} - Updated Project instance
   */
  addRequiredSkill(skill) {
    if (!this.requiresSkill(skill)) {
      this.required_skills.push({ skill });
    }
    return this;
  }

  /**
   * Remove a required skill from the project
   * @param {string} skill - Skill to remove
   * @returns {Project} - Updated Project instance
   */
  removeRequiredSkill(skill) {
    this.required_skills = this.required_skills.filter(s => 
      s !== skill && s.skill !== skill
    );
    return this;
  }

  /**
   * Start the project
   * @returns {Project} - Updated Project instance
   */
  start() {
    this.status = 'in_progress';
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Complete the project
   * @returns {Project} - Updated Project instance
   */
  complete() {
    this.status = 'completed';
    this.completed_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Cancel the project
   * @returns {Project} - Updated Project instance
   */
  cancel() {
    this.status = 'cancelled';
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Update project data
   * @param {Object} updates - Project data updates
   * @returns {Project} - Updated Project instance
   */
  update(updates) {
    Object.assign(this, updates);
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Get all skills from project members
   * @returns {Array} - Array of skills from all members
   */
  getMemberSkills() {
    const skills = new Set();
    
    this.members.forEach(member => {
      if (member.user && member.user.skills) {
        member.user.skills.forEach(skill => skills.add(skill));
      }
    });
    
    return Array.from(skills);
  }

  /**
   * Check if the project has all required skills covered by members
   * @returns {boolean} - Whether all required skills are covered
   */
  hasAllRequiredSkillsCovered() {
    const memberSkills = this.getMemberSkills();
    
    return this.required_skills.every(requiredSkill => {
      const skill = typeof requiredSkill === 'string' ? requiredSkill : requiredSkill.skill;
      return memberSkills.includes(skill);
    });
  }
}

export default Project;

