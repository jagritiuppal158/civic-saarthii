import React from 'react';
import { ChevronRight } from 'lucide-react';

const CivicIssues = ({ civicIssues, handleIssueClick }) => {
  return (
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
  );
};

export default CivicIssues;