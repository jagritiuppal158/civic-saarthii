import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import Header from './components/header';
import Home from './components/home';
import CivicIssues from './components/CivicIssues';
import IssueIntro from './components/IssueIntro';
import PendingTasks from './components/PendingTasks';
import ReportModal from './components/ReportModal';
import CitizenDashboard from './components/CitizenDashboard';
import TrackComplaint from './components/TrackComplaint';
import { civicIssuesData } from './data/civicIssuesData';
import { generateComplaintId, getAIResolution } from './utils/complaintUtils';

function App() {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState('home');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [complaints, setComplaints] = useState([
    {
      id: 'CS-DEL-2026-000001',
      type: 'Road Maintenance',
      description: 'Pothole on MG Road near Connaught Place',
      location: 'MG Road, New Delhi',
      status: 'in-progress',
      progress: 65,
      date: '2026-02-05',
      authority: 'Delhi Municipal Corporation'
    },
    {
      id: 'CS-KOL-2026-000002',
      type: 'Street Lighting',
      description: 'Non-functional streetlight on Park Street',
      location: 'Park Street, Kolkata',
      status: 'pending',
      progress: 20,
      date: '2026-02-06',
      authority: 'Kolkata Municipal Corporation'
    }
  ]);
  const [formData, setFormData] = useState({
    description: '',
    location: '',
    image: null
  });

  const handleIssueClick = (issue) => {
    setSelectedIssue(issue);
    setActiveView('issue-intro');
  };

  const handleReportClick = () => {
    setShowReportModal(true);
  };

  const handleSubmitReport = () => {
    if (formData.description && formData.location && selectedIssue) {
      const complaintId = generateComplaintId('Delhi');
      const aiResolution = getAIResolution(selectedIssue.id, formData.description);
      
      const newComplaint = {
        id: complaintId,
        type: selectedIssue.title,
        description: formData.description,
        location: formData.location,
        status: 'submitted',
        progress: 10,
        date: new Date().toISOString(),
        authority: 'Under Assignment',
        aiResolution: aiResolution
      };
      
      setComplaints([...complaints, newComplaint]);
      setShowReportModal(false);
      setFormData({ description: '', location: '', image: null });
      
      // Show success screen with complaint ID
      alert(`✅ Issue Reported Successfully!\n\nComplaint ID: ${complaintId}\n\nUse this ID to track your complaint.`);
      setActiveView('home');
    }
  };

  // Render view without auth protection
  const renderView = () => {
    switch(activeView) {
      case 'citizen-dashboard':
        return <CitizenDashboard setActiveView={setActiveView} complaints={complaints} />;
      case 'track-complaint':
        return <TrackComplaint setActiveView={setActiveView} complaints={complaints} />;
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