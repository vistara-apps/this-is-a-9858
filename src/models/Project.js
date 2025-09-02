/**
 * Project model
 * @typedef {Object} Project
 * @property {string} project_id - Project ID
 * @property {string} creator_id - Creator ID
 * @property {string} title - Title
 * @property {string} description - Description
 * @property {string} status - Status (seeking_members, in_progress, completed, cancelled)
 * @property {string} created_at - Creation timestamp
 * @property {string} updated_at - Update timestamp
 * @property {string} completed_at - Completion timestamp
 * @property {Object} creator - Creator user object
 * @property {Array} required_skills - Required skills array
 * @property {Array} members - Members array
 */

/**
 * Create a new Project object
 * @param {Object} data - Project data
 * @returns {Project} - Project object
 */
export const createProject = (data) => {
  return {
    project_id: data.project_id || null,
    creator_id: data.creator_id || null,
    title: data.title || null,
    description: data.description || null,
    status: data.status || 'seeking_members',
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString(),
    completed_at: data.completed_at || null,
    creator: data.creator || null,
    required_skills: data.required_skills || [],
    members: data.members || []
  };
};

export default {
  createProject
};

