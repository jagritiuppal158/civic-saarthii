import React, { useState, useRef } from 'react';
import { X, Upload, MapPin, CheckCircle, Image as ImageIcon } from 'lucide-react';
import AISuggestionModal from './AISuggestionModal';
import { getAISuggestion } from '../utils/geminiService';

const ReportModal = ({
  selectedIssue,
  formData,
  setFormData,
  setShowReportModal,
  handleSubmitReport,
}) => {
  const [submitStep, setSubmitStep] = useState('form'); // 'form' | 'success' | 'ai-suggestion'

  // Fix 5: single source of truth for the complaint ID
  const [submittedId, setSubmittedId] = useState('');

  // Fix 7: store the resolved AI result (may arrive before or after the 2-s delay)
  const [aiResolution, setAiResolution] = useState(null);

  // Fix 9: image file ref
  const fileInputRef = useRef(null);

  // ---------------------------------------------------------------
  // Form submission: call parent → get real ID → fire Gemini async
  // ---------------------------------------------------------------
  const handleFormSubmit = async () => {
    if (!formData.description || !formData.location) return;

    // Fix 5: handleSubmitReport() now returns the generated ID
    const complaintId = handleSubmitReport();
    if (!complaintId) return;

    setSubmittedId(complaintId);
    setSubmitStep('success');

    // Fix 7: run both the Gemini call AND a minimum 2-second display delay in parallel
    const [resolution] = await Promise.all([
      getAISuggestion(selectedIssue.id, formData.description),
      new Promise((resolve) => setTimeout(resolve, 2000)),
    ]);

    setAiResolution(resolution);
    setSubmitStep('ai-suggestion');
  };

  // ---------------------------------------------------------------
  // Fix 9: Real image file handler
  // ---------------------------------------------------------------
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setFormData((prev) => ({
        ...prev,
        image: file,
        imagePreview: ev.target.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  // ---------------------------------------------------------------
  // Render: Success screen (shown for ≥ 2 s while Gemini responds)
  // ---------------------------------------------------------------
  if (submitStep === 'success') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden text-center py-12 px-8">
          <div className="text-7xl mb-6 animate-bounce">✅</div>
          <h2 className="text-4xl font-bold text-emerald-700 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Issue Reported Successfully!
          </h2>
          <p className="text-gray-600 text-lg mb-4" style={{ fontFamily: 'Charter, Georgia, serif' }}>
            Your complaint has been submitted and assigned a unique ID.
          </p>
          {/* Fix 5: show the REAL ID returned from App.jsx — no Math.random() */}
          <p className="text-xl font-mono font-bold text-emerald-600 mb-8 bg-emerald-50 p-4 rounded-xl border-2 border-emerald-200">
            {submittedId}
          </p>
          <p className="text-gray-500 mb-6">Getting AI suggestions for resolution…</p>
          <div className="flex gap-2 justify-center">
            {[0, 0.2, 0.4].map((delay, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-emerald-600 rounded-full animate-bounce"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------
  // Render: AI suggestion modal
  // ---------------------------------------------------------------
  if (submitStep === 'ai-suggestion' && aiResolution) {
    return (
      <AISuggestionModal
        complaint={{
          id: submittedId,
          type: selectedIssue?.title,
          description: formData.description || '',
          location: formData.location || '',
          issueId: selectedIssue?.id,
          date: new Date().toISOString(),
        }}
        aiResolution={aiResolution}
        onClose={() => {
          setShowReportModal(false);
          setSubmitStep('form');
        }}
        onResolve={() => {
          setShowReportModal(false);
          setSubmitStep('form');
        }}
      />
    );
  }

  // ---------------------------------------------------------------
  // Render: Normal form
  // ---------------------------------------------------------------
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl transform scale-100 animate-scaleIn max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 rounded-t-3xl sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                Report Issue
              </h3>
              <p className="text-emerald-100" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                {selectedIssue?.title}
              </p>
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
          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-3 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
              Issue Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-200 resize-none text-gray-800"
              style={{ fontFamily: 'Charter, Georgia, serif' }}
              rows="4"
              placeholder="Describe the issue in detail…"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 font-semibold mb-3 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
              Location *
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-600 w-5 h-5" />
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-200 text-gray-800"
                style={{ fontFamily: 'Charter, Georgia, serif' }}
                placeholder="Enter exact location (e.g. MG Road, Delhi)"
              />
            </div>
          </div>

          {/* Fix 9: Real image upload with preview */}
          <div>
            <label className="block text-gray-700 font-semibold mb-3 text-lg" style={{ fontFamily: 'Charter, Georgia, serif' }}>
              Upload Image (Optional)
            </label>
            {/* Hidden native file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            {/* Click-to-upload zone */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-emerald-500 transition-colors duration-200 cursor-pointer bg-gray-50 hover:bg-emerald-50"
            >
              {formData.imagePreview ? (
                <div className="flex flex-col items-center gap-3">
                  <img
                    src={formData.imagePreview}
                    alt="Selected preview"
                    className="max-h-40 rounded-lg object-contain shadow"
                  />
                  <p className="text-emerald-600 text-sm font-semibold">
                    {formData.image?.name} — click to change
                  </p>
                </div>
              ) : (
                <>
                  <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-600" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-500 mt-2">PNG, JPG up to 10 MB</p>
                </>
              )}
            </div>
          </div>

          {/* AI info banner */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4 flex gap-3">
            <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-blue-900">Get AI Suggestions</p>
              <p className="text-sm text-blue-700">
                After submission, you'll get AI-powered resolution steps and the option to resolve or escalate.
              </p>
            </div>
          </div>

          {/* Action buttons */}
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
              Submit &amp; Get AI Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;