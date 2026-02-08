import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, AlertCircle, Zap, Mail, Phone, ArrowRight, Copy } from 'lucide-react';

const AISuggestionModal = ({ complaint, aiResolution, onClose, onResolve, setActiveView }) => {
  const { user, addEcoPoints } = useAuth();
  const [showEscalation, setShowEscalation] = useState(false);
  const [emailDraft, setEmailDraft] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSelfResolve = () => {
    if (aiResolution.canResolve) {
      // Simulate resolution steps completion
      addEcoPoints(aiResolution.ecoPointsReward);
      
      // Show celebration animation
      const confetti = document.createElement('div');
      confetti.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        font-size: 3rem;
        pointer-events: none;
        z-index: 9999;
      `;
      confetti.textContent = '✨ +' + aiResolution.ecoPointsReward + ' Eco Points!';
      document.body.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 2000);
      
      alert(`✅ Great! You've earned ${aiResolution.ecoPointsReward} Eco Points!`);
      onClose();
    }
  };

  const generateEscalationEmail = () => {
    const draft = `
Subject: URGENT - Complaint Escalation: ${complaint.id}

Dear Authority Officer,

I am writing to escalate a civic issue that requires immediate attention.

**Complaint Details:**
- Complaint ID: ${complaint.id}
- Issue Type: ${complaint.type}
- Location: ${complaint.location}
- Description: ${complaint.description}
- Reported Date: ${new Date(complaint.date).toLocaleDateString('en-IN')}
- Citizen Name: ${user?.name || 'Citizen'}
- Contact: ${user?.phone || 'Not provided'}

**Current Status:** Requires Escalation & Authority Intervention

The citizen has attempted self-resolution but requires professional intervention. Please prioritize this complaint and contact the citizen at ${user?.phone || 'contact provided'}.

Thank you for your urgent attention to this matter.

Best regards,
${user?.name || 'Citizen'}
`;
    return draft;
  };

  const handleEscalate = () => {
    const draft = generateEscalationEmail();
    setEmailDraft(draft);
    setShowEscalation(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(emailDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (showEscalation) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden animate-scaleIn">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 p-8 text-white">
            <h2 className="text-3xl font-bold mb-2">Escalate Issue</h2>
            <p className="text-red-100">Auto-generated email draft for authority</p>
          </div>

          <div className="p-8 space-y-6">
            <div className="bg-blue-50 p-6 rounded-xl">
              <p className="text-gray-600 font-semibold mb-4 text-sm">EMAIL DRAFT (Ready to send)</p>
              <div className="bg-white border-2 border-blue-300 rounded-lg p-4 font-mono text-sm text-gray-700 max-h-80 overflow-y-auto whitespace-pre-wrap">
                {emailDraft}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={copyToClipboard}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all"
              >
                <Copy className="w-5 h-5" />
                {copied ? 'Copied!' : 'Copy Draft'}
              </button>
              <a
                href={`mailto:authority@example.com?subject=URGENT - Complaint Escalation: ${complaint.id}&body=${encodeURIComponent(emailDraft)}`}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all"
              >
                <Mail className="w-5 h-5" />
                Send via Email
              </a>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowEscalation(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded-xl transition-all"
              >
                Back
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-3 rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden animate-scaleIn">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
          <h2 className="text-3xl font-bold mb-2">🤖 AI Analysis</h2>
          <p className="text-purple-100">Smart suggestions for your issue</p>
        </div>

        <div className="p-8 space-y-6">
          {/* AI Analysis Summary */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-purple-50 p-4 rounded-xl text-center">
              <p className="text-gray-600 text-sm font-semibold mb-1">Category</p>
              <p className="text-2xl font-bold text-purple-700">{aiResolution.category}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-xl text-center">
              <p className="text-gray-600 text-sm font-semibold mb-1">Urgency</p>
              <p className="text-2xl font-bold text-orange-700">{aiResolution.urgency}</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl text-center">
              <p className="text-gray-600 text-sm font-semibold mb-1">Self-Resolvable</p>
              <p className="text-2xl font-bold text-emerald-700">
                {aiResolution.canResolve ? '✅ Yes' : '❌ No'}
              </p>
            </div>
          </div>

          {/* Resolution Steps */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
              Suggested Resolution Steps
            </h3>
            <ol className="space-y-3">
              {aiResolution.steps.map((step, idx) => (
                <li key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all">
                  <span className="min-w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700 pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Eco Points Reward */}
          {aiResolution.ecoPointsReward > 0 && (
            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 p-6 rounded-xl border-2 border-amber-400">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-8 h-8 text-amber-600" />
                <h4 className="text-xl font-bold text-amber-900">Earn Eco Points!</h4>
              </div>
              <p className="text-amber-800">
                Complete these steps to earn <span className="font-bold text-2xl">{aiResolution.ecoPointsReward}</span> Eco Points
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            {aiResolution.canResolve ? (
              <>
                <button
                  onClick={handleSelfResolve}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3 rounded-xl transition-all"
                >
                  <CheckCircle className="w-5 h-5" />
                  Mark as Self-Resolved
                </button>
                <button
                  onClick={handleEscalate}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-bold py-3 rounded-xl transition-all"
                >
                  <AlertCircle className="w-5 h-5" />
                  Escalate Instead
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleEscalate}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 rounded-xl transition-all"
                >
                  <Mail className="w-5 h-5" />
                  Escalate to Authority
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded-xl transition-all"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISuggestionModal;
