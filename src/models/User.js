/**
 * User model
 * Represents a user in the application
 * 
 * Attributes:
 * - user_id: Unique identifier for the user
 * - farcaster_id: User's Farcaster ID
 * - username: User's username
 * - profile_picture_url: URL to user's profile picture
 * - location: User's location
 * - skills: Array of user's skills
 * - bio: User's bio/description
 * 
 * Relationships:
 * - has many PostedGigs
 * - has many AppliedGigs
 * - has many CreatedProjects
 * - has many JoinedProjects
 * - has many Messages
 */

/**
 * User class
 */
class User {
  /**
   * Create a new User instance
   * @param {Object} data - User data
   */
  constructor(data = {}) {
    this.user_id = data.user_id || null;
    this.farcaster_id = data.farcaster_id || null;
    this.username = data.username || '';
    this.profile_picture_url = data.profile_picture_url || '';
    this.location = data.location || '';
    this.skills = data.skills || [];
    this.bio = data.bio || '';
    this.created_at = data.created_at || new Date().toISOString();
    this.updated_at = data.updated_at || new Date().toISOString();
  }

  /**
   * Validate user data
   * @returns {Object} - Validation result with isValid and errors
   */
  validate() {
    const errors = {};

    if (!this.username) {
      errors.username = 'Username is required';
    }

    if (!this.farcaster_id) {
      errors.farcaster_id = 'Farcaster ID is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * Convert User instance to plain object
   * @returns {Object} - Plain object representation of User
   */
  toObject() {
    return {
      user_id: this.user_id,
      farcaster_id: this.farcaster_id,
      username: this.username,
      profile_picture_url: this.profile_picture_url,
      location: this.location,
      skills: this.skills,
      bio: this.bio,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }

  /**
   * Create a User instance from a plain object
   * @param {Object} data - User data
   * @returns {User} - User instance
   */
  static fromObject(data) {
    return new User(data);
  }

  /**
   * Check if a user has a specific skill
   * @param {string} skill - Skill to check
   * @returns {boolean} - Whether the user has the skill
   */
  hasSkill(skill) {
    return this.skills.includes(skill);
  }

  /**
   * Add a skill to the user
   * @param {string} skill - Skill to add
   * @returns {User} - Updated User instance
   */
  addSkill(skill) {
    if (!this.hasSkill(skill)) {
      this.skills.push(skill);
    }
    return this;
  }

  /**
   * Remove a skill from the user
   * @param {string} skill - Skill to remove
   * @returns {User} - Updated User instance
   */
  removeSkill(skill) {
    this.skills = this.skills.filter(s => s !== skill);
    return this;
  }

  /**
   * Update user data
   * @param {Object} updates - User data updates
   * @returns {User} - Updated User instance
   */
  update(updates) {
    Object.assign(this, updates);
    this.updated_at = new Date().toISOString();
    return this;
  }
}

export default User;

