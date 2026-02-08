import React from 'react';
import { ArrowRight } from 'lucide-react';

const Home = ({ setActiveView }) => {
  return (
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

      {/* Authority Dashboard CTA */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Are you an Authority Officer?
          </h3>
          <p className="text-xl mb-8 text-blue-100" style={{ fontFamily: 'Charter, Georgia, serif' }}>
            Monitor complaint trends and identify problem zones with our interactive heatmap
          </p>
          <button 
            onClick={() => setActiveView('authority-heatmap')}
            className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            style={{ fontFamily: 'Charter, Georgia, serif' }}
          >
            View Authority Dashboard 🗺️
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;