// Mock Club entity
const CLUBS_KEY = 'clubhub_clubs';

const defaultClubs = [
  {
    id: '1',
    name: 'Robotics Club',
    description: 'Build and program robots for competitions and fun projects. Learn engineering, programming, and teamwork skills.',
    category: 'technology',
    status: 'active',
    president_email: 'student@school.edu',
    advisor_email: 'teacher@school.edu',
    advisor_status: 'approved',
    meeting_schedule: 'Every Tuesday 3:30-5:00 PM',
    meeting_location: 'Room 204',
    contact_email: 'robotics@school.edu',
    current_budget: 1500,
    max_members: 30,
    image_url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400',
    created_date: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    name: 'Drama Club',
    description: 'Express yourself through theater! We perform plays, musicals, and develop acting skills.',
    category: 'arts',
    status: 'active',
    president_email: 'drama.president@school.edu',
    advisor_email: 'teacher@school.edu',
    advisor_status: 'approved',
    meeting_schedule: 'Monday & Wednesday 4:00-6:00 PM',
    meeting_location: 'Auditorium',
    contact_email: 'drama@school.edu',
    current_budget: 2500,
    max_members: 50,
    image_url: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400',
    created_date: '2024-01-10T00:00:00Z'
  },
  {
    id: '3',
    name: 'Environmental Club',
    description: 'Make a difference! We organize recycling programs, campus cleanups, and environmental awareness campaigns.',
    category: 'community_service',
    status: 'active',
    president_email: 'eco.leader@school.edu',
    advisor_email: 'teacher@school.edu',
    advisor_status: 'approved',
    meeting_schedule: 'Every Friday 3:00-4:00 PM',
    meeting_location: 'Room 108',
    contact_email: 'eco@school.edu',
    current_budget: 800,
    max_members: 40,
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400',
    created_date: '2024-02-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Chess Club',
    description: 'Sharpen your mind with chess! From beginners to advanced players, everyone is welcome.',
    category: 'hobby',
    status: 'active',
    president_email: 'chess.master@school.edu',
    advisor_email: 'teacher@school.edu',
    advisor_status: 'approved',
    meeting_schedule: 'Thursday 3:30-5:00 PM',
    meeting_location: 'Library',
    contact_email: 'chess@school.edu',
    current_budget: 300,
    max_members: 25,
    image_url: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400',
    created_date: '2024-01-20T00:00:00Z'
  },
  {
    id: '5',
    name: 'Debate Team',
    description: 'Develop critical thinking and public speaking skills through competitive debate.',
    category: 'academic',
    status: 'active',
    president_email: 'debate.captain@school.edu',
    advisor_email: 'teacher@school.edu',
    advisor_status: 'approved',
    meeting_schedule: 'Tuesday & Thursday 4:00-5:30 PM',
    meeting_location: 'Room 301',
    contact_email: 'debate@school.edu',
    current_budget: 1200,
    max_members: 20,
    image_url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400',
    created_date: '2024-01-05T00:00:00Z'
  }
];

function getClubs() {
  const stored = localStorage.getItem(CLUBS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(CLUBS_KEY, JSON.stringify(defaultClubs));
  return defaultClubs;
}

function saveClubs(clubs) {
  localStorage.setItem(CLUBS_KEY, JSON.stringify(clubs));
}

export const Club = {
  async list(orderBy, limit) {
    let clubs = getClubs();
    if (orderBy === '-created_date') {
      clubs.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }
    if (limit) {
      clubs = clubs.slice(0, limit);
    }
    return clubs;
  },

  async filter(filters) {
    const clubs = getClubs();
    return clubs.filter(club => {
      for (const [key, value] of Object.entries(filters)) {
        if (club[key] !== value) return false;
      }
      return true;
    });
  },

  async get(id) {
    const clubs = getClubs();
    return clubs.find(c => c.id === id);
  },

  async create(data) {
    const clubs = getClubs();
    const newClub = {
      id: Date.now().toString(),
      ...data,
      created_date: new Date().toISOString()
    };
    clubs.push(newClub);
    saveClubs(clubs);
    return newClub;
  },

  async update(id, data) {
    const clubs = getClubs();
    const index = clubs.findIndex(c => c.id === id);
    if (index !== -1) {
      clubs[index] = { ...clubs[index], ...data };
      saveClubs(clubs);
      return clubs[index];
    }
    return null;
  },

  async delete(id) {
    const clubs = getClubs();
    const filtered = clubs.filter(c => c.id !== id);
    saveClubs(filtered);
  }
};
