import React from 'react';
import { ChevronRight, ArrowRight, CheckCircle, Clock } from 'lucide-react';

const IssueIntro = ({ selectedIssue, setActiveView, handleReportClick }) => {
  return (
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
  );
};

export default IssueIntro;