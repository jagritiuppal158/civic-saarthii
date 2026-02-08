import React, { useState } from 'react';
import { X, Upload, MapPin, CheckCircle } from 'lucide-react';
import AISuggestionModal from './AISuggestionModal';
import { getAIResolution } from '../utils/complaintUtils';

const ReportModal = ({ selectedIssue, formData, setFormData, setShowReportModal, handleSubmitReport }) => {
  const [showAISuggestion, setShowAISuggestion] = useState(false);
  const [generatedComplaint, setGeneratedComplaint] = useState(null);
  const [submitStep, setSubmitStep] = useState('form'); // 'form', 'success', 'ai-suggestion'

  const handleFormSubmit = () => {
    if (formData.description && formData.location) {
      // Call parent handler to create complaint
      handleSubmitReport();
      
      // Get AI resolution for the new complaint
      const aiResolution = getAIResolution(selectedIssue.id, formData.description);
      setGeneratedComplaint({
        ...formData,
        type: selectedIssue.title,
        issueId: selectedIssue.id
      });
      
      // Show success step
      setSubmitStep('success');
      
      // Auto-show AI suggestion after 2 seconds
      setTimeout(() => {
        setSubmitStep('ai-suggestion');
      }, 2000);
    }
  };

  if (submitStep === 'success') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden animate-scaleIn text-center py-12 px-8">
          <div className="text-7xl mb-6 animate-bounce">✅</div>
          <h2 className="text-4xl font-bold text-emerald-700 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Issue Reported Successfully!
          </h2>
          <p className="text-gray-600 text-lg mb-8" style={{ fontFamily: 'Charter, Georgia, serif' }}>
            Your complaint has been submitted and assigned a unique ID.
          </p>
          <p className="text-2xl font-mono font-bold text-emerald-600 mb-8 bg-emerald-50 p-4 rounded-xl">
            CS-DEL-2026-{String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}
          </p>
          <p className="text-gray-600 mb-6">Getting AI suggestions for resolution...</p>
          <div className="flex gap-2 justify-center">
            <div className="w-3 h-3 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-3 h-3 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (submitStep === 'ai-suggestion' && generatedComplaint) {
    const aiResolution = getAIResolution(generatedComplaint.issueId, generatedComplaint.description);
    
    return (
      <AISuggestionModal
        complaint={generatedComplaint}
        aiResolution={aiResolution}
        onClose={() => {
          setShowReportModal(false);
          setSubmitStep('form');
          setFormData({ description: '', location: '', image: null });
        }}
        onResolve={() => {
          // Handle self-resolution
          setShowReportModal(false);
          setSubmitStep('form');
          setFormData({ description: '', location: '', image: null });
        }}
      />
    );
  }

  // Normal form state
  return (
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

          <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4 flex gap-3">
            <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-blue-900">Get AI Suggestions</p>
              <p className="text-sm text-blue-700">After submission, you'll get AI-powered resolution steps and the option to resolve or escalate.</p>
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
              onClick={handleFormSubmit}
              disabled={!formData.description || !formData.location}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200 shadow-lg"
              style={{ fontFamily: 'Charter, Georgia, serif' }}
            >
              Submit & Get AI Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;