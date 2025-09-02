/**
 * Gig model
 * Represents a micro-gig in the application
 * 
 * Attributes:
 * - gig_id: Unique identifier for the gig
 * - poster_id: ID of the user who posted the gig
 * - title: Gig title
 * - description: Gig description
 * - location_proximity: Location proximity for the gig
 * - payment_amount: Payment amount for the gig
 * - status: Gig status (open, in_progress, completed, cancelled)
 * - created_at: Date the gig was created
 * - expires_at: Date the gig expires
 * 
 * Relationships:
 * - belongs to User (poster)
 * - has many Applicants
 * - has one AssignedUser (optional)
 */

/**
 * Gig class
 */
class Gig {
  /**
   * Create a new Gig instance
   * @param {Object} data - Gig data
   */
  constructor(data = {}) {
    this.gig_id = data.gig_id || null;
    this.poster_id = data.poster_id || null;
    this.title = data.title || '';
    this.description = data.description || '';
    this.location_proximity = data.location_proximity || '';
    this.payment_amount = data.payment_amount || 0;
    this.status = data.status || 'open';
    this.created_at = data.created_at || new Date().toISOString();
    this.updated_at = data.updated_at || new Date().toISOString();
    this.expires_at = data.expires_at || null;
    this.assigned_user_id = data.assigned_user_id || null;
    this.completed_at = data.completed_at || null;
    
    // Related entities
    this.poster = data.poster || null;
    this.applicants = data.applicants || [];
    this.assigned_user = data.assigned_user || null;
  }

  /**
   * Validate gig data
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

    if (!this.poster_id) {
      errors.poster_id = 'Poster ID is required';
    }

    if (this.payment_amount < 0) {
      errors.payment_amount = 'Payment amount must be non-negative';
    }

    if (!['open', 'in_progress', 'completed', 'cancelled'].includes(this.status)) {
      errors.status = 'Invalid status';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * Convert Gig instance to plain object
   * @returns {Object} - Plain object representation of Gig
   */
  toObject() {
    return {
      gig_id: this.gig_id,
      poster_id: this.poster_id,
      title: this.title,
      description: this.description,
      location_proximity: this.location_proximity,
      payment_amount: this.payment_amount,
      status: this.status,
      created_at: this.created_at,
      updated_at: this.updated_at,
      expires_at: this.expires_at,
      assigned_user_id: this.assigned_user_id,
      completed_at: this.completed_at
    };
  }

  /**
   * Create a Gig instance from a plain object
   * @param {Object} data - Gig data
   * @returns {Gig} - Gig instance
   */
  static fromObject(data) {
    return new Gig(data);
  }

  /**
   * Check if the gig is open
   * @returns {boolean} - Whether the gig is open
   */
  isOpen() {
    return this.status === 'open';
  }

  /**
   * Check if the gig is in progress
   * @returns {boolean} - Whether the gig is in progress
   */
  isInProgress() {
    return this.status === 'in_progress';
  }

  /**
   * Check if the gig is completed
   * @returns {boolean} - Whether the gig is completed
   */
  isCompleted() {
    return this.status === 'completed';
  }

  /**
   * Check if the gig is cancelled
   * @returns {boolean} - Whether the gig is cancelled
   */
  isCancelled() {
    return this.status === 'cancelled';
  }

  /**
   * Check if the gig is expired
   * @returns {boolean} - Whether the gig is expired
   */
  isExpired() {
    if (!this.expires_at) return false;
    return new Date(this.expires_at) < new Date();
  }

  /**
   * Check if a user has applied for the gig
   * @param {string} userId - User ID
   * @returns {boolean} - Whether the user has applied
   */
  hasApplicant(userId) {
    return this.applicants.some(applicant => 
      applicant.user_id === userId || applicant.user?.user_id === userId
    );
  }

  /**
   * Assign the gig to a user
   * @param {string} userId - User ID
   * @returns {Gig} - Updated Gig instance
   */
  assignTo(userId) {
    this.assigned_user_id = userId;
    this.status = 'in_progress';
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Mark the gig as completed
   * @returns {Gig} - Updated Gig instance
   */
  complete() {
    this.status = 'completed';
    this.completed_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Cancel the gig
   * @returns {Gig} - Updated Gig instance
   */
  cancel() {
    this.status = 'cancelled';
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Update gig data
   * @param {Object} updates - Gig data updates
   * @returns {Gig} - Updated Gig instance
   */
  update(updates) {
    Object.assign(this, updates);
    this.updated_at = new Date().toISOString();
    return this;
  }

  /**
   * Calculate transaction fee
   * @param {number} feePercentage - Fee percentage (default: 5%)
   * @returns {Object} - Object containing amount, fee, and total
   */
  calculateFee(feePercentage = 5) {
    const fee = (this.payment_amount * feePercentage) / 100;
    return {
      amount: this.payment_amount,
      fee,
      total: this.payment_amount + fee
    };
  }
}

export default Gig;

