import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Header from './components/header';
import Home from './components/home';
import CivicIssues from './components/CivicIssues';
import IssueIntro from './components/IssueIntro';
import PendingTasks from './components/PendingTasks';
import ReportModal from './components/ReportModal';
import CitizenDashboard from './components/CitizenDashboard';
import TrackComplaint from './components/TrackComplaint';
import AuthorityHeatmap from './components/AuthorityHeatmap';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import { civicIssuesData } from './data/civicIssuesData';
import { generateComplaintId } from './utils/complaintUtils';

// --- Seed data (shown when localStorage is empty) ---
const SEED_COMPLAINTS = [
  {
    id: 'CS-MG -2026-000001',
    type: 'Road Maintenance',
    description: 'Pothole on MG Road near Connaught Place',
    location: 'MG Road, New Delhi',
    status: 'in-progress',
    progress: 65,
    date: '2026-02-05',
    authority: 'Delhi Municipal Corporation',
  },
  {
    id: 'CS-PAR-2026-000002',
    type: 'Street Lighting',
    description: 'Non-functional streetlight on Park Street',
    location: 'Park Street, Kolkata',
    status: 'pending',
    progress: 20,
    date: '2026-02-06',
    authority: 'Kolkata Municipal Corporation',
  },
];

// --- Helper: load complaints from localStorage with seed fallback ---
const loadComplaints = () => {
  try {
    const stored = localStorage.getItem('civic_complaints');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // JSON parse error — fall through to seed data
  }
  return SEED_COMPLAINTS;
};

// Demo authority email domain — any signup with this domain gets heatmap access
const AUTHORITY_DOMAIN = '@authority.gov.in';

// Inline blocked screen shown when a non-authority user tries the heatmap
const AuthorityAccessDenied = ({ setActiveView }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-6">
    <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-10 text-center border-t-4 border-blue-600">
      <div className="text-6xl mb-6">🔒</div>
      <h2 className="text-3xl font-bold text-blue-800 mb-3" style={{ fontFamily: 'Georgia, serif' }}>
        Authority Access Only
      </h2>
      <p className="text-gray-600 mb-2">
        This dashboard is restricted to verified authority officers.
      </p>
      <p className="text-sm text-gray-400 mb-8">
        Sign in with an <span className="font-mono font-semibold text-blue-600">{AUTHORITY_DOMAIN}</span> account to continue.
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => setActiveView('login')}
          className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-3 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all"
        >
          Sign In as Authority
        </button>
        <button
          onClick={() => setActiveView('home')}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition-all"
        >
          Go Home
        </button>
      </div>
    </div>
  </div>
);

function App() {
  const { user, isAuthenticated } = useAuth();
  const [activeView, setActiveView] = useState('home');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);

  // Initialise from localStorage — seed data used on first visit
  const [complaints, setComplaints] = useState(loadComplaints);

  const [formData, setFormData] = useState({
    description: '',
    location: '',
    image: null,
    imagePreview: null,
  });

  // --- Fix 4: Persist complaints to localStorage on every change ---
  useEffect(() => {
    localStorage.setItem('civic_complaints', JSON.stringify(complaints));
  }, [complaints]);

  const handleIssueClick = (issue) => {
    setSelectedIssue(issue);
    setActiveView('issue-intro');
  };

  const handleReportClick = () => {
    setShowReportModal(true);
  };

  /**
   * Fix 5: Returns the generated complaintId so ReportModal can display it
   * on the success screen (removing the duplicate random ID bug).
   */
  const handleSubmitReport = () => {
    if (!formData.description || !formData.location || !selectedIssue) return null;

    // Fix 8 applied: pass the actual location string
    const complaintId = generateComplaintId(formData.location);

    const newComplaint = {
      id: complaintId,
      type: selectedIssue.title,
      description: formData.description,
      location: formData.location,
      status: 'submitted',
      progress: 10,
      date: new Date().toISOString(),
      authority: 'Under Assignment',
      issueId: selectedIssue.id,
    };

    setComplaints((prev) => [...prev, newComplaint]);
    setFormData({ description: '', location: '', image: null, imagePreview: null });

    return complaintId; // ← returned so ReportModal can display it
  };

  // --- Fix 1 + 2: All routes registered; citizen-dashboard gated on auth ---
  const renderView = () => {
    switch (activeView) {
      case 'citizen-dashboard':
        // Fix 2: gate on isAuthenticated
        return isAuthenticated
          ? <CitizenDashboard setActiveView={setActiveView} complaints={complaints} />
          : <Login setActiveView={setActiveView} />;

      case 'track-complaint':
        // Fix 1: gate on auth — logged-out users are redirected to Login
        return isAuthenticated
          ? <TrackComplaint setActiveView={setActiveView} complaints={complaints} />
          : <Login setActiveView={setActiveView} />;

      case 'home':
        return <Home setActiveView={setActiveView} />;

      case 'civic-issues':
        return (
          <CivicIssues
            civicIssues={civicIssuesData}
            handleIssueClick={handleIssueClick}
          />
        );

      case 'issue-intro':
        return (
          <IssueIntro
            selectedIssue={selectedIssue}
            setActiveView={setActiveView}
            handleReportClick={handleReportClick}
          />
        );

      case 'pending-tasks':
        return (
          <PendingTasks
            pendingTasks={complaints}
            setActiveView={setActiveView}
          />
        );

      // Fix 2: authority-heatmap is gated on auth + authority email domain
      case 'authority-heatmap': {
        const isAuthority = isAuthenticated && user?.email?.endsWith(AUTHORITY_DOMAIN);
        return isAuthority
          ? <AuthorityHeatmap setActiveView={setActiveView} complaints={complaints} />
          : <AuthorityAccessDenied setActiveView={setActiveView} />;
      }

      case 'login':
        return <Login setActiveView={setActiveView} />;

      case 'signup':
        return <Signup setActiveView={setActiveView} />;

      default:
        return <Home setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        pendingTasksCount={complaints.length}
      />

      {renderView()}

      {showReportModal && (
        <ReportModal
          selectedIssue={selectedIssue}
          formData={formData}
          setFormData={setFormData}
          setShowReportModal={setShowReportModal}
          handleSubmitReport={handleSubmitReport}
        />
      )}
    </div>
  );
}

export default App;