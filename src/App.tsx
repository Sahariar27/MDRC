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
import { SocialLinksSection } from './components/SocialLinksSection';
import { Footer } from './components/Footer';

import { CoordinatorView } from './components/views/CoordinatorView';
import { FacultyView } from './components/views/FacultyView';
import { GrievanceView } from './components/views/GrievanceView';
import { LibraryView } from './components/views/LibraryView';
import { PaymentPortalView } from './components/views/PaymentPortalView';
import { DepartmentsView } from './components/views/DepartmentsView';
import { SyllabusView } from './components/views/SyllabusView';
import { AcademicsView } from './components/views/AcademicsView';
import { UndergraduateView } from './components/views/UndergraduateView';
import { AboutMDRCView } from './components/views/AboutMDRCView';
import { VisionMissionView } from './components/views/VisionMissionView';
import { ContactView } from './components/views/ContactView';
import { NewsNoticeView } from './components/views/NewsNoticeView';
import { AcademicCalendarView } from './components/views/AcademicCalendarView';
import { ProspectusView } from './components/views/ProspectusView';
import { AdmissionGuidelinesView } from './components/views/AdmissionGuidelinesView';
import { SeatMatrixView } from './components/views/SeatMatrixView';
import { FeeStructureView } from './components/views/FeeStructureView';
import { HowToApplyView } from './components/views/HowToApplyView';
import { PrivacyPolicyView } from './components/views/PrivacyPolicyView';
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
    <div className="min-h-screen flex flex-col bg-[#06090e] text-slate-100 selection:bg-blue-600/30 selection:text-blue-200 relative overflow-x-hidden font-sans">
      {/* Background Blueprint Grid Layer */}
      <div 
        className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none -z-10" 
        aria-hidden="true" 
      />
      
      {/* Subtle ambient light glows */}
      <div 
        className="fixed top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -z-10" 
        aria-hidden="true" 
      />
      <div 
        className="fixed top-1/3 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-10" 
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

            {/* SECTION 7: OFFICIAL SOCIAL CHANNELS */}
            {siteConfig.sections?.showSocialLinks !== false && <SocialLinksSection />}
          </>
        )}

        {activeView === 'about' && <AboutMDRCView />}
        {activeView === 'vision' && <VisionMissionView />}
        {activeView === 'coordinator' && <CoordinatorView />}
        {activeView === 'faculty' && <FacultyView />}
        {activeView === 'grievances' && <GrievanceView />}
        {activeView === 'library' && <LibraryView />}
        {activeView === 'payment-portal' && <PaymentPortalView />}
        {activeView === 'departments' && <DepartmentsView />}
        {activeView === 'syllabus' && <SyllabusView />}
        {activeView === 'undergraduate' && <UndergraduateView />}
        {activeView === 'academics' && <AcademicsView />}
        {activeView === 'contact' && <ContactView mode="contact" />}
        {activeView === 'location' && <ContactView mode="location" />}
        {activeView === 'important-contacts' && <ContactView mode="important-contacts" />}
        {(activeView === 'news' || activeView === 'notices') && <NewsNoticeView />}
        {activeView === 'academic-calendar' && <AcademicCalendarView />}
        {activeView === 'prospectus' && <ProspectusView />}
        
        {/* Dedicated Admissions Views */}
        {(activeView === 'admission-guidelines' || activeView === 'admissions') && <AdmissionGuidelinesView />}
        {activeView === 'seat-matrix' && <SeatMatrixView />}
        {activeView === 'fee-structure' && <FeeStructureView />}
        {activeView === 'how-to-apply' && <HowToApplyView />}
        {activeView === 'privacy-policy' && <PrivacyPolicyView />}
        
        {/* Generic standard institutional views */}
        {(activeView === 'facilities' || 
          activeView === 'research' || 
          activeView === 'downloads' || 
          activeView === 'forms') && (
          <GeneralPageView viewKey={activeView} />
        )}

        {/* CMS / Admin View */}
        {activeView === 'admin' && <AdminCMS />}
      </main>

      {/* Footer is visible on all views */}
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

export default App;
