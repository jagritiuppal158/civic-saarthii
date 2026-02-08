import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Search, CheckCircle, Clock, AlertCircle, MapPin, Calendar, Award } from 'lucide-react';

const TrackComplaint = ({ setActiveView, complaints = [] }) => {
  const { user } = useAuth();
  const [searchId, setSearchId] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const filteredComplaints = complaints.filter(c => 
    c.id.toLowerCase().includes(searchId.toLowerCase())
  );

  const getStatusIcon = (status) => {
    switch(status) {
      case 'resolved': return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'in-progress': return <Clock className="w-6 h-6 text-blue-600" />;
      default: return <AlertCircle className="w-6 h-6 text-amber-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'resolved': return 'from-green-500 to-green-600';
      case 'in-progress': return 'from-blue-500 to-blue-600';
      default: return 'from-amber-500 to-amber-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold mb-4 text-emerald-800 text-center" style={{ fontFamily: 'Georgia, serif' }}>
          Track Complaint
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12" style={{ fontFamily: 'Charter, Georgia, serif' }}>
          Enter your complaint ID to check status and get updates
        </p>

        {/* Search Box */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-600 w-6 h-6" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter complaint ID (e.g., CS-DEL-2026-000123)"
              className="w-full pl-14 pr-6 py-4 border-2 border-emerald-300 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-lg outline-none transition-all"
            />
          </div>
        </div>

        {/* Results */}
        {filteredComplaints.length > 0 ? (
          <div className="max-w-3xl mx-auto space-y-6">
            {filteredComplaints.map((complaint, idx) => (
              <div
                key={complaint.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer transform hover:scale-105"
                onClick={() => setSelectedComplaint(complaint)}
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div className={`bg-gradient-to-r ${getStatusColor(complaint.status)} p-6 text-white`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{complaint.id}</h3>
                      <p className="text-emerald-100">{complaint.type}</p>
                    </div>
                    {getStatusIcon(complaint.status)}
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-gray-600 text-sm">Location</p>
                        <p className="font-semibold text-gray-800">{complaint.location}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-gray-600 text-sm">Reported Date</p>
                        <p className="font-semibold text-gray-800">{new Date(complaint.date).toLocaleDateString('en-IN')}</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between mb-2">
                      <p className="text-gray-600 font-semibold">Status Progress</p>
                      <p className="text-emerald-600 font-bold">{complaint.progress}%</p>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
                      <div
                        className={`bg-gradient-to-r ${getStatusColor(complaint.status)} h-full transition-all duration-500`}
                        style={{ width: `${complaint.progress}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm">
                    <span className="font-semibold text-gray-800">Status:</span> {complaint.status.replace('-', ' ').charAt(0).toUpperCase() + complaint.status.slice(1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto text-center py-16">
            <div className="text-7xl mb-6">🔍</div>
            <h3 className="text-3xl font-bold text-gray-600 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              No Results Found
            </h3>
            <p className="text-gray-500 text-lg mb-8" style={{ fontFamily: 'Charter, Georgia, serif' }}>
              {searchId ? 'Please check your Complaint ID and try again' : 'Enter a Complaint ID to start tracking'}
            </p>
            <button
              onClick={() => setActiveView('home')}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-full font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
            >
              Back to Home
            </button>
          </div>
        )}

        {/* Detailed View Modal */}
        {selectedComplaint && (
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden animate-scaleIn">
              <div className={`bg-gradient-to-r ${getStatusColor(selectedComplaint.status)} p-8 text-white flex justify-between items-start`}>
                <div>
                  <h2 className="text-4xl font-bold mb-2">{selectedComplaint.id}</h2>
                  <p className="text-emerald-100 text-lg">{selectedComplaint.type}</p>
                </div>
                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full"
                >
                  ✕
                </button>
              </div>

              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Issue Details</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedComplaint.description}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-emerald-50 p-4 rounded-xl">
                    <p className="text-gray-600 text-sm font-semibold mb-1">Location</p>
                    <p className="text-gray-800 font-bold">{selectedComplaint.location}</p>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-xl">
                    <p className="text-gray-600 text-sm font-semibold mb-1">Reported On</p>
                    <p className="text-gray-800 font-bold">{new Date(selectedComplaint.date).toLocaleDateString('en-IN')}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Current Status</h3>
                  <div className="flex items-center gap-3 mb-4">
                    {getStatusIcon(selectedComplaint.status)}
                    <span className="text-lg font-bold text-gray-800 capitalize">
                      {selectedComplaint.status.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
                    <div
                      className={`bg-gradient-to-r ${getStatusColor(selectedComplaint.status)} h-full transition-all duration-500`}
                      style={{ width: `${selectedComplaint.progress}%` }}
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{selectedComplaint.progress}% Complete</p>
                </div>

                {selectedComplaint.authority && (
                  <div className="bg-blue-50 p-4 rounded-xl">
                    <p className="text-gray-600 text-sm font-semibold mb-1">Assigned Authority</p>
                    <p className="text-gray-800 font-bold">{selectedComplaint.authority}</p>
                  </div>
                )}

                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-xl font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackComplaint;
