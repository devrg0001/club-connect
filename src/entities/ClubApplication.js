// Mock ClubApplication entity
const APPLICATIONS_KEY = 'clubhub_applications';

const defaultApplications = [
  {
    id: '1',
    club_name: 'Photography Club',
    description: 'A club for photography enthusiasts to share their work and learn new techniques',
    category: 'arts',
    applicant_email: 'photo.lover@school.edu',
    proposed_advisor_email: 'teacher@school.edu',
    status: 'pending_advisor',
    meeting_schedule: 'Wednesdays 3:30-4:30 PM',
    goals: 'Build a community of photographers and host monthly photo exhibitions',
    created_date: '2024-02-10T00:00:00Z'
  },
  {
    id: '2',
    club_name: 'Coding Bootcamp',
    description: 'Help students learn programming through hands-on projects',
    category: 'technology',
    applicant_email: 'coder@school.edu',
    proposed_advisor_email: 'teacher@school.edu',
    status: 'pending_admin',
    meeting_schedule: 'Fridays 3:00-5:00 PM',
    goals: 'Teach 50 students basic programming skills by end of year',
    created_date: '2024-02-15T00:00:00Z'
  }
];

function getApplications() {
  const stored = localStorage.getItem(APPLICATIONS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(defaultApplications));
  return defaultApplications;
}

function saveApplications(applications) {
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
}

export const ClubApplication = {
  async list(orderBy, limit) {
    let applications = getApplications();
    if (orderBy === '-created_date') {
      applications.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }
    if (limit) {
      applications = applications.slice(0, limit);
    }
    return applications;
  },

  async filter(filters) {
    const applications = getApplications();
    return applications.filter(app => {
      for (const [key, value] of Object.entries(filters)) {
        if (app[key] !== value) return false;
      }
      return true;
    });
  },

  async get(id) {
    const applications = getApplications();
    return applications.find(a => a.id === id);
  },

  async create(data) {
    const applications = getApplications();
    const newApplication = {
      id: Date.now().toString(),
      ...data,
      status: 'pending_advisor',
      created_date: new Date().toISOString()
    };
    applications.push(newApplication);
    saveApplications(applications);
    return newApplication;
  },

  async update(id, data) {
    const applications = getApplications();
    const index = applications.findIndex(a => a.id === id);
    if (index !== -1) {
      applications[index] = { ...applications[index], ...data };
      saveApplications(applications);
      return applications[index];
    }
    return null;
  },

  async delete(id) {
    const applications = getApplications();
    const filtered = applications.filter(a => a.id !== id);
    saveApplications(filtered);
  }
};
