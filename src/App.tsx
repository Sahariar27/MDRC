/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Navigation } from './components/Navigation';
import { HeroIntro } from './components/HeroIntro';
import { ImageSlider } from './components/ImageSlider';
import { QuickAccess } from './components/QuickAccess';
import { LatestNews } from './components/LatestNews';
import { Footer } from './components/Footer';

import { CoordinatorView } from './components/views/CoordinatorView';
import { FacultyView } from './components/views/FacultyView';
import { GrievanceView } from './components/views/GrievanceView';
import { LibraryView } from './components/views/LibraryView';
import { PaymentPortalView } from './components/views/PaymentPortalView';
import { DepartmentsView } from './components/views/DepartmentsView';
import { SyllabusView } from './components/views/SyllabusView';
import { AcademicsView } from './components/views/AcademicsView';
import { GeneralPageView } from './components/views/GeneralPageView';
import { AdminCMS } from './components/admin/AdminCMS';

const AppContent: React.FC = () => {
  const { activeView, setActiveView, siteConfig } = useData();

  useEffect(() => {
    const handleUrlRoute = () => {
      const path = window.location.pathname;
      const searchParams = new URLSearchParams(window.location.search);
      const viewParam = searchParams.get('view');
      const hash = window.location.hash;

      if (viewParam === 'admin' || path === '/admin' || path === '/admin/' || path.startsWith('/admin') || hash === '#admin') {
        setActiveView('admin');
      }
    };
    handleUrlRoute();
    window.addEventListener('popstate', handleUrlRoute);
    return () => window.removeEventListener('popstate', handleUrlRoute);
  }, [setActiveView]);

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-blue-600/30 selection:text-blue-200 relative overflow-x-hidden font-sans">
      {/* Subtle Ambient Lighting (No particles, no neon, no 3D) */}
      <div 
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-600/[0.04] blur-[120px] rounded-full pointer-events-none -z-10" 
        aria-hidden="true" 
      />
      <div 
        className="fixed top-1/3 right-0 w-[400px] h-[300px] bg-emerald-500/[0.02] blur-[100px] rounded-full pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      {/* Top Navigation */}
      <Navigation />

      {/* Main Content Area based on Active View */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            {/* SECTION 1, 2, 3: MDRC INTRO, UNIVERSITY DETAILS, ABOUT MDRC */}
            {siteConfig.sections?.showHeroIntro !== false && <HeroIntro />}

            {/* SECTION 4: IMAGE SLIDER (IMG 01 - IMG 05) */}
            {siteConfig.sections?.showSlider !== false && <ImageSlider />}

            {/* SECTION 5: QUICK ACCESS (ONLY 7 ITEMS) */}
            {siteConfig.sections?.showQuickAccess !== false && <QuickAccess />}

            {/* SECTION 6: LATEST NEWS (01, 02, 03... SERIAL-WISE) */}
            {siteConfig.sections?.showLatestNews !== false && <LatestNews />}
          </>
        )}

        {activeView === 'coordinator' && <CoordinatorView />}
        {activeView === 'faculty' && <FacultyView />}
        {activeView === 'grievances' && <GrievanceView />}
        {activeView === 'library' && <LibraryView />}
        {activeView === 'payment-portal' && <PaymentPortalView />}
        {activeView === 'departments' && <DepartmentsView />}
        {activeView === 'syllabus' && <SyllabusView />}
        {activeView === 'academics' && <AcademicsView />}
        {activeView === 'research' && <GeneralPageView viewType="research" />}
        {activeView === 'admissions' && <GeneralPageView viewType="admissions" />}
        {activeView === 'downloads' && <GeneralPageView viewType="downloads" />}
        {activeView === 'gallery' && <GeneralPageView viewType="gallery" />}
        {activeView === 'contact' && <GeneralPageView viewType="contact" />}
        {activeView === 'admin' && <AdminCMS />}
      </main>

      {/* SECTION 24: FOOTER */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
