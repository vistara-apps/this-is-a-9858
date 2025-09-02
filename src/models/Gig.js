/**
 * Gig model
 * @typedef {Object} Gig
 * @property {string} gig_id - Gig ID
 * @property {string} poster_id - Poster ID
 * @property {string} title - Title
 * @property {string} description - Description
 * @property {string} location_proximity - Location proximity
 * @property {number} payment_amount - Payment amount
 * @property {string} status - Status (open, in_progress, completed, cancelled)
 * @property {string} created_at - Creation timestamp
 * @property {string} updated_at - Update timestamp
 * @property {string} expires_at - Expiration timestamp
 * @property {string} assigned_user_id - Assigned user ID
 * @property {string} completed_at - Completion timestamp
 * @property {Object} poster - Poster user object
 * @property {Array} applicants - Applicants array
 */

/**
 * Create a new Gig object
 * @param {Object} data - Gig data
 * @returns {Gig} - Gig object
 */
export const createGig = (data) => {
  return {
    gig_id: data.gig_id || null,
    poster_id: data.poster_id || null,
    title: data.title || null,
    description: data.description || null,
    location_proximity: data.location_proximity || null,
    payment_amount: data.payment_amount || 0,
    status: data.status || 'open',
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString(),
    expires_at: data.expires_at || null,
    assigned_user_id: data.assigned_user_id || null,
    completed_at: data.completed_at || null,
    poster: data.poster || null,
    applicants: data.applicants || []
  };
};

export default {
  createGig
};

