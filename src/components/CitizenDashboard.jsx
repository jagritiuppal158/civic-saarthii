import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Zap, Award, History, AlertCircle, ChevronRight } from 'lucide-react';
import { getBadges } from '../utils/complaintUtils';

const CitizenDashboard = ({ setActiveView, complaints = [] }) => {
  const { user, logout, addEcoPoints } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [redeemedItem, setRedeemedItem] = useState(null);

  const badges = getBadges(user?.ecoPoints || 0);
  const recentComplaints = complaints.slice(0, 3);

  const handleLogout = () => {
    logout();
    setActiveView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 via-green-600 to-teal-700 text-white">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                Welcome, {user?.name}!
              </h1>
              <p className="text-emerald-100 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                📍 {user?.location}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl font-bold transition-all duration-200"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {['overview', 'complaints', 'eco-points', 'badges'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab.replace('-', ' ').toUpperCase()}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-emerald-600">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-600 font-semibold text-lg">Total Complaints</h3>
                  <AlertCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <p className="text-5xl font-bold text-emerald-700">{complaints.length}</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-600 font-semibold text-lg">Resolved Issues</h3>
                  <AlertCircle className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-5xl font-bold text-blue-700">
                  {complaints.filter(c => c.status === 'resolved').length}
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-amber-600">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-600 font-semibold text-lg">Eco Points</h3>
                  <Zap className="w-8 h-8 text-amber-600" />
                </div>
                <p className="text-5xl font-bold text-amber-700">{user?.ecoPoints || 0}</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
                Quick Actions
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={() => setActiveView('civic-issues')}
                  className="p-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 flex items-center justify-between group"
                >
                  <span className="font-bold text-lg">Report New Issue</span>
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </button>
                <button
                  onClick={() => setActiveView('track-complaint')}
                  className="p-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 flex items-center justify-between group"
                >
                  <span className="font-bold text-lg">Track Complaint</span>
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>

            {/* Recent Complaints */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
                Recent Complaints
              </h3>
              {recentComplaints.length > 0 ? (
                <div className="space-y-4">
                  {recentComplaints.map((complaint) => (
                    <div key={complaint.id} className="border-l-4 border-emerald-500 pl-6 py-4 hover:bg-emerald-50 rounded-r-lg transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-800">{complaint.id}</h4>
                        <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                          {complaint.status}
                        </span>
                      </div>
                      <p className="text-gray-600">{complaint.type}</p>
                      <p className="text-sm text-gray-500 mt-2">{complaint.location}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No complaints yet. Start reporting!</p>
              )}
            </div>
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
              All Your Complaints
            </h3>
            {complaints.length > 0 ? (
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <div
                    key={complaint.id}
                    className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg text-gray-800">{complaint.id}</h4>
                        <p className="text-emerald-600 font-semibold">{complaint.type}</p>
                        <p className="text-gray-600 mt-2">{complaint.description}</p>
                        <p className="text-sm text-gray-500 mt-2">📍 {complaint.location}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-sm font-bold px-4 py-2 rounded-full ${
                          complaint.status === 'resolved' ? 'bg-green-100 text-green-700' :
                          complaint.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {complaint.status}
                        </span>
                        <div className="mt-3">
                          <div className="w-32 bg-gray-300 rounded-full h-2">
                            <div
                              className="bg-emerald-600 h-2 rounded-full"
                              style={{ width: `${complaint.progress}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{complaint.progress}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-12">No complaints yet</p>
            )}
          </div>
        )}

        {/* Eco Points Tab */}
        {activeTab === 'eco-points' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl shadow-lg p-8">
              <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                Your Eco Points Balance
              </h3>
              <p className="text-6xl font-bold">{user?.ecoPoints || 0}</p>
              <p className="text-amber-100 mt-4 text-lg">Keep contributing to earn more points!</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
                Redeem Your Points
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { item: 'Community Certificate', points: 50, icon: '🎖️' },
                  { item: 'Eco Merchandise', points: 100, icon: '👕' },
                  { item: 'Tree Planting Sponsorship', points: 150, icon: '🌳' }
                ].map((reward, idx) => (
                  <div key={idx} className="border-2 border-emerald-300 rounded-xl p-6 text-center hover:shadow-lg transition-all">
                    <p className="text-5xl mb-3">{reward.icon}</p>
                    <h4 className="font-bold text-gray-800 mb-2">{reward.item}</h4>
                    <p className="text-amber-600 font-bold text-lg mb-4">{reward.points} points</p>
                    {redeemedItem === reward.item ? (
                      <p className="text-emerald-600 font-bold text-sm py-2">
                        ✅ Redemption requested!
                      </p>
                    ) : (
                      <button
                        onClick={() => setRedeemedItem(reward.item)}
                        disabled={!user || user.ecoPoints < reward.points}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 text-white font-bold py-2 rounded-lg transition-all"
                      >
                        {(!user || user.ecoPoints < reward.points) ? 'Not Enough' : 'Redeem'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Badges Tab */}
        {activeTab === 'badges' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
              Your Achievements
            </h3>
            {badges.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6">
                {badges.map((badge, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl p-8 text-center border-2 border-amber-300"
                  >
                    <p className="text-7xl mb-4">{badge.icon}</p>
                    <h4 className="font-bold text-2xl text-gray-800">{badge.name}</h4>
                    <p className="text-gray-600 mt-2">Achievement Unlocked! 🎉</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-3xl mb-4">🏆</p>
                <p className="text-gray-600 text-lg">Start reporting issues to unlock badges!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CitizenDashboard;
