import { useAuth } from './useAuth';
import { useGigs } from './useGigs';
import { useProjects } from './useProjects';

/**
 * Hook to use profile-related functionality
 * @returns {Object} - Profile-related functions and state
 */
export const useProfile = () => {
  const { user, updateProfile } = useAuth();
  const { getGigsPostedByUser, getGigsAssignedToUser } = useGigs();
  const { getProjectsCreatedByUser, getProjectsJoinedByUser } = useProjects();

  /**
   * Get user's posted gigs
   * @returns {Array} - Gigs posted by the user
   */
  const getUserPostedGigs = () => {
    if (!user) return [];
    return getGigsPostedByUser(user.user_id);
  };

  /**
   * Get user's assigned gigs
   * @returns {Array} - Gigs assigned to the user
   */
  const getUserAssignedGigs = () => {
    if (!user) return [];
    return getGigsAssignedToUser(user.user_id);
  };

  /**
   * Get user's created projects
   * @returns {Array} - Projects created by the user
   */
  const getUserCreatedProjects = () => {
    if (!user) return [];
    return getProjectsCreatedByUser(user.user_id);
  };

  /**
   * Get user's joined projects
   * @returns {Array} - Projects joined by the user
   */
  const getUserJoinedProjects = () => {
    if (!user) return [];
    return getProjectsJoinedByUser(user.user_id);
  };

  /**
   * Update user's skills
   * @param {Array} skills - New skills
   * @returns {Promise} - Promise that resolves when skills are updated
   */
  const updateUserSkills = async (skills) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    return await updateProfile({ skills });
  };

  /**
   * Update user's location
   * @param {string} location - New location
   * @returns {Promise} - Promise that resolves when location is updated
   */
  const updateUserLocation = async (location) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    return await updateProfile({ location });
  };

  /**
   * Update user's bio
   * @param {string} bio - New bio
   * @returns {Promise} - Promise that resolves when bio is updated
   */
  const updateUserBio = async (bio) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    return await updateProfile({ bio });
  };

  /**
   * Add a skill to user's skills
   * @param {string} skill - Skill to add
   * @returns {Promise} - Promise that resolves when skill is added
   */
  const addUserSkill = async (skill) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    
    const currentSkills = user.skills || [];
    if (currentSkills.includes(skill)) {
      return { success: true, user }; // Skill already exists
    }
    
    const newSkills = [...currentSkills, skill];
    return await updateProfile({ skills: newSkills });
  };

  /**
   * Remove a skill from user's skills
   * @param {string} skill - Skill to remove
   * @returns {Promise} - Promise that resolves when skill is removed
   */
  const removeUserSkill = async (skill) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    
    const currentSkills = user.skills || [];
    const newSkills = currentSkills.filter(s => s !== skill);
    
    return await updateProfile({ skills: newSkills });
  };

  /**
   * Get user's activity summary
   * @returns {Object} - Activity summary
   */
  const getUserActivitySummary = () => {
    if (!user) return null;
    
    const postedGigs = getUserPostedGigs();
    const assignedGigs = getUserAssignedGigs();
    const createdProjects = getUserCreatedProjects();
    const joinedProjects = getUserJoinedProjects();
    
    return {
      postedGigsCount: postedGigs.length,
      assignedGigsCount: assignedGigs.length,
      createdProjectsCount: createdProjects.length,
      joinedProjectsCount: joinedProjects.length,
      totalGigsCount: postedGigs.length + assignedGigs.length,
      totalProjectsCount: createdProjects.length + joinedProjects.length
    };
  };

  return {
    user,
    updateProfile,
    getUserPostedGigs,
    getUserAssignedGigs,
    getUserCreatedProjects,
    getUserJoinedProjects,
    updateUserSkills,
    updateUserLocation,
    updateUserBio,
    addUserSkill,
    removeUserSkill,
    getUserActivitySummary
  };
};

