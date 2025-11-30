// Mock BudgetRequest entity
const BUDGET_REQUESTS_KEY = 'clubhub_budget_requests';

const defaultBudgetRequests = [
  {
    id: '1',
    club_id: '1',
    title: 'Robot Parts for Competition',
    description: 'Need additional motors and sensors for the upcoming regional competition',
    requested_amount: 500,
    status: 'pending',
    category: 'equipment',
    created_date: '2024-02-01T00:00:00Z'
  },
  {
    id: '2',
    club_id: '2',
    title: 'Costume Materials',
    description: 'Fabric and materials for spring play costumes',
    requested_amount: 800,
    status: 'approved',
    category: 'supplies',
    created_date: '2024-01-25T00:00:00Z'
  }
];

function getBudgetRequests() {
  const stored = localStorage.getItem(BUDGET_REQUESTS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(BUDGET_REQUESTS_KEY, JSON.stringify(defaultBudgetRequests));
  return defaultBudgetRequests;
}

function saveBudgetRequests(requests) {
  localStorage.setItem(BUDGET_REQUESTS_KEY, JSON.stringify(requests));
}

export const BudgetRequest = {
  async list(orderBy, limit) {
    let requests = getBudgetRequests();
    if (orderBy === '-created_date') {
      requests.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }
    if (limit) {
      requests = requests.slice(0, limit);
    }
    return requests;
  },

  async filter(filters) {
    const requests = getBudgetRequests();
    return requests.filter(req => {
      for (const [key, value] of Object.entries(filters)) {
        if (req[key] !== value) return false;
      }
      return true;
    });
  },

  async get(id) {
    const requests = getBudgetRequests();
    return requests.find(r => r.id === id);
  },

  async create(data) {
    const requests = getBudgetRequests();
    const newRequest = {
      id: Date.now().toString(),
      ...data,
      status: 'pending',
      created_date: new Date().toISOString()
    };
    requests.push(newRequest);
    saveBudgetRequests(requests);
    return newRequest;
  },

  async update(id, data) {
    const requests = getBudgetRequests();
    const index = requests.findIndex(r => r.id === id);
    if (index !== -1) {
      requests[index] = { ...requests[index], ...data };
      saveBudgetRequests(requests);
      return requests[index];
    }
    return null;
  },

  async delete(id) {
    const requests = getBudgetRequests();
    const filtered = requests.filter(r => r.id !== id);
    saveBudgetRequests(filtered);
  }
};
