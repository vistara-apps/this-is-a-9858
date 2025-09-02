/**
 * User model
 * @typedef {Object} User
 * @property {string} user_id - User ID
 * @property {string} farcaster_id - Farcaster ID
 * @property {string} username - Username
 * @property {string} profile_picture_url - Profile picture URL
 * @property {string} location - Location
 * @property {Array<string>} skills - Skills
 * @property {string} bio - Bio
 * @property {string} created_at - Creation timestamp
 * @property {string} updated_at - Update timestamp
 */

/**
 * Create a new User object
 * @param {Object} data - User data
 * @returns {User} - User object
 */
export const createUser = (data) => {
  return {
    user_id: data.user_id || null,
    farcaster_id: data.farcaster_id || null,
    username: data.username || null,
    profile_picture_url: data.profile_picture_url || null,
    location: data.location || null,
    skills: data.skills || [],
    bio: data.bio || null,
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString()
  };
};

export default {
  createUser
};

