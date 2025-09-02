import { useApp } from '../context/AppContext';

/**
 * Hook to use gig-related functionality
 * @returns {Object} - Gig-related functions and state
 */
export const useGigs = () => {
  const {
    gigs,
    loadingGigs,
    gigFilters,
    setGigFilters,
    loadGigs,
    applyForGig,
    createGig
  } = useApp();

  /**
   * Get a gig by ID
   * @param {string} gigId - Gig ID
   * @returns {Object|null} - Gig object or null if not found
   */
  const getGigById = (gigId) => {
    return gigs.find(gig => gig.gig_id === gigId) || null;
  };

  /**
   * Filter gigs by status
   * @param {string} status - Status to filter by
   * @returns {Array} - Filtered gigs
   */
  const filterGigsByStatus = (status) => {
    return gigs.filter(gig => gig.status === status);
  };

  /**
   * Filter gigs by location
   * @param {string} location - Location to filter by
   * @returns {Array} - Filtered gigs
   */
  const filterGigsByLocation = (location) => {
    return gigs.filter(gig => gig.location_proximity === location);
  };

  /**
   * Filter gigs by payment range
   * @param {number} min - Minimum payment
   * @param {number} max - Maximum payment
   * @returns {Array} - Filtered gigs
   */
  const filterGigsByPaymentRange = (min, max) => {
    return gigs.filter(gig => {
      if (min !== null && gig.payment_amount < min) return false;
      if (max !== null && gig.payment_amount > max) return false;
      return true;
    });
  };

  /**
   * Sort gigs by creation date
   * @param {boolean} ascending - Sort ascending or descending
   * @returns {Array} - Sorted gigs
   */
  const sortGigsByDate = (ascending = false) => {
    return [...gigs].sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);
      return ascending ? dateA - dateB : dateB - dateA;
    });
  };

  /**
   * Sort gigs by payment amount
   * @param {boolean} ascending - Sort ascending or descending
   * @returns {Array} - Sorted gigs
   */
  const sortGigsByPayment = (ascending = false) => {
    return [...gigs].sort((a, b) => {
      return ascending 
        ? a.payment_amount - b.payment_amount 
        : b.payment_amount - a.payment_amount;
    });
  };

  /**
   * Check if user has applied to a gig
   * @param {string} gigId - Gig ID
   * @param {string} userId - User ID
   * @returns {boolean} - Whether the user has applied
   */
  const hasUserApplied = (gigId, userId) => {
    const gig = getGigById(gigId);
    if (!gig || !gig.applicants) return false;
    
    return gig.applicants.some(applicant => 
      applicant.user_id === userId || 
      applicant.user?.user_id === userId
    );
  };

  /**
   * Get gigs posted by a user
   * @param {string} userId - User ID
   * @returns {Array} - Gigs posted by the user
   */
  const getGigsPostedByUser = (userId) => {
    return gigs.filter(gig => gig.poster_id === userId);
  };

  /**
   * Get gigs assigned to a user
   * @param {string} userId - User ID
   * @returns {Array} - Gigs assigned to the user
   */
  const getGigsAssignedToUser = (userId) => {
    return gigs.filter(gig => gig.assigned_user_id === userId);
  };

  return {
    gigs,
    loadingGigs,
    gigFilters,
    setGigFilters,
    loadGigs,
    applyForGig,
    createGig,
    getGigById,
    filterGigsByStatus,
    filterGigsByLocation,
    filterGigsByPaymentRange,
    sortGigsByDate,
    sortGigsByPayment,
    hasUserApplied,
    getGigsPostedByUser,
    getGigsAssignedToUser
  };
};

