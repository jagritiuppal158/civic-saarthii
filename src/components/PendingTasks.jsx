import React from 'react';
import { MapPin, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const PendingTasks = ({ pendingTasks, setActiveView }) => {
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
  );
};

export default PendingTasks;