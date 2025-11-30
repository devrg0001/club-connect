// Utility functions

export function createPageUrl(pageName) {
  const routes = {
    'Dashboard': '/',
    'Clubs': '/clubs',
    'ClubDetail': '/clubs/:id',
    'Calendar': '/calendar',
    'Applications': '/applications',
    'MyApplications': '/my-applications',
    'NewClubApplication': '/new-club-application',
    'StudentProfiles': '/students',
    'AdvisorProfiles': '/advisors',
    'AdminAI': '/admin-ai',
    'RoleSelection': '/role-selection',
    'Resources': '/resources'
  };
  return routes[pageName] || '/';
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatTime(date) {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
  });
}
