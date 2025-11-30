import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import Clubs from './pages/Clubs';
import ClubDetail from './pages/ClubDetail';
import Calendar from './pages/Calendar';
import Applications from './pages/Applications';
import MyApplications from './pages/MyApplications';
import NewClubApplication from './pages/NewClubApplication';
import StudentProfiles from './pages/StudentProfiles';
import AdvisorProfiles from './pages/AdvisorProfiles';
import AdminAI from './pages/AdminAI';
import RoleSelection from './pages/RoleSelection';
import Resources from './pages/Resources';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/clubs/:id" element={<ClubDetail />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route path="/new-club-application" element={<NewClubApplication />} />
          <Route path="/students" element={<StudentProfiles />} />
          <Route path="/advisors" element={<AdvisorProfiles />} />
          <Route path="/admin-ai" element={<AdminAI />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
