import React from 'react';
import { officialUniversityForms } from '../../data/initialData';

export const FormsSection: React.FC = () => {
  const generalForms = officialUniversityForms.filter(f => f.category === 'General Forms');
  const libraryForms = officialUniversityForms.filter(f => f.category === 'Library Forms');
  const hostelForms = officialUniversityForms.filter(f => f.category === 'Hostel Form');
  const idCardForms = officialUniversityForms.filter(f => f.category === 'ID Card Form');

  const renderBulletItem = (item: { id: string; title: string; url: string }) => (
    <li key={item.id} className="flex items-start gap-3.5 group">
      <span className="text-slate-400 group-hover:text-blue-400 text-base sm:text-lg select-none leading-relaxed">
        •
      </span>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-base sm:text-lg text-white hover:text-blue-300 underline underline-offset-4 decoration-white/60 hover:decoration-blue-300 transition-colors leading-relaxed"
      >
        {item.title}
      </a>
    </li>
  );

  return (
    <div className="space-y-8 py-2" id="mdrc-forms-section">
      {/* General Forms */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight border-b border-white/[0.08] pb-2">
          General Forms
        </h2>
        <ul className="space-y-3.5 pl-1">
          {generalForms.map(item => renderBulletItem(item))}
        </ul>
      </div>

      {/* Library Forms */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight border-b border-white/[0.08] pb-2">
          Library Forms
        </h2>
        <ul className="space-y-3.5 pl-1">
          {libraryForms.map(item => renderBulletItem(item))}
        </ul>
      </div>

      {/* Hostel Form */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight border-b border-white/[0.08] pb-2">
          Hostel Form
        </h2>
        <ul className="space-y-3.5 pl-1">
          {hostelForms.map(item => renderBulletItem(item))}
        </ul>
      </div>

      {/* ID Card Form */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight border-b border-white/[0.08] pb-2">
          ID Card Form
        </h2>
        <ul className="space-y-3.5 pl-1">
          {idCardForms.map(item => renderBulletItem(item))}
        </ul>
      </div>
    </div>
  );
};
