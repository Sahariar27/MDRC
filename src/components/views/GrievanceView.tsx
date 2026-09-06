import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, ShieldCheck, CheckCircle2, AlertCircle, Upload, Send } from 'lucide-react';

export const GrievanceView: React.FC = () => {
  const { submitGrievance, setActiveView } = useData();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    category: 'Academic & Curriculum',
    subject: '',
    message: '',
    attachmentName: ''
  });

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'Academic & Curriculum',
    'Laboratory Facility & Equipment',
    'Examination & Evaluation',
    'Library & E-Resources Access',
    'Fee & Payment Discrepancies',
    'General Campus Infrastructure',
    'Other Institutional Matters'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.name.trim()) {
      setError('Please provide your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please provide a valid official or personal email.');
      return;
    }
    if (!formData.contact.trim()) {
      setError('Please provide an active contact phone number.');
      return;
    }
    if (!formData.subject.trim()) {
      setError('Please enter a brief subject.');
      return;
    }
    if (!formData.message.trim() || formData.message.length < 15) {
      setError('Please provide a detailed description of your grievance (minimum 15 characters).');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const ref = submitGrievance({
        name: formData.name,
        email: formData.email,
        contact: formData.contact,
        category: formData.category,
        subject: formData.subject,
        message: formData.message,
        attachmentName: formData.attachmentName || undefined
      });

      setSubmittedRef(ref);
      setIsSubmitting(false);
    }, 600);
  };

  const handleSimulatedFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({
        ...prev,
        attachmentName: e.target.files![0].name
      }));
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Back Button */}
      <button
        onClick={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">
            Institutional Redressal Cell
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
          <span className="text-xs text-slate-400 font-medium">Confidential & Encrypted</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
          Grievances Redressal Form
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
          Students, scholars, and faculty may submit grievances, concerns, or representations regarding MDRC facilities, academic schedules, or services.
        </p>
      </div>

      {submittedRef ? (
        /* Submission Confirmation */
        <div className="p-8 rounded-3xl bg-slate-900/60 border border-emerald-500/30 backdrop-blur-xl shadow-2xl text-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Grievance Lodged Successfully
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Your submission has been securely recorded and routed to the Coordinator and Grievance Committee.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 inline-block text-left max-w-md w-full">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
              Reference Tracking Identification:
            </span>
            <span className="font-mono text-base sm:text-lg font-bold text-emerald-300 select-all block mt-1">
              {submittedRef}
            </span>
            <p className="text-[11px] text-slate-400 mt-2">
              Please quote this reference number in all subsequent communications.
            </p>
          </div>

          <div className="pt-4 flex items-center justify-center gap-3">
            <button
              onClick={() => {
                setSubmittedRef(null);
                setFormData({
                  name: '',
                  email: '',
                  contact: '',
                  category: 'Academic & Curriculum',
                  subject: '',
                  message: '',
                  attachmentName: ''
                });
              }}
              className="px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white transition-all cursor-pointer"
            >
              Submit Another Grievance
            </button>
            <button
              onClick={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-2.5 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 border border-blue-500/40 text-xs font-semibold text-blue-200 transition-all cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      ) : (
        /* Form Card */
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 rounded-3xl bg-slate-900/40 border border-white/[0.08] backdrop-blur-xl shadow-2xl space-y-6"
        >
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label htmlFor="gr-name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Full Name <span className="text-rose-400">*</span>
              </label>
              <input
                id="gr-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Temsula Jamir"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="gr-email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Email Address <span className="text-rose-400">*</span>
              </label>
              <input
                id="gr-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="name@nagalanduniversity.ac.in"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Contact */}
            <div>
              <label htmlFor="gr-contact" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Contact Phone <span className="text-rose-400">*</span>
              </label>
              <input
                id="gr-contact"
                type="tel"
                required
                value={formData.contact}
                onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
                placeholder="+91 98620 00000"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="gr-category" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                id="gr-category"
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              >
                {categories.map(c => (
                  <option key={c} value={c} className="bg-slate-900 text-slate-100">{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="gr-subject" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Subject <span className="text-rose-400">*</span>
            </label>
            <input
              id="gr-subject"
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
              placeholder="Brief summary of grievance"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Grievance / Message */}
          <div>
            <label htmlFor="gr-message" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Grievance Details / Message <span className="text-rose-400">*</span>
            </label>
            <textarea
              id="gr-message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Provide specific dates, departments, or details regarding the grievance..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-y"
            ></textarea>
          </div>

          {/* Attachment (if required) */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Supporting Document / Attachment (Optional)
            </label>
            <div className="flex items-center gap-3">
              <label 
                htmlFor="file-upload" 
                className="cursor-pointer px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-slate-200 flex items-center gap-2 transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-blue-400" />
                <span>Choose File (PDF, DOCX, JPG)</span>
              </label>
              <input
                id="file-upload"
                type="file"
                onChange={handleSimulatedFileUpload}
                className="hidden"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              />
              <span className="text-xs text-slate-400 truncate">
                {formData.attachmentName || 'No document selected'}
              </span>
            </div>
          </div>

          {/* Privacy statement & submit */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Information will be handled with institutional confidentiality.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Submitting...' : 'Submit Grievance'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
