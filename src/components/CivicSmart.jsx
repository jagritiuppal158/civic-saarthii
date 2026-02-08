import React, { useState } from 'react';
import { Upload, X, MapPin, ArrowRight, CheckCircle, Clock, AlertCircle, ChevronRight, Menu } from 'lucide-react';

const CivicSmart = () => {
  const [activeView, setActiveView] = useState('home');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [pendingTasks, setPendingTasks] = useState([
    {
      id: 1,
      type: 'Road Maintenance',
      description: 'Pothole on MG Road near Connaught Place',
      location: 'MG Road, New Delhi',
      status: 'in-progress',
      progress: 65,
      date: '2026-02-05'
    },
    {
      id: 2,
      type: 'Street Lighting',
      description: 'Non-functional streetlight on Park Street',
      location: 'Park Street, Kolkata',
      status: 'pending',
      progress: 20,
      date: '2026-02-06'
    }
  ]);
  const [formData, setFormData] = useState({
    description: '',
    location: '',
    image: null
  });

  const civicIssues = [
    {
      id: 'road-maintenance',
      title: 'Road Maintenance',
      icon: '🛣️',
      color: 'from-emerald-500 to-teal-600',
      description: 'Report potholes, road damage, and infrastructure issues',
      bgImage: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
      intro: {
        title: 'Road Maintenance & Infrastructure',
        subtitle: 'Building Better Roads for a Better Tomorrow',
        stats: [
          { label: 'Issues Resolved', value: '2,847' },
          { label: 'Avg Response Time', value: '48hrs' },
          { label: 'Satisfaction Rate', value: '94%' }
        ],
        content: 'Our road maintenance program ensures safe and smooth travel for all citizens. Report potholes, cracks, and road damage to help us maintain excellent infrastructure standards.'
      }
    },
    {
      id: 'street-lighting',
      title: 'Street Lighting',
      icon: '💡',
      color: 'from-amber-500 to-orange-600',
      description: 'Report non-functional or damaged street lights',
      bgImage: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
      intro: {
        title: 'Street Lighting Services',
        subtitle: 'Illuminating Safe Neighborhoods',
        stats: [
          { label: 'Lights Maintained', value: '15,234' },
          { label: 'Energy Saved', value: '32%' },
          { label: 'Response Time', value: '24hrs' }
        ],
        content: 'Well-lit streets ensure safety and security. Report malfunctioning lights to help us keep your neighborhood bright and safe around the clock.'
      }
    },
    {
      id: 'waste-management',
      title: 'Waste Management',
      icon: '♻️',
      color: 'from-green-500 to-emerald-600',
      description: 'Report garbage collection and sanitation issues',
      bgImage: 'linear-gradient(135deg, #22c55e 0%, #059669 100%)',
      intro: {
        title: 'Waste Management & Sanitation',
        subtitle: 'Clean City, Healthy Community',
        stats: [
          { label: 'Tons Processed', value: '45K+' },
          { label: 'Recycling Rate', value: '68%' },
          { label: 'Daily Collections', value: '890' }
        ],
        content: 'Efficient waste management is crucial for public health. Report missed collections, illegal dumping, or sanitation concerns to maintain our city\'s cleanliness.'
      }
    },
    {
      id: 'water-supply',
      title: 'Water Supply',
      icon: '💧',
      color: 'from-blue-500 to-cyan-600',
      description: 'Report water supply disruptions and leaks',
      bgImage: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
      intro: {
        title: 'Water Supply Management',
        subtitle: 'Ensuring Clean Water Access',
        stats: [
          { label: 'Households Served', value: '125K' },
          { label: 'Quality Tests', value: 'Daily' },
          { label: 'Uptime', value: '99.2%' }
        ],
        content: 'Clean water is a fundamental right. Report leaks, supply disruptions, or quality concerns to help us maintain reliable water services.'
      }
    },
    {
      id: 'public-safety',
      title: 'Public Safety',
      icon: '🚨',
      color: 'from-red-500 to-rose-600',
      description: 'Report safety hazards and emergency situations',
      bgImage: 'linear-gradient(135deg, #ef4444 0%, #f43f5e 100%)',
      intro: {
        title: 'Public Safety & Emergency Response',
        subtitle: 'Protecting Our Community Together',
        stats: [
          { label: 'Response Teams', value: '24/7' },
          { label: 'Incidents Handled', value: '3,456' },
          { label: 'Safety Score', value: '9.1/10' }
        ],
        content: 'Your safety is our priority. Report hazards, suspicious activities, or emergencies to help us maintain a secure environment for all.'
      }
    },
    {
      id: 'parks-recreation',
      title: 'Parks & Recreation',
      icon: '🌳',
      color: 'from-lime-500 to-green-600',
      description: 'Report issues in parks and recreational areas',
      bgImage: 'linear-gradient(135deg, #84cc16 0%, #22c55e 100%)',
      intro: {
        title: 'Parks & Recreation Services',
        subtitle: 'Green Spaces for Healthy Living',
        stats: [
          { label: 'Parks Maintained', value: '187' },
          { label: 'Trees Planted', value: '12K+' },
          { label: 'Visitor Satisfaction', value: '96%' }
        ],
        content: 'Parks and green spaces enhance quality of life. Report maintenance issues, damaged equipment, or improvement suggestions for our recreational facilities.'
      }
    }
  ];

  const handleIssueClick = (issue) => {
    setSelectedIssue(issue);
    setActiveView('issue-intro');
  };

  const handleReportClick = () => {
    setShowReportModal(true);
  };

  const handleSubmitReport = () => {
    if (formData.description && formData.location) {
      const newTask = {
        id: pendingTasks.length + 1,
        type: selectedIssue.title,
        description: formData.description,
        location: formData.location,
        status: 'pending',
        progress: 10,
        date: new Date().toISOString().split('T')[0]
      };
      setPendingTasks([...pendingTasks, newTask]);
      setShowReportModal(false);
      setFormData({ description: '', location: '', image: null });
      setActiveView('pending-tasks');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-blue-500';
      default: return 'bg-amber-500';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <CheckCircle className="w-5 h-5" />;
      case 'in-progress': return <Clock className="w-5 h-5" />;
      default: return <AlertCircle className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-green-600 to-teal-700 text-white shadow-2xl sticky top-0 z-50 border-b-4 border-amber-400">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform duration-300">
                <span className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">CS</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>CivicSmart</h1>
                <p className="text-emerald-100 text-sm" style={{ fontFamily: 'Charter, Georgia, serif' }}>सेवा में समर्पित | Dedicated to Service</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <button 
                onClick={() => setActiveView('home')}
                className="hover:text-amber-300 transition-colors duration-200 font-semibold text-lg"
                style={{ fontFamily: 'Charter, Georgia, serif' }}
              >
                Home
              </button>
              <button 
                onClick={() => setActiveView('civic-issues')}
                className="hover:text-amber-300 transition-colors duration-200 font-semibold text-lg"
                style={{ fontFamily: 'Charter, Georgia, serif' }}
              >
                Civic Issues
              </button>
              <button 
                onClick={() => setActiveView('pending-tasks')}
                className="hover:text-amber-300 transition-colors duration-200 font-semibold text-lg relative"
                style={{ fontFamily: 'Charter, Georgia, serif' }}
              >
                Pending Tasks
                {pendingTasks.length > 0 && (
                  <span className="absolute -top-2 -right-3 bg-amber-400 text-emerald-900 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                    {pendingTasks.length}
                  </span>
                )}
              </button>
            </nav>
            <button className="md:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Home View */}
      {activeView === 'home' && (
        <div className="relative overflow-hidden">
          {/* Hero Section */}
          <div className="relative bg-gradient-to-r from-emerald-600 via-green-500 to-teal-600 text-white py-24 px-6">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}></div>
            </div>
            <div className="container mx-auto relative z-10">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-6xl font-bold mb-6 animate-fadeIn" style={{ fontFamily: 'Georgia, serif', animationDelay: '0.1s' }}>
                  Empowering Citizens, Building Communities
                </h2>
                <p className="text-2xl mb-10 text-emerald-50 leading-relaxed animate-fadeIn" style={{ fontFamily: 'Charter, Georgia, serif', animationDelay: '0.3s' }}>
                  Your voice matters. Report civic issues and track their resolution in real-time. Together, we create a better tomorrow.
                </p>
                <div className="flex justify-center gap-6 animate-fadeIn" style={{ animationDelay: '0.5s' }}>
                  <button 
                    onClick={() => setActiveView('civic-issues')}
                    className="bg-amber-400 text-emerald-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-300 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center gap-3"
                    style={{ fontFamily: 'Charter, Georgia, serif' }}
                  >
                    Report an Issue <ArrowRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setActiveView('pending-tasks')}
                    className="bg-white text-emerald-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transform hover:scale-105 transition-all duration-300 shadow-2xl"
                    style={{ fontFamily: 'Charter, Georgia, serif' }}
                  >
                    Track Status
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="container mx-auto px-6 py-20">
            <h3 className="text-4xl font-bold text-center mb-16 text-emerald-800" style={{ fontFamily: 'Georgia, serif' }}>
              Why Choose CivicSmart?
            </h3>
            <div className="grid md:grid-cols-3 gap-10">
              {[
                { icon: '⚡', title: 'Quick Response', desc: 'Average resolution time of 48 hours for reported issues' },
                { icon: '📊', title: 'Real-Time Tracking', desc: 'Monitor your reported issues with live progress updates' },
                { icon: '🤝', title: 'Community Driven', desc: 'Join thousands making a difference in their neighborhoods' }
              ].map((feature, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-t-4 border-emerald-500 animate-fadeIn"
                  style={{ animationDelay: `${0.2 * idx}s` }}
                >
                  <div className="text-6xl mb-4">{feature.icon}</div>
                  <h4 className="text-2xl font-bold mb-3 text-emerald-800" style={{ fontFamily: 'Georgia, serif' }}>{feature.title}</h4>
                  <p className="text-gray-600 text-lg leading-relaxed" style={{ fontFamily: 'Charter, Georgia, serif' }}>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white py-16">
            <div className="container mx-auto px-6">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                {[
                  { number: '12,847', label: 'Issues Resolved' },
                  { number: '8,234', label: 'Active Users' },
                  { number: '94%', label: 'Satisfaction Rate' },
                  { number: '24/7', label: 'Support Available' }
                ].map((stat, idx) => (
                  <div key={idx} className="animate-fadeIn" style={{ animationDelay: `${0.1 * idx}s` }}>
                    <div className="text-5xl font-bold mb-2 text-amber-300" style={{ fontFamily: 'Georgia, serif' }}>{stat.number}</div>
                    <div className="text-emerald-100 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Civic Issues View */}
      {activeView === 'civic-issues' && (
        <div className="container mx-auto px-6 py-12">
          <h2 className="text-5xl font-bold mb-4 text-emerald-800 text-center" style={{ fontFamily: 'Georgia, serif' }}>Civic Issues</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto" style={{ fontFamily: 'Charter, Georgia, serif' }}>
            Select the type of issue you'd like to report. Each report helps us improve our community services.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {civicIssues.map((issue, idx) => (
              <div
                key={issue.id}
                onClick={() => handleIssueClick(issue)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 animate-fadeIn"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div 
                  className={`h-48 bg-gradient-to-br ${issue.color} flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                  </div>
                  <div className="text-8xl transform group-hover:scale-110 transition-transform duration-500 relative z-10">
                    {issue.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-emerald-800 group-hover:text-emerald-600 transition-colors duration-300" style={{ fontFamily: 'Georgia, serif' }}>
                    {issue.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                    {issue.description}
                  </p>
                  <div className="flex items-center text-emerald-600 font-semibold group-hover:text-emerald-700">
                    <span style={{ fontFamily: 'Charter, Georgia, serif' }}>Learn More</span>
                    <ChevronRight className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Issue Introduction View */}
      {activeView === 'issue-intro' && selectedIssue && (
        <div className="min-h-screen">
          <div 
            className="relative text-white py-24 px-6"
            style={{ background: selectedIssue.bgImage }}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}></div>
            </div>
            <div className="container mx-auto relative z-10">
              <button 
                onClick={() => setActiveView('civic-issues')}
                className="mb-8 text-white hover:text-amber-300 transition-colors duration-200 flex items-center gap-2 text-lg"
                style={{ fontFamily: 'Charter, Georgia, serif' }}
              >
                <ChevronRight className="w-5 h-5 rotate-180" /> Back to Issues
              </button>
              
              <div className="text-8xl mb-6">{selectedIssue.icon}</div>
              <h2 className="text-6xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                {selectedIssue.intro.title}
              </h2>
              <p className="text-2xl mb-12 opacity-90" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                {selectedIssue.intro.subtitle}
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {selectedIssue.intro.stats.map((stat, idx) => (
                  <div key={idx} className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6 border border-white border-opacity-30">
                    <div className="text-4xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>{stat.value}</div>
                    <div className="text-lg opacity-90" style={{ fontFamily: 'Charter, Georgia, serif' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="container mx-auto px-6 py-16">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-xl p-10 mb-12">
                <h3 className="text-3xl font-bold mb-6 text-emerald-800" style={{ fontFamily: 'Georgia, serif' }}>About This Service</h3>
                <p className="text-xl text-gray-700 leading-relaxed mb-8" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                  {selectedIssue.intro.content}
                </p>
                <button
                  onClick={handleReportClick}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-3"
                  style={{ fontFamily: 'Charter, Georgia, serif' }}
                >
                  Report This Issue <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border-2 border-emerald-200">
                  <h4 className="text-2xl font-bold mb-4 text-emerald-800" style={{ fontFamily: 'Georgia, serif' }}>What to Report</h4>
                  <ul className="space-y-3 text-gray-700" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                      <span>Detailed description of the issue</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                      <span>Exact location with landmarks</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                      <span>Clear photos if possible</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border-2 border-amber-200">
                  <h4 className="text-2xl font-bold mb-4 text-amber-800" style={{ fontFamily: 'Georgia, serif' }}>What Happens Next</h4>
                  <ul className="space-y-3 text-gray-700" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                    <li className="flex items-start gap-3">
                      <Clock className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                      <span>Issue verified within 24 hours</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                      <span>Assigned to relevant department</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                      <span>Real-time progress updates</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pending Tasks View */}
      {activeView === 'pending-tasks' && (
        <div className="container mx-auto px-6 py-12">
          <h2 className="text-5xl font-bold mb-4 text-emerald-800 text-center" style={{ fontFamily: 'Georgia, serif' }}>Pending Tasks</h2>
          <p className="text-xl text-gray-600 text-center mb-12" style={{ fontFamily: 'Charter, Georgia, serif' }}>
            Track the progress of your reported issues in real-time
          </p>

          {pendingTasks.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-8xl mb-6">📋</div>
              <h3 className="text-3xl font-bold mb-4 text-gray-600" style={{ fontFamily: 'Georgia, serif' }}>No Pending Tasks</h3>
              <p className="text-xl text-gray-500 mb-8" style={{ fontFamily: 'Charter, Georgia, serif' }}>You haven't reported any issues yet</p>
              <button
                onClick={() => setActiveView('civic-issues')}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-full font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
                style={{ fontFamily: 'Charter, Georgia, serif' }}
              >
                Report an Issue
              </button>
            </div>
          ) : (
            <div className="space-y-6 max-w-4xl mx-auto">
              {pendingTasks.map((task, idx) => (
                <div
                  key={task.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden animate-fadeIn"
                  style={{ animationDelay: `${0.1 * idx}s` }}
                >
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className={`px-4 py-2 rounded-full text-white text-sm font-semibold flex items-center gap-2 ${getStatusColor(task.status)}`}>
                            {getStatusIcon(task.status)}
                            {task.status === 'completed' ? 'Completed' : task.status === 'in-progress' ? 'In Progress' : 'Pending'}
                          </span>
                          <span className="text-gray-500 text-sm" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                            Reported on {new Date(task.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-emerald-800 mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                          {task.type}
                        </h3>
                        <p className="text-gray-700 mb-3 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                          {task.description}
                        </p>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-5 h-5 text-emerald-600" />
                          <span style={{ fontFamily: 'Charter, Georgia, serif' }}>{task.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-gray-700" style={{ fontFamily: 'Charter, Georgia, serif' }}>Progress</span>
                        <span className="font-bold text-emerald-700" style={{ fontFamily: 'Georgia, serif' }}>{task.progress}%</span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getStatusColor(task.status)} transition-all duration-1000 ease-out rounded-full`}
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 pt-2" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                        <span>Reported</span>
                        <span>Verified</span>
                        <span>In Progress</span>
                        <span>Resolved</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl transform scale-100 animate-scaleIn">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>Report Issue</h3>
                  <p className="text-emerald-100" style={{ fontFamily: 'Charter, Georgia, serif' }}>{selectedIssue?.title}</p>
                </div>
                <button
                  onClick={() => setShowReportModal(false)}
                  className="text-white hover:text-amber-300 transition-colors duration-200"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                  Issue Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-200 resize-none text-gray-800"
                  style={{ fontFamily: 'Charter, Georgia, serif' }}
                  rows="4"
                  placeholder="Describe the issue in detail..."
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                  Location *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-600 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-200 text-gray-800"
                    style={{ fontFamily: 'Charter, Georgia, serif' }}
                    placeholder="Enter exact location..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                  Upload Image (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-emerald-500 transition-colors duration-200 cursor-pointer bg-gray-50 hover:bg-emerald-50">
                  <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-600" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-500 mt-2" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setShowReportModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200"
                  style={{ fontFamily: 'Charter, Georgia, serif' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitReport}
                  disabled={!formData.description || !formData.location}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200 shadow-lg"
                  style={{ fontFamily: 'Charter, Georgia, serif' }}
                >
                  Submit Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out forwards;
        }

        * {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default CivicSmart;