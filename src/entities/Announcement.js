// Mock Announcement entity
const ANNOUNCEMENTS_KEY = 'clubhub_announcements';

const defaultAnnouncements = [
  {
    id: '1',
    club_id: '1',
    title: 'Competition Results!',
    content: 'We placed 2nd in the regional robotics competition! Congratulations to everyone!',
    author_email: 'student@school.edu',
    created_date: '2024-02-05T00:00:00Z'
  },
  {
    id: '2',
    club_id: '2',
    title: 'Audition Reminder',
    content: 'Don\'t forget! Spring play auditions are next week. Prepare a 2-minute monologue.',
    author_email: 'drama.president@school.edu',
    created_date: '2024-02-08T00:00:00Z'
  }
];

function getAnnouncements() {
  const stored = localStorage.getItem(ANNOUNCEMENTS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(defaultAnnouncements));
  return defaultAnnouncements;
}

function saveAnnouncements(announcements) {
  localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(announcements));
}

export const Announcement = {
  async list(orderBy, limit) {
    let announcements = getAnnouncements();
    if (orderBy === '-created_date') {
      announcements.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }
    if (limit) {
      announcements = announcements.slice(0, limit);
    }
    return announcements;
  },

  async filter(filters) {
    const announcements = getAnnouncements();
    return announcements.filter(ann => {
      for (const [key, value] of Object.entries(filters)) {
        if (ann[key] !== value) return false;
      }
      return true;
    });
  },

  async get(id) {
    const announcements = getAnnouncements();
    return announcements.find(a => a.id === id);
  },

  async create(data) {
    const announcements = getAnnouncements();
    const newAnnouncement = {
      id: Date.now().toString(),
      ...data,
      created_date: new Date().toISOString()
    };
    announcements.push(newAnnouncement);
    saveAnnouncements(announcements);
    return newAnnouncement;
  },

  async update(id, data) {
    const announcements = getAnnouncements();
    const index = announcements.findIndex(a => a.id === id);
    if (index !== -1) {
      announcements[index] = { ...announcements[index], ...data };
      saveAnnouncements(announcements);
      return announcements[index];
    }
    return null;
  },

  async delete(id) {
    const announcements = getAnnouncements();
    const filtered = announcements.filter(a => a.id !== id);
    saveAnnouncements(filtered);
  }
};
