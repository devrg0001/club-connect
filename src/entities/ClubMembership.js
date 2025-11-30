// Mock ClubMembership entity
const MEMBERSHIPS_KEY = 'clubhub_memberships';

const defaultMemberships = [
  {
    id: '1',
    club_id: '1',
    user_email: 'student@school.edu',
    role: 'president',
    status: 'approved',
    created_date: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    club_id: '4',
    user_email: 'student@school.edu',
    role: 'member',
    status: 'approved',
    created_date: '2024-01-20T00:00:00Z'
  }
];

function getMemberships() {
  const stored = localStorage.getItem(MEMBERSHIPS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(MEMBERSHIPS_KEY, JSON.stringify(defaultMemberships));
  return defaultMemberships;
}

function saveMemberships(memberships) {
  localStorage.setItem(MEMBERSHIPS_KEY, JSON.stringify(memberships));
}

export const ClubMembership = {
  async list(orderBy, limit) {
    let memberships = getMemberships();
    if (orderBy === '-created_date') {
      memberships.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }
    if (limit) {
      memberships = memberships.slice(0, limit);
    }
    return memberships;
  },

  async filter(filters) {
    const memberships = getMemberships();
    return memberships.filter(membership => {
      for (const [key, value] of Object.entries(filters)) {
        if (membership[key] !== value) return false;
      }
      return true;
    });
  },

  async get(id) {
    const memberships = getMemberships();
    return memberships.find(m => m.id === id);
  },

  async create(data) {
    const memberships = getMemberships();
    const newMembership = {
      id: Date.now().toString(),
      ...data,
      created_date: new Date().toISOString()
    };
    memberships.push(newMembership);
    saveMemberships(memberships);
    return newMembership;
  },

  async update(id, data) {
    const memberships = getMemberships();
    const index = memberships.findIndex(m => m.id === id);
    if (index !== -1) {
      memberships[index] = { ...memberships[index], ...data };
      saveMemberships(memberships);
      return memberships[index];
    }
    return null;
  },

  async delete(id) {
    const memberships = getMemberships();
    const filtered = memberships.filter(m => m.id !== id);
    saveMemberships(filtered);
  }
};
