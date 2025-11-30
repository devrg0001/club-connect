// Mock Event entity
const EVENTS_KEY = 'clubhub_events';

const defaultEvents = [
  {
    id: '1',
    title: 'Robotics Competition Prep',
    description: 'Final preparation for the upcoming regional robotics competition',
    club_id: '1',
    start_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString(),
    location: 'Room 204',
    type: 'meeting',
    created_date: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    title: 'Spring Play Auditions',
    description: 'Open auditions for the spring musical production',
    club_id: '2',
    start_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
    location: 'Auditorium',
    type: 'event',
    created_date: '2024-01-20T00:00:00Z'
  },
  {
    id: '3',
    title: 'Campus Cleanup Day',
    description: 'Join us for our monthly campus cleanup initiative',
    club_id: '3',
    start_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString(),
    location: 'Main Quad',
    type: 'event',
    created_date: '2024-02-01T00:00:00Z'
  },
  {
    id: '4',
    title: 'Chess Tournament',
    description: 'Monthly in-club chess tournament',
    club_id: '4',
    start_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000).toISOString(),
    location: 'Library',
    type: 'competition',
    created_date: '2024-01-25T00:00:00Z'
  },
  {
    id: '5',
    title: 'Debate Practice',
    description: 'Regular practice session with mock debates',
    club_id: '5',
    start_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    end_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(),
    location: 'Room 301',
    type: 'meeting',
    created_date: '2024-01-10T00:00:00Z'
  }
];

function getEvents() {
  const stored = localStorage.getItem(EVENTS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(EVENTS_KEY, JSON.stringify(defaultEvents));
  return defaultEvents;
}

function saveEvents(events) {
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
}

export const Event = {
  async list(orderBy, limit) {
    let events = getEvents();
    if (orderBy === '-created_date') {
      events.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    } else if (orderBy === 'start_date') {
      events.sort((a, b) => new Date(a.start_date) - new Date(b.start_date));
    }
    if (limit) {
      events = events.slice(0, limit);
    }
    return events;
  },

  async filter(filters) {
    const events = getEvents();
    return events.filter(event => {
      for (const [key, value] of Object.entries(filters)) {
        if (event[key] !== value) return false;
      }
      return true;
    });
  },

  async get(id) {
    const events = getEvents();
    return events.find(e => e.id === id);
  },

  async create(data) {
    const events = getEvents();
    const newEvent = {
      id: Date.now().toString(),
      ...data,
      created_date: new Date().toISOString()
    };
    events.push(newEvent);
    saveEvents(events);
    return newEvent;
  },

  async update(id, data) {
    const events = getEvents();
    const index = events.findIndex(e => e.id === id);
    if (index !== -1) {
      events[index] = { ...events[index], ...data };
      saveEvents(events);
      return events[index];
    }
    return null;
  },

  async delete(id) {
    const events = getEvents();
    const filtered = events.filter(e => e.id !== id);
    saveEvents(filtered);
  }
};
