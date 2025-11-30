// Mock User entity that simulates the platform SDK
const mockUsers = [
  {
    id: '1',
    email: 'admin@school.edu',
    full_name: 'Admin User',
    role: 'admin',
    created_date: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    email: 'teacher@school.edu',
    full_name: 'Ms. Johnson',
    role: 'teacher',
    created_date: '2024-01-02T00:00:00Z'
  },
  {
    id: '3',
    email: 'student@school.edu',
    full_name: 'John Student',
    role: 'student',
    created_date: '2024-01-03T00:00:00Z'
  }
];

// Store the current user in localStorage
const CURRENT_USER_KEY = 'clubhub_current_user';

export const User = {
  async me() {
    const storedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    // Default to student for demo purposes
    const defaultUser = mockUsers[2];
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(defaultUser));
    return defaultUser;
  },

  async login() {
    // In a real app, this would redirect to OAuth
    // For demo, we'll set the student user
    const user = mockUsers[2];
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    window.location.reload();
  },

  async logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.reload();
  },

  async list(orderBy, limit) {
    let users = [...mockUsers];
    if (orderBy === '-created_date') {
      users.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }
    if (limit) {
      users = users.slice(0, limit);
    }
    return users;
  },

  async filter(filters) {
    return mockUsers.filter(user => {
      for (const [key, value] of Object.entries(filters)) {
        if (user[key] !== value) return false;
      }
      return true;
    });
  },

  // Helper to switch roles for demo purposes
  async switchRole(role) {
    const user = mockUsers.find(u => u.role === role) || mockUsers[2];
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    window.location.reload();
  }
};
