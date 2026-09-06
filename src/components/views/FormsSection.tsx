import React, { useState } from 'react';
import { 
  FileText, 
  ExternalLink, 
  Download, 
  Search, 
  CheckCircle2, 
  Library, 
  Building, 
  CreditCard,
  FileCheck,
  Filter
} from 'lucide-react';
import { officialUniversityForms } from '../../data/initialData';
import { OfficialFormItem } from '../../types';

interface FormsSectionProps {
  onBackToHome?: () => void;
}

export const FormsSection: React.FC<FormsSectionProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Forms', count: officialUniversityForms.length },
    { id: 'General Forms', label: 'General Forms', count: 7 },
    { id: 'Library Forms', label: 'Library Forms', count: 3 },
    { id: 'Hostel Form', label: 'Hostel Form', count: 1 },
    { id: 'ID Card Form', label: 'ID Card Form', count: 1 },
  ];

  const filteredForms = officialUniversityForms.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.url.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Group forms by category for structured display when 'all' is selected and no search
  const generalForms = officialUniversityForms.filter(f => f.category === 'General Forms');
  const libraryForms = officialUniversityForms.filter(f => f.category === 'Library Forms');
  const hostelForms = officialUniversityForms.filter(f => f.category === 'Hostel Form');
  const idCardForms = officialUniversityForms.filter(f => f.category === 'ID Card Form');

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'General Forms':
        return <FileCheck className="w-4 h-4 text-blue-400" />;
      case 'Library Forms':
        return <Library className="w-4 h-4 text-cyan-400" />;
      case 'Hostel Form':
        return <Building className="w-4 h-4 text-emerald-400" />;
      case 'ID Card Form':
        return <CreditCard className="w-4 h-4 text-purple-400" />;
      default:
        return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  const renderFormItem = (item: OfficialFormItem, indexOrBullet: string | number) => {
    return (
      <div 
        key={item.id}
        id={`form-${item.id}`}
        className="group p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-white/[0.08] hover:border-blue-500/30 transition-all shadow-md hover:shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-7 h-7 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center font-mono text-xs font-bold text-slate-300 flex-shrink-0 mt-0.5 group-hover:bg-blue-600/20 group-hover:text-blue-300 group-hover:border-blue-500/30 transition-colors">
            {indexOrBullet}
          </div>
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {/* Text and link set inside the text so whenever clicked they are redirected */}
              <a 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-semibold text-white hover:text-blue-400 underline decoration-blue-500/30 hover:decoration-blue-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer leading-snug"
                title={`Open ${item.title}`}
              >
                <span>{item.title}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                item.fileType === 'google-form' 
                  ? 'bg-purple-500/15 text-purple-300 border border-purple-500/20' 
                  : 'bg-blue-500/15 text-blue-300 border border-blue-500/20'
              }`}>
                {item.fileType === 'google-form' ? 'Online Form' : 'PDF Document'}
              </span>
            </div>

            {item.description && (
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </p>
            )}

            <div className="pt-0.5">
              <a 
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-slate-400 hover:text-blue-300 transition-colors truncate block max-w-lg hover:underline"
              >
                {item.url}
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:self-center flex-shrink-0 pt-2 sm:pt-0 border-t border-white/[0.05] sm:border-0">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 hover:border-transparent text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span>{item.fileType === 'google-form' ? 'Open Form' : 'Download PDF'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8" id="mdrc-forms-section">
      {/* Search & Filter Header */}
      <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] backdrop-blur-md shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Filter Official Forms
            </span>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search forms by name..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.05]">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {cat.id !== 'all' && getCategoryIcon(cat.id)}
              <span>{cat.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                selectedCategory === cat.id ? 'bg-blue-700 text-blue-100' : 'bg-white/10 text-slate-400'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* When filtering or searching, show flat list */}
      {(selectedCategory !== 'all' || searchQuery.trim() !== '') ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>Results ({filteredForms.length})</span>
            </h3>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-blue-400 hover:underline"
              >
                Clear search
              </button>
            )}
          </div>

          {filteredForms.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-slate-900/30 border border-white/[0.06] text-slate-400 text-xs">
              No official forms matched your criteria.
            </div>
          ) : (
            filteredForms.map((item, idx) => renderFormItem(item, item.serial ?? (idx + 1)))
          )}
        </div>
      ) : (
        /* Structured View with the 4 Exact Headings */
        <div className="space-y-8">
          {/* 1. GENERAL FORMS */}
          <div className="space-y-3" id="general-forms">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/[0.08]">
              <span className="w-2 h-4 bg-blue-500 rounded-full"></span>
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-bold text-white tracking-tight">
                  General Forms
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/20 text-blue-300 ml-auto">
                7 Forms
              </span>
            </div>
            <div className="space-y-3">
              {generalForms.map((item, idx) => renderFormItem(item, idx + 1))}
            </div>
          </div>

          {/* 2. LIBRARY FORMS */}
          <div className="space-y-3" id="library-forms">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/[0.08]">
              <span className="w-2 h-4 bg-cyan-500 rounded-full"></span>
              <div className="flex items-center gap-2">
                <Library className="w-5 h-5 text-cyan-400" />
                <h2 className="text-lg font-bold text-white tracking-tight">
                  Library Forms
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 ml-auto">
                3 Forms
              </span>
            </div>
            <div className="space-y-3">
              {libraryForms.map((item, idx) => renderFormItem(item, idx + 1))}
            </div>
          </div>

          {/* 3. HOSTEL FORM */}
          <div className="space-y-3" id="hostel-form">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/[0.08]">
              <span className="w-2 h-4 bg-emerald-500 rounded-full"></span>
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-emerald-400" />
                <h2 className="text-lg font-bold text-white tracking-tight">
                  Hostel Form
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 ml-auto">
                1 Form
              </span>
            </div>
            <div className="space-y-3">
              {hostelForms.map(item => renderFormItem(item, "•"))}
            </div>
          </div>

          {/* 4. ID CARD FORM */}
          <div className="space-y-3" id="id-card-form">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/[0.08]">
              <span className="w-2 h-4 bg-purple-500 rounded-full"></span>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-bold text-white tracking-tight">
                  ID Card Form
                </h2>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-300 ml-auto">
                1 Form
              </span>
            </div>
            <div className="space-y-3">
              {idCardForms.map(item => renderFormItem(item, "•"))}
            </div>
          </div>
        </div>
      )}

      {/* Submission Guidance Box */}
      <div className="p-5 rounded-2xl bg-blue-950/20 border border-blue-500/20 flex items-start gap-3.5">
        <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p className="font-semibold text-white">Instructions for Form Submission:</p>
          <p className="text-slate-400 text-xs">
            1. Download the prescribed format or open the online form by clicking on the form title or download button.
          </p>
          <p className="text-slate-400 text-xs">
            2. Hardcopy forms must be filled legibly and submitted to the Centre Administrative Office or respective branch with required enclosures.
          </p>
          <p className="text-slate-400 text-xs">
            3. For duplicate documents, attach the requisite fee payment receipt generated from the university payment portal.
          </p>
        </div>
      </div>
    </div>
  );
};
