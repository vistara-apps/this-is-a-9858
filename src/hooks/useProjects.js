import { useApp } from '../context/AppContext';

/**
 * Hook to use project-related functionality
 * @returns {Object} - Project-related functions and state
 */
export const useProjects = () => {
  const {
    projects,
    loadingProjects,
    projectFilters,
    setProjectFilters,
    loadProjects,
    joinProject,
    createProject
  } = useApp();

  /**
   * Get a project by ID
   * @param {string} projectId - Project ID
   * @returns {Object|null} - Project object or null if not found
   */
  const getProjectById = (projectId) => {
    return projects.find(project => project.project_id === projectId) || null;
  };

  /**
   * Filter projects by status
   * @param {string} status - Status to filter by
   * @returns {Array} - Filtered projects
   */
  const filterProjectsByStatus = (status) => {
    return projects.filter(project => project.status === status);
  };

  /**
   * Filter projects by required skill
   * @param {string} skill - Skill to filter by
   * @returns {Array} - Filtered projects
   */
  const filterProjectsBySkill = (skill) => {
    return projects.filter(project => {
      if (!project.required_skills) return false;
      
      return project.required_skills.some(s => 
        s === skill || s.skill === skill
      );
    });
  };

  /**
   * Sort projects by creation date
   * @param {boolean} ascending - Sort ascending or descending
   * @returns {Array} - Sorted projects
   */
  const sortProjectsByDate = (ascending = false) => {
    return [...projects].sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);
      return ascending ? dateA - dateB : dateB - dateA;
    });
  };

  /**
   * Check if user is a member of a project
   * @param {string} projectId - Project ID
   * @param {string} userId - User ID
   * @returns {boolean} - Whether the user is a member
   */
  const isUserMember = (projectId, userId) => {
    const project = getProjectById(projectId);
    if (!project || !project.members) return false;
    
    return project.members.some(member => 
      member.user_id === userId || 
      member.user?.user_id === userId
    );
  };

  /**
   * Get projects created by a user
   * @param {string} userId - User ID
   * @returns {Array} - Projects created by the user
   */
  const getProjectsCreatedByUser = (userId) => {
    return projects.filter(project => project.creator_id === userId);
  };

  /**
   * Get projects joined by a user
   * @param {string} userId - User ID
   * @returns {Array} - Projects joined by the user
   */
  const getProjectsJoinedByUser = (userId) => {
    return projects.filter(project => {
      if (!project.members) return false;
      
      return project.members.some(member => 
        member.user_id === userId || 
        member.user?.user_id === userId
      );
    });
  };

  /**
   * Get projects matching user skills
   * @param {Array} userSkills - User skills
   * @returns {Array} - Projects matching user skills
   */
  const getProjectsMatchingUserSkills = (userSkills) => {
    if (!userSkills || userSkills.length === 0) return [];
    
    return projects.filter(project => {
      if (!project.required_skills) return false;
      
      return project.required_skills.some(requiredSkill => {
        const skill = typeof requiredSkill === 'string' ? requiredSkill : requiredSkill.skill;
        return userSkills.includes(skill);
      });
    });
  };

  return {
    projects,
    loadingProjects,
    projectFilters,
    setProjectFilters,
    loadProjects,
    joinProject,
    createProject,
    getProjectById,
    filterProjectsByStatus,
    filterProjectsBySkill,
    sortProjectsByDate,
    isUserMember,
    getProjectsCreatedByUser,
    getProjectsJoinedByUser,
    getProjectsMatchingUserSkills
  };
};

