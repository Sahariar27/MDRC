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
import { StudentsView } from './components/views/StudentsView';
import { AdminCMS } from './components/admin/AdminCMS';
import { SeoHead } from './components/SeoHead';
import { PageUnavailableView } from './components/views/PageUnavailableView';
import { EyeOff, Eye } from 'lucide-react';

const AppContent: React.FC = () => {
  const { 
    activeView, 
    academicTab,
    siteConfig, 
    checkViewVisibility, 
    isAdminLoggedIn, 
    toggleHideNavCategory, 
    navigateTo 
  } = useData();

  const visibility = checkViewVisibility(activeView, academicTab);
  const isHiddenRoute = visibility.isHidden;

  return (
    <div className="min-h-screen flex flex-col bg-[#06090e] text-slate-100 selection:bg-blue-600/30 selection:text-blue-200 relative overflow-x-hidden font-sans">
      {/* Dynamic SEO Head Management */}
      <SeoHead />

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
        {/* Hidden Route Guard: Block public access if route is hidden in Navigation & Categories */}
        {isHiddenRoute && !isAdminLoggedIn ? (
          <PageUnavailableView />
        ) : (
          <>
            {/* Admin Preview Banner: Shown when a logged-in admin views a hidden route */}
            {isHiddenRoute && isAdminLoggedIn && (
              <div 
                id="admin-hidden-preview-banner" 
                className="bg-amber-950/90 border-b border-amber-500/40 px-4 py-2.5 backdrop-blur-md text-amber-200 text-xs flex flex-wrap items-center justify-between gap-3 shadow-lg z-30 sticky top-0 sm:top-16"
              >
                <div className="flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>
                    <strong>Admin Preview Mode:</strong> This section {visibility.itemLabel ? `("${visibility.itemLabel}")` : visibility.categoryTitle ? `(Category: "${visibility.categoryTitle}")` : ''} is currently <strong>HIDDEN</strong> from public visitors.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {visibility.categoryId && (
                    <button
                      type="button"
                      onClick={async () => {
                        await toggleHideNavCategory(visibility.categoryId!);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Unhide Category</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigateTo('admin')}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/30 font-bold text-[11px] transition-all cursor-pointer"
                  >
                    Admin CMS
                  </button>
                </div>
              </div>
            )}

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
        {activeView === 'student-representative' && <StudentsView mode="representative" />}
        {activeView === 'student-info' && <StudentsView mode="info" />}
        {activeView === 'students' && <StudentsView />}
        {activeView === 'grievances' && <GrievanceView />}
        {activeView === 'library' && <LibraryView />}
        {activeView === 'payment-portal' && <PaymentPortalView />}
        {activeView === 'departments' && <DepartmentsView />}
        {activeView === 'syllabus' && <SyllabusView />}
        {activeView === 'undergraduate' && <UndergraduateView />}
        {(activeView === 'academics' || 
          activeView === 'academic-structure' || 
          activeView === 'bsc-honours' || 
          activeView === 'bsc-research' || 
          activeView === 'academic-overview') && <AcademicsView />}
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
          </>
        )}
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
