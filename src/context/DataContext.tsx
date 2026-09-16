import React, { createContext, useContext, useState, useEffect, useRef, ReactNode, useCallback } from 'react';
import {
  SliderImage,
  NewsItem,
  FacultyMember,
  CoordinatorData,
  DepartmentItem,
  LibraryData,
  PaymentPortalData,
  SiteConfig,
  GrievanceSubmission,
  ActiveView,
  EventItem,
  MediaItem,
  SyllabusDocument,
  AcademicCalendarItem,
  AdmissionNotification,
  ResearchProject,
  GalleryItem,
  DownloadDocument,
  NavCategory,
  NavSubItem,
  StudentRepresentative,
  StudentInfo
} from '../types';
import {
  initialSiteConfig,
  initialSliderImages,
  initialNewsItems,
  initialCoordinator,
  initialFaculty,
  initialDepartments,
  initialLibrary,
  initialPaymentPortal,
  initialGrievances,
  initialEvents,
  initialMediaItems,
  initialSyllabusDocs,
  initialCalendarItems,
  initialAdmissions,
  initialResearchProjects,
  initialGalleryItems,
  initialDownloads,
  initialNavCategories,
  initialStudentRepresentatives,
  initialStudentInfo
} from '../data/initialData';
import { db } from '../lib/firebase';
import { cleanForFirestore } from '../lib/sanitize';
import { isSearchBotOrCrawler } from '../lib/botDetector';
import {
  doc,
  getDoc,
  setDoc,
  onSnapshot
} from 'firebase/firestore';

interface DataContextType {
  siteConfig: SiteConfig;
  updateSiteConfig: (config: Partial<SiteConfig>) => Promise<void>;
  sliderImages: SliderImage[];
  updateSliderImage: (id: string, updates: Partial<SliderImage>) => Promise<void>;
  addSliderSlot: (item: Omit<SliderImage, 'id'>) => Promise<void>;
  deleteSliderSlot: (id: string) => Promise<void>;
  reorderSliderImages: (newOrder: SliderImage[]) => Promise<void>;
  newsItems: NewsItem[];
  newsList: NewsItem[];
  addNewsItem: (item: Omit<NewsItem, 'id' | 'serialNumber'>) => Promise<void>;
  updateNewsItem: (id: string, updates: Partial<NewsItem>) => Promise<void>;
  deleteNewsItem: (id: string) => Promise<void>;
  events: EventItem[];
  addEvent: (item: Omit<EventItem, 'id'>) => Promise<void>;
  updateEvent: (id: string, updates: Partial<EventItem>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  mediaItems: MediaItem[];
  addMediaItem: (item: Omit<MediaItem, 'id' | 'uploadedAt'>) => Promise<void>;
  updateMediaItem: (id: string, updates: Partial<MediaItem>) => Promise<void>;
  deleteMediaItem: (id: string) => Promise<void>;
  syllabusDocs: SyllabusDocument[];
  addSyllabusDoc: (doc: Omit<SyllabusDocument, 'id'>) => Promise<void>;
  updateSyllabusDoc: (id: string, updates: Partial<SyllabusDocument>) => Promise<void>;
  deleteSyllabusDoc: (id: string) => Promise<void>;
  calendarItems: AcademicCalendarItem[];
  addCalendarItem: (item: Omit<AcademicCalendarItem, 'id'>) => Promise<void>;
  updateCalendarItem: (id: string, updates: Partial<AcademicCalendarItem>) => Promise<void>;
  deleteCalendarItem: (id: string) => Promise<void>;
  admissions: AdmissionNotification[];
  addAdmission: (item: Omit<AdmissionNotification, 'id'>) => Promise<void>;
  updateAdmission: (id: string, updates: Partial<AdmissionNotification>) => Promise<void>;
  deleteAdmission: (id: string) => Promise<void>;
  researchProjects: ResearchProject[];
  addResearchProject: (proj: Omit<ResearchProject, 'id'>) => Promise<void>;
  updateResearchProject: (id: string, updates: Partial<ResearchProject>) => Promise<void>;
  deleteResearchProject: (id: string) => Promise<void>;
  galleryItems: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => Promise<void>;
  updateGalleryItem: (id: string, updates: Partial<GalleryItem>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  downloads: DownloadDocument[];
  addDownload: (item: Omit<DownloadDocument, 'id'>) => Promise<void>;
  updateDownload: (id: string, updates: Partial<DownloadDocument>) => Promise<void>;
  deleteDownload: (id: string) => Promise<void>;
  coordinator: CoordinatorData;
  updateCoordinator: (data: Partial<CoordinatorData>) => Promise<void>;
  facultyList: FacultyMember[];
  addFaculty: (member: Omit<FacultyMember, 'id'>) => Promise<void>;
  updateFaculty: (id: string, updates: Partial<FacultyMember>) => Promise<void>;
  deleteFaculty: (id: string) => Promise<void>;
  departments: DepartmentItem[];
  addDepartment: (dept: Omit<DepartmentItem, 'id'>) => Promise<void>;
  updateDepartment: (id: string, updates: Partial<DepartmentItem>) => Promise<void>;
  deleteDepartment: (id: string) => Promise<void>;
  library: LibraryData;
  updateLibrary: (data: Partial<LibraryData>) => Promise<void>;
  paymentPortal: PaymentPortalData;
  updatePaymentPortal: (data: Partial<PaymentPortalData>) => Promise<void>;
  grievances: GrievanceSubmission[];
  submitGrievance: (submission: Omit<GrievanceSubmission, 'id' | 'referenceId' | 'submittedAt' | 'status'>) => Promise<string>;
  updateGrievanceStatus: (id: string, status: 'Pending' | 'Under Review' | 'Resolved') => Promise<void>;
  updateGrievance: (id: string, updates: Partial<GrievanceSubmission>) => Promise<void>;
  deleteGrievance: (id: string) => Promise<void>;
  navCategories: NavCategory[];
  updateNavCategory: (id: string, updates: Partial<NavCategory>) => Promise<void>;
  addNavCategory: (category: Omit<NavCategory, 'id'>) => Promise<void>;
  deleteNavCategory: (id: string) => Promise<void>;
  toggleHideNavCategory: (id: string) => Promise<void>;
  reorderNavCategories: (newOrder: NavCategory[]) => Promise<void>;
  addNavSubItem: (categoryId: string, subItem: Omit<NavSubItem, 'id'>) => Promise<void>;
  updateNavSubItem: (categoryId: string, subItemId: string, updates: Partial<NavSubItem>) => Promise<void>;
  deleteNavSubItem: (categoryId: string, subItemId: string) => Promise<void>;
  toggleHideNavSubItem: (categoryId: string, subItemId: string) => Promise<void>;
  reorderNavSubItems: (categoryId: string, newOrder: NavSubItem[]) => Promise<void>;
  studentRepresentatives: StudentRepresentative[];
  addStudentRepresentative: (rep: Omit<StudentRepresentative, 'id'>) => Promise<void>;
  updateStudentRepresentative: (id: string, updates: Partial<StudentRepresentative>) => Promise<void>;
  deleteStudentRepresentative: (id: string) => Promise<void>;
  studentInfoList: StudentInfo[];
  addStudentInfo: (info: Omit<StudentInfo, 'id'>) => Promise<void>;
  updateStudentInfo: (id: string, updates: Partial<StudentInfo>) => Promise<void>;
  deleteStudentInfo: (id: string) => Promise<void>;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  navigateTo: (view: ActiveView, tab?: string, sourceElementId?: string) => void;
  navigateBack: () => void;
  academicTab: string;
  setAcademicTab: (tab: string) => void;
  selectedDepartment: string;
  setSelectedDepartment: (dept: string) => void;
  selectedNewsItem: NewsItem | null;
  setSelectedNewsItem: (item: NewsItem | null) => void;
  resetAllToDefault: () => Promise<void>;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  isFirebaseConnected: boolean;
  isLoadingData: boolean;
  isInitialLoading: boolean;
  hasLocalCache: boolean;
  syncStatus: string;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (logged: boolean) => void;
  checkViewVisibility: (view: ActiveView, tab?: string) => {
    isHidden: boolean;
    categoryId?: string;
    categoryTitle?: string;
    itemLabel?: string;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const FIRESTORE_COLLECTION = 'mdrc_content';
const FIRESTORE_DOC_ID = 'main_store';

// LocalStorage caching helper to guarantee immediate offline-ready persistence
const getCachedState = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(`mdrc_store_${key}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn(`Error reading local storage cache for ${key}:`, err);
  }
  return fallback;
};

const setCachedState = (key: string, value: unknown) => {
  try {
    localStorage.setItem(`mdrc_store_${key}`, JSON.stringify(value));
  } catch (err) {
    console.warn(`Error saving local storage cache for ${key}:`, err);
  }
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => getCachedState('siteConfig', initialSiteConfig));
  const [sliderImages, setSliderImages] = useState<SliderImage[]>(() => getCachedState('sliderImages', initialSliderImages));
  const [newsItems, setNewsItems] = useState<NewsItem[]>(() => getCachedState('newsItems', initialNewsItems));
  const [coordinator, setCoordinator] = useState<CoordinatorData>(() => getCachedState('coordinator', initialCoordinator));
  const [facultyList, setFacultyList] = useState<FacultyMember[]>(() => getCachedState('facultyList', initialFaculty));
  const [departments, setDepartments] = useState<DepartmentItem[]>(() => getCachedState('departments', initialDepartments));
  const [library, setLibrary] = useState<LibraryData>(() => getCachedState('library', initialLibrary));
  const [paymentPortal, setPaymentPortal] = useState<PaymentPortalData>(() => getCachedState('paymentPortal', initialPaymentPortal));
  const [grievances, setGrievances] = useState<GrievanceSubmission[]>(() => getCachedState('grievances', initialGrievances));
  const [events, setEvents] = useState<EventItem[]>(() => getCachedState('events', initialEvents));
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() => getCachedState('mediaItems', initialMediaItems));
  const [syllabusDocs, setSyllabusDocs] = useState<SyllabusDocument[]>(() => getCachedState('syllabusDocs', initialSyllabusDocs));
  const [calendarItems, setCalendarItems] = useState<AcademicCalendarItem[]>(() => getCachedState('calendarItems', initialCalendarItems));
  const [admissions, setAdmissions] = useState<AdmissionNotification[]>(() => getCachedState('admissions', initialAdmissions));
  const [researchProjects, setResearchProjects] = useState<ResearchProject[]>(() => getCachedState('researchProjects', initialResearchProjects));
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => getCachedState('galleryItems', initialGalleryItems));
  const [downloads, setDownloads] = useState<DownloadDocument[]>(() => getCachedState('downloads', initialDownloads));

  const [navCategories, setNavCategories] = useState<NavCategory[]>(() => {
    const cached = getCachedState<NavCategory[]>('navCategories', initialNavCategories);
    const baseCats = (!cached || !Array.isArray(cached) || cached.length === 0) ? initialNavCategories : cached;
    const hasStudents = baseCats.some(c => c.id === 'students');
    const fullCats = hasStudents ? baseCats : [...baseCats, initialNavCategories.find(c => c.id === 'students')!];

    return fullCats.map(c => {
      if (c.id === 'students' && c.items) {
        return {
          ...c,
          items: c.items.map(item => {
            if (item.id === 'stu-sub-1' || item.label.toLowerCase().includes('representative')) {
              return { ...item, view: 'student-representative' as ActiveView, tab: 'representative' };
            }
            if (item.id === 'stu-sub-2' || item.label.toLowerCase().includes('info')) {
              return { ...item, view: 'student-info' as ActiveView, tab: 'info' };
            }
            return item;
          })
        };
      }
      return c;
    });
  });

  const [studentRepresentatives, setStudentRepresentatives] = useState<StudentRepresentative[]>(() => {
    const cached = getCachedState<StudentRepresentative[]>('studentRepresentatives', initialStudentRepresentatives);
    const list = (!cached || !Array.isArray(cached) || cached.length === 0) ? initialStudentRepresentatives : cached;
    const legacyMockBios = new Set([
      "Liaison between undergraduate science cohorts, administrative bodies, and laboratory scheduling committees.",
      "Coordinates Central Instrumentation Facility slot bookings, seminar presentations, and student peer tutorials.",
      "Represents field biology, herbarium expeditions, and interdisciplinary botanical research student groups."
    ]);
    return list.map(r => {
      const bio = r.bio && legacyMockBios.has(r.bio) ? undefined : r.bio;
      return { ...r, bio };
    });
  });

  const [studentInfoList, setStudentInfoList] = useState<StudentInfo[]>(() => 
    getCachedState('studentInfoList', initialStudentInfo)
  );

  // Recognized views for URL routing and browser history navigation
  const VALID_VIEWS = useRef(new Set<ActiveView>([
    'home',
    'about',
    'vision',
    'coordinator',
    'faculty',
    'grievances',
    'syllabus',
    'departments',
    'undergraduate',
    'library',
    'payment-portal',
    'academics',
    'academic-structure',
    'bsc-honours',
    'bsc-research',
    'academic-overview',
    'research',
    'facilities',
    'admissions',
    'downloads',
    'forms',
    'gallery',
    'contact',
    'location',
    'important-contacts',
    'news',
    'notices',
    'academic-calendar',
    'prospectus',
    'admission-guidelines',
    'seat-matrix',
    'fee-structure',
    'how-to-apply',
    'privacy-policy',
    'students',
    'student-representative',
    'student-info',
    'admin'
  ])).current;

  // Helper to parse route from clean pathname, query, or legacy hash
  const parseRouteFromUrl = useCallback((): { view: ActiveView; tab?: string } => {
    if (typeof window === 'undefined') return { view: 'home' };
    try {
      const pathname = window.location.pathname.replace(/^\/+/, '').replace(/\/+$/, '').toLowerCase();
      const searchParams = new URLSearchParams(window.location.search);
      const viewParam = searchParams.get('view')?.toLowerCase();
      const tabParam = searchParams.get('tab') || undefined;
      const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();

      // Check admin path or query
      if (pathname === 'admin' || pathname.startsWith('admin/') || viewParam === 'admin' || hash === 'admin') {
        return { view: 'admin' };
      }

      // 1. Department specific sub-routes (e.g. /departments/botany, /departments/chemistry, /departments/department of chemistry)
      if (pathname.startsWith('departments/')) {
        const rawSub = decodeURIComponent(pathname.replace(/^departments\//, ''))
          .replace(/^department(\s+of\s+|-of-)?/i, '')
          .trim();
        const formattedTab = rawSub.charAt(0).toUpperCase() + rawSub.slice(1);
        return { view: 'departments', tab: formattedTab };
      }

      // 2. Specific Academic direct subcategory URLs
      if (pathname === 'academic-structure' || pathname === 'exit-options' || hash === 'academic-structure' || hash === 'exit-options') {
        return { view: 'academic-structure', tab: 'exit-options' };
      }
      if (pathname === 'bsc-honours' || hash === 'bsc-honours') {
        return { view: 'bsc-honours', tab: 'bsc-honours' };
      }
      if (pathname === 'bsc-research' || hash === 'bsc-research') {
        return { view: 'bsc-research', tab: 'bsc-research' };
      }
      if (pathname === 'academic-overview' || hash === 'academic-overview') {
        return { view: 'academic-overview', tab: 'all' };
      }

      // 3. Student specific aliases
      if (pathname === 'student-representative' || hash === 'student-representative') {
        return { view: 'student-representative', tab: 'representative' };
      }
      if (pathname === 'student-info' || hash === 'student-info') {
        return { view: 'student-info', tab: 'info' };
      }

      // 4. Primary: Clean path routing (e.g. /downloads, /academics, /coordinator)
      if (pathname && VALID_VIEWS.has(pathname as ActiveView)) {
        return { view: pathname as ActiveView, tab: tabParam };
      }

      // 5. Backward compatibility: hash routing (e.g. #downloads, #academics)
      if (hash && VALID_VIEWS.has(hash as ActiveView)) {
        return { view: hash as ActiveView, tab: tabParam };
      }

      // 6. Fallback: query parameter
      if (viewParam && VALID_VIEWS.has(viewParam as ActiveView)) {
        return { view: viewParam as ActiveView, tab: tabParam };
      }
    } catch (e) {
      console.error('Error parsing route from URL:', e);
    }
    return { view: 'home' };
  }, [VALID_VIEWS]);

  // Generates clean HTML5 path without hashes for each unique view and subcategory
  const getCleanPathForView = useCallback((view: ActiveView, tab?: string): string => {
    if (view === 'home') {
      return '/' + (window.location.search ? window.location.search : '');
    }

    // Dedicated unique routes for Academics:
    if (view === 'academic-structure' || (view === 'academics' && (tab === 'exit-options' || tab === 'academic-structure'))) {
      return '/academic-structure';
    }
    if (view === 'bsc-honours' || (view === 'academics' && tab === 'bsc-honours')) {
      return '/bsc-honours';
    }
    if (view === 'bsc-research' || (view === 'academics' && tab === 'bsc-research')) {
      return '/bsc-research';
    }
    if (view === 'academic-overview' || (view === 'academics' && (tab === 'all' || tab === 'overview'))) {
      return '/academics';
    }

    // Dedicated unique routes for Departments:
    if (view === 'departments') {
      if (tab && tab.toLowerCase() !== 'all' && tab.toLowerCase() !== 'overview') {
        return `/departments/${tab.toLowerCase()}`;
      }
      return '/departments';
    }

    // Dedicated unique routes for Students:
    if (view === 'student-representative' || (view === 'students' && (tab === 'representative' || tab === 'representatives'))) {
      return '/student-representative';
    }
    if (view === 'student-info' || (view === 'students' && (tab === 'info' || tab === 'directory'))) {
      return '/student-info';
    }

    return `/${view}` + (window.location.search ? window.location.search : '');
  }, []);

  const initialRoute = parseRouteFromUrl();
  const [activeView, setActiveViewRaw] = useState<ActiveView>(initialRoute.view);
  const [academicTab, setAcademicTab] = useState<string>(initialRoute.tab || 'all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>(
    initialRoute.tab && initialRoute.view === 'departments' ? initialRoute.tab : 'Chemistry'
  );
  const [selectedNewsItem, setSelectedNewsItem] = useState<NewsItem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Sync selectedNewsItem if query parameter ?id= is present in URL
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const searchParams = new URLSearchParams(window.location.search);
    const id = searchParams.get('id');
    if (id && (activeView === 'news' || activeView === 'notices')) {
      const found = newsItems.find(n => n.id === id || String(n.serialNumber) === id);
      if (found && (!selectedNewsItem || selectedNewsItem.id !== found.id)) {
        setSelectedNewsItem(found);
      }
    }
  }, [activeView, newsItems, selectedNewsItem]);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('isAdminLoggedIn') === 'true';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateAuth = () => {
      setIsAdminLoggedIn(sessionStorage.getItem('isAdminLoggedIn') === 'true');
    };
    window.addEventListener('storage', updateAuth);
    window.addEventListener('adminAuthChange', updateAuth);
    return () => {
      window.removeEventListener('storage', updateAuth);
      window.removeEventListener('adminAuthChange', updateAuth);
    };
  }, []);

  const checkViewVisibility = useCallback((view: ActiveView, tab?: string): {
    isHidden: boolean;
    categoryId?: string;
    categoryTitle?: string;
    itemLabel?: string;
  } => {
    if (view === 'home' || view === 'admin' || view === 'privacy-policy') {
      return { isHidden: false };
    }

    const allCategories = navCategories || [];

    // 1. Direct match with a category ID or title (e.g. view === 'students')
    const directCat = allCategories.find(
      c => c.id.toLowerCase() === view.toLowerCase() || c.title.toLowerCase() === view.toLowerCase()
    );
    if (directCat && directCat.isHidden) {
      return {
        isHidden: true,
        categoryId: directCat.id,
        categoryTitle: directCat.title
      };
    }

    // 2. Specific mapping for student views:
    if (view === 'student-info' || view === 'student-representative' || view === 'students') {
      const studentsCat = allCategories.find(c => c.id === 'students' || c.title.toLowerCase() === 'students');
      if (studentsCat && studentsCat.isHidden) {
        return {
          isHidden: true,
          categoryId: studentsCat.id,
          categoryTitle: studentsCat.title,
          itemLabel: view === 'student-info' ? 'Student Info' : view === 'student-representative' ? 'Student Representative' : 'Students'
        };
      }
      if (studentsCat && !studentsCat.isHidden) {
        const subItem = (studentsCat.items || []).find(item => 
          item.view === view || 
          (view === 'student-info' && (item.id === 'stu-sub-2' || item.label.toLowerCase().includes('info'))) ||
          (view === 'student-representative' && (item.id === 'stu-sub-1' || item.label.toLowerCase().includes('representative')))
        );
        if (subItem && subItem.isHidden) {
          return {
            isHidden: true,
            categoryId: studentsCat.id,
            categoryTitle: studentsCat.title,
            itemLabel: subItem.label
          };
        }
      }
    }

    // 3. Specific mapping for academic subcategory views:
    if (view === 'academic-structure' || view === 'bsc-honours' || view === 'bsc-research' || view === 'academic-overview' || view === 'academics') {
      const acadCat = allCategories.find(c => c.id === 'academics' || c.title.toLowerCase() === 'academics');
      if (acadCat && acadCat.isHidden) {
        return {
          isHidden: true,
          categoryId: acadCat.id,
          categoryTitle: acadCat.title
        };
      }
      if (acadCat && !acadCat.isHidden) {
        const subItem = (acadCat.items || []).find(item => 
          item.view === view ||
          (view === 'academic-structure' && (item.tab === 'exit-options' || item.id === 'acad-4' || item.label.toLowerCase().includes('exit'))) ||
          (view === 'bsc-honours' && (item.tab === 'bsc-honours' || item.id === 'acad-2' || (item.label.toLowerCase().includes('honours') && !item.label.toLowerCase().includes('research')))) ||
          (view === 'bsc-research' && (item.tab === 'bsc-research' || item.id === 'acad-3' || item.label.toLowerCase().includes('research'))) ||
          (view === 'academic-overview' && (item.tab === 'all' || item.id === 'acad-6' || item.label.toLowerCase().includes('overview')))
        );
        if (subItem && subItem.isHidden) {
          return {
            isHidden: true,
            categoryId: acadCat.id,
            categoryTitle: acadCat.title,
            itemLabel: subItem.label
          };
        }
      }
    }

    // 4. Find any category containing items matching this view (and optional tab)
    const categoriesWithView = allCategories.filter(cat =>
      (cat.items || []).some(item => item.view === view)
    );

    if (categoriesWithView.length > 0) {
      // If every parent category containing this view is marked hidden, the view is hidden
      const allParentCategoriesHidden = categoriesWithView.every(cat => Boolean(cat.isHidden));
      if (allParentCategoriesHidden) {
        return {
          isHidden: true,
          categoryId: categoriesWithView[0]?.id,
          categoryTitle: categoriesWithView[0]?.title
        };
      }

      // If a specific tab is passed and that tab matches sub-items, check specific tab visibility
      if (tab && tab !== 'all') {
        const normalizedTab = tab.toLowerCase();
        const matchingTabEntries = categoriesWithView.flatMap(cat =>
          (cat.items || [])
            .filter(item => item.view === view && item.tab && (item.tab.toLowerCase() === normalizedTab || item.id.toLowerCase() === normalizedTab))
            .map(item => ({ cat, item }))
        );

        if (matchingTabEntries.length > 0) {
          const hasVisibleTab = matchingTabEntries.some(({ cat, item }) => !cat.isHidden && !item.isHidden);
          if (!hasVisibleTab) {
            const first = matchingTabEntries[0];
            return {
              isHidden: true,
              categoryId: first.cat.id,
              categoryTitle: first.cat.title,
              itemLabel: first.item.label
            };
          }
        }
      }

      // General view check: is there at least one visible item in a visible category?
      const hasVisibleItemInVisibleCategory = categoriesWithView.some(cat =>
        !cat.isHidden && (cat.items || []).some(item => item.view === view && !item.isHidden)
      );

      if (!hasVisibleItemInVisibleCategory) {
        const parentCat = categoriesWithView[0];
        const item = parentCat?.items?.find(i => i.view === view);
        return {
          isHidden: true,
          categoryId: parentCat?.id,
          categoryTitle: parentCat?.title,
          itemLabel: item?.label
        };
      }
    }

    return { isHidden: false };
  }, [navCategories]);

  // Scroll restoration tracking refs
  const savedHomeScrollYRef = useRef<number>(0);
  const savedSourceElementIdRef = useRef<string | null>(null);
  const shouldRestoreScrollRef = useRef<boolean>(false);
  const historyDepthRef = useRef<number>(0);

  // Set up initial history entry so back navigation from the first opened view works reliably
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const current = parseRouteFromUrl();
    const cleanUrl = getCleanPathForView(current.view, current.tab);

    try {
      window.history.replaceState(
        {
          view: current.view,
          tab: current.tab,
          depth: 0,
          mdrc: true
        },
        '',
        cleanUrl
      );
    } catch (err) {
      console.warn('Initial replaceState warning:', err);
    }
  }, [getCleanPathForView, parseRouteFromUrl]);

  // Navigate to any view while pushing clean HTML5 path into browser history stack
  const navigateTo = useCallback((view: ActiveView, tab?: string, sourceElementId?: string) => {
    // If already on this view and tab, close menu and avoid duplicate history entries
    if (view === activeView && (!tab || tab === academicTab)) {
      if (tab) {
        setAcademicTab(tab);
        if (view === 'departments') {
          setSelectedDepartment(tab);
        }
      }
      setIsMenuOpen(false);
      return;
    }

    if (activeView === 'home') {
      savedHomeScrollYRef.current = window.scrollY;
      savedSourceElementIdRef.current = sourceElementId || null;
    }

    let resolvedTab = tab;
    if (view === 'academic-structure') {
      resolvedTab = 'exit-options';
    } else if (view === 'bsc-honours') {
      resolvedTab = 'bsc-honours';
    } else if (view === 'bsc-research') {
      resolvedTab = 'bsc-research';
    } else if (view === 'academic-overview') {
      resolvedTab = 'all';
    }

    if (resolvedTab) {
      setAcademicTab(resolvedTab);
      if (view === 'departments') {
        setSelectedDepartment(resolvedTab);
      }
    } else if (view === 'students') {
      setAcademicTab('representatives');
    }

    historyDepthRef.current += 1;
    const nextDepth = historyDepthRef.current;
    const targetUrl = getCleanPathForView(view, resolvedTab);

    try {
      window.history.pushState(
        {
          view,
          tab,
          sourceElementId: activeView === 'home' ? (sourceElementId || savedSourceElementIdRef.current) : null,
          depth: nextDepth,
          mdrc: true
        },
        '',
        targetUrl
      );
    } catch (err) {
      console.warn('History pushState warning:', err);
    }

    if (view === 'home') {
      shouldRestoreScrollRef.current = false;
      savedSourceElementIdRef.current = null;
      savedHomeScrollYRef.current = 0;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    setActiveViewRaw(view);
    setIsMenuOpen(false);
  }, [activeView, academicTab, getCleanPathForView]);

  // Navigate back to previous view using browser history or safe home fallback
  const navigateBack = useCallback(() => {
    setIsMenuOpen(false);

    if (historyDepthRef.current > 0) {
      window.history.back();
      return;
    }

    // Direct deep-link fallback: return to home view safely without exiting
    shouldRestoreScrollRef.current = true;
    historyDepthRef.current = 1;
    try {
      window.history.pushState(
        { view: 'home', depth: 1, mdrc: true },
        '',
        getCleanPathForView('home')
      );
    } catch (err) {
      console.warn('History pushState fallback warning:', err);
    }
    setActiveViewRaw('home');
  }, [getCleanPathForView]);

  // Standard setActiveView wrapper: delegates to navigateTo for all views including home
  const setActiveView = useCallback((view: ActiveView) => {
    navigateTo(view);
  }, [navigateTo]);

  // Listen to browser popstate (mobile back gestures, hardware back, browser back/forward buttons)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      let targetView: ActiveView = 'home';
      let targetTab: string | undefined = undefined;
      let sourceElementId: string | null = null;

      if (state && typeof state === 'object' && state.view && VALID_VIEWS.has(state.view)) {
        targetView = state.view;
        targetTab = state.tab;
        sourceElementId = state.sourceElementId || null;
        if (typeof state.depth === 'number') {
          historyDepthRef.current = state.depth;
        }
      } else {
        const parsed = parseRouteFromUrl();
        targetView = parsed.view;
        targetTab = parsed.tab;
      }

      if (targetTab) {
        setAcademicTab(targetTab);
        if (targetView === 'departments') {
          setSelectedDepartment(targetTab);
        }
      }

      if (targetView === 'home') {
        shouldRestoreScrollRef.current = true;
        if (sourceElementId) {
          savedSourceElementIdRef.current = sourceElementId;
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      setIsMenuOpen(false);
      setActiveViewRaw(targetView);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [VALID_VIEWS, parseRouteFromUrl]);

  // Restore scroll position when returning to home view
  useEffect(() => {
    if (activeView === 'home' && shouldRestoreScrollRef.current) {
      shouldRestoreScrollRef.current = false;
      const targetY = savedHomeScrollYRef.current;
      const sourceId = savedSourceElementIdRef.current;

      const performScroll = () => {
        if (sourceId) {
          const el = document.getElementById(sourceId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
          }
        }
        if (targetY > 0) {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      };

      requestAnimationFrame(() => {
        performScroll();
        setTimeout(performScroll, 60);
        setTimeout(performScroll, 160);
      });
    }
  }, [activeView]);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean>(true);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [hasLocalCache, setHasLocalCache] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && !!localStorage.getItem('mdrc_store_siteConfig');
    } catch {
      return false;
    }
  });
  const [syncStatus, setSyncStatus] = useState<string>('Live with Firestore');

  // Real-time listener to Firestore & cross-tab sync
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let channel: BroadcastChannel | null = null;
    const startTime = Date.now();
    const MIN_LOADING_TIME_MS = 1500; // 1.5s minimum smooth loading display
    let hasReceivedFirestoreData = false;

    const finishLoading = (force = false) => {
      if (!force && !hasReceivedFirestoreData) {
        return; // Wait until Firestore snapshot actually delivers the live data
      }
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_LOADING_TIME_MS - elapsed);
      setTimeout(() => {
        setIsLoadingData(false);
      }, remaining);
    };

    // Extended safety timeout: only dismiss if Firestore fails to connect within 8 seconds
    const safetyTimeout = setTimeout(() => {
      if (!hasReceivedFirestoreData) {
        finishLoading(true);
      }
    }, 8000);

    // Listen to BroadcastChannel for instant cross-tab synchronization
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        channel = new BroadcastChannel('mdrc_sync_channel');
        channel.onmessage = (event) => {
          const { fieldName, value } = event.data || {};
          if (!fieldName || value === undefined) return;
          if (fieldName === 'siteConfig') { setSiteConfig(value); setCachedState('siteConfig', value); }
          if (fieldName === 'sliderImages') { setSliderImages(value); setCachedState('sliderImages', value); }
          if (fieldName === 'newsItems') { setNewsItems(value); setCachedState('newsItems', value); }
          if (fieldName === 'coordinator') { setCoordinator(value); setCachedState('coordinator', value); }
          if (fieldName === 'facultyList') { setFacultyList(value); setCachedState('facultyList', value); }
          if (fieldName === 'departments') { setDepartments(value); setCachedState('departments', value); }
          if (fieldName === 'library') { setLibrary(value); setCachedState('library', value); }
          if (fieldName === 'paymentPortal') { setPaymentPortal(value); setCachedState('paymentPortal', value); }
          if (fieldName === 'grievances') { setGrievances(value); setCachedState('grievances', value); }
          if (fieldName === 'events') { setEvents(value); setCachedState('events', value); }
          if (fieldName === 'mediaItems') { setMediaItems(value); setCachedState('mediaItems', value); }
          if (fieldName === 'syllabusDocs') { setSyllabusDocs(value); setCachedState('syllabusDocs', value); }
          if (fieldName === 'calendarItems') { setCalendarItems(value); setCachedState('calendarItems', value); }
          if (fieldName === 'admissions') { setAdmissions(value); setCachedState('admissions', value); }
          if (fieldName === 'researchProjects') { setResearchProjects(value); setCachedState('researchProjects', value); }
          if (fieldName === 'galleryItems') { setGalleryItems(value); setCachedState('galleryItems', value); }
          if (fieldName === 'downloads') { setDownloads(value); setCachedState('downloads', value); }
          if (fieldName === 'navCategories' || fieldName === 'navigationCategories') { setNavCategories(value); setCachedState('navCategories', value); }
          if (fieldName === 'studentRepresentatives') { setStudentRepresentatives(value); setCachedState('studentRepresentatives', value); }
          if (fieldName === 'studentInfoList') { setStudentInfoList(value); setCachedState('studentInfoList', value); }
        };
      }
    } catch (bcErr) {
      console.debug('BroadcastChannel not supported or restricted:', bcErr);
    }

    const setupFirestoreSync = () => {
      try {
        const docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
        const isBot = isSearchBotOrCrawler();

        const applyFirestoreData = (data: any) => {
          if (data.siteConfig) { setSiteConfig(data.siteConfig); setCachedState('siteConfig', data.siteConfig); }
          if (data.sliderImages) { setSliderImages(data.sliderImages); setCachedState('sliderImages', data.sliderImages); }
          if (data.newsItems) { setNewsItems(data.newsItems); setCachedState('newsItems', data.newsItems); }
          if (data.coordinator) { setCoordinator(data.coordinator); setCachedState('coordinator', data.coordinator); }
          if (data.facultyList) { setFacultyList(data.facultyList); setCachedState('facultyList', data.facultyList); }
          if (data.departments) { setDepartments(data.departments); setCachedState('departments', data.departments); }
          if (data.library) { setLibrary(data.library); setCachedState('library', data.library); }
          if (data.paymentPortal) { setPaymentPortal(data.paymentPortal); setCachedState('paymentPortal', data.paymentPortal); }
          if (data.grievances) { setGrievances(data.grievances); setCachedState('grievances', data.grievances); }
          if (data.events) { setEvents(data.events); setCachedState('events', data.events); }
          if (data.mediaItems) { setMediaItems(data.mediaItems); setCachedState('mediaItems', data.mediaItems); }
          if (data.syllabusDocs) { setSyllabusDocs(data.syllabusDocs); setCachedState('syllabusDocs', data.syllabusDocs); }
          if (data.calendarItems) { setCalendarItems(data.calendarItems); setCachedState('calendarItems', data.calendarItems); }
          if (data.admissions) { setAdmissions(data.admissions); setCachedState('admissions', data.admissions); }
          if (data.researchProjects) { setResearchProjects(data.researchProjects); setCachedState('researchProjects', data.researchProjects); }
          if (data.galleryItems) { setGalleryItems(data.galleryItems); setCachedState('galleryItems', data.galleryItems); }
          if (data.downloads) { setDownloads(data.downloads); setCachedState('downloads', data.downloads); }
          if (data.navigationCategories || data.navCategories) {
            const cats: NavCategory[] = data.navigationCategories || data.navCategories;
            const hasStudents = cats.some((c: NavCategory) => c.id === 'students');
            const baseCats = hasStudents ? cats : [...cats, initialNavCategories.find(c => c.id === 'students')!];
            const finalCats = baseCats.map((c: NavCategory) => {
              if (c.id === 'students' && c.items) {
                return {
                  ...c,
                  items: c.items.map(item => {
                    if (item.id === 'stu-sub-1' || item.label.toLowerCase().includes('representative')) {
                      return { ...item, view: 'student-representative' as ActiveView, tab: 'representative' };
                    }
                    if (item.id === 'stu-sub-2' || item.label.toLowerCase().includes('info')) {
                      return { ...item, view: 'student-info' as ActiveView, tab: 'info' };
                    }
                    return item;
                  })
                };
              }
              return c;
            });
            setNavCategories(finalCats);
            setCachedState('navCategories', finalCats);
          }
          if (data.studentRepresentatives) {
            setStudentRepresentatives(data.studentRepresentatives);
            setCachedState('studentRepresentatives', data.studentRepresentatives);
          }
          if (data.studentInfoList) {
            setStudentInfoList(data.studentInfoList);
            setCachedState('studentInfoList', data.studentInfoList);
          }
        };

        // For search engine crawlers, execute a fast one-time getDoc to prevent persistent /Listen/channel warnings in GSC
        if (isBot) {
          getDoc(docRef)
            .then((snap) => {
              clearTimeout(safetyTimeout);
              hasReceivedFirestoreData = true;
              if (snap.exists()) {
                applyFirestoreData(snap.data());
              }
              setHasLocalCache(true);
              setIsFirebaseConnected(true);
              finishLoading(true);
              setSyncStatus('Static Indexing Mode');
            })
            .catch((err) => {
              clearTimeout(safetyTimeout);
              setIsFirebaseConnected(false);
              finishLoading(true);
            });
          return;
        }

        // For real users: Setup real-time listener for instant bidirectional sync
        unsubscribe = onSnapshot(docRef, async (snap) => {
          clearTimeout(safetyTimeout);
          hasReceivedFirestoreData = true;
          if (snap.exists()) {
            applyFirestoreData(snap.data());
            setHasLocalCache(true);
            setIsFirebaseConnected(true);
            finishLoading();
            setSyncStatus('Live with Firestore');
          } else {
            // Document doesn't exist yet on remote backend; seed initial structure
            try {
              const initialData = {
                siteConfig: initialSiteConfig,
                sliderImages: initialSliderImages,
                newsItems: initialNewsItems,
                coordinator: initialCoordinator,
                facultyList: initialFaculty,
                departments: initialDepartments,
                library: initialLibrary,
                paymentPortal: initialPaymentPortal,
                grievances: initialGrievances,
                events: initialEvents,
                mediaItems: initialMediaItems,
                syllabusDocs: initialSyllabusDocs,
                calendarItems: initialCalendarItems,
                admissions: initialAdmissions,
                researchProjects: initialResearchProjects,
                galleryItems: initialGalleryItems,
                downloads: initialDownloads,
                navigationCategories: initialNavCategories,
                studentRepresentatives: initialStudentRepresentatives,
                studentInfoList: initialStudentInfo,
                updatedAt: new Date().toISOString()
              };
              await setDoc(docRef, cleanForFirestore(initialData));
            } catch (seedErr) {
              console.warn('Initial seed note:', seedErr);
            }
            setHasLocalCache(true);
            finishLoading();
          }
        }, (err) => {
          clearTimeout(safetyTimeout);
          // Graceful handling of transient offline/unavailable network states
          setIsFirebaseConnected(false);
          finishLoading(true);
          setSyncStatus('Operating in Offline / Cached Mode');

          // Schedule reconnection attempt after brief delay
          setTimeout(() => {
            if (!unsubscribe) {
              setupFirestoreSync();
            }
          }, 5000);
        });

      } catch (err) {
        clearTimeout(safetyTimeout);
        setIsFirebaseConnected(false);
        finishLoading(true);
        setSyncStatus('Operating in Offline / Cached Mode');
      }
    };

    setupFirestoreSync();

    return () => {
      clearTimeout(safetyTimeout);
      if (unsubscribe) unsubscribe();
      if (channel) {
        try { channel.close(); } catch (e) {}
      }
    };
  }, []);

  // Generic helper to update a specific slice in Firestore and cache instantly
  const updateFirestoreField = useCallback((fieldName: string, value: unknown) => {
    // 1. Immediately cache locally in memory and browser storage
    setCachedState(fieldName, value);

    // 2. Broadcast to other open tabs on this device (0ms sync)
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        const bc = new BroadcastChannel('mdrc_sync_channel');
        bc.postMessage({ fieldName, value });
        bc.close();
      }
    } catch (e) {}

    // 3. Persist to Firestore asynchronously in the background without blocking the UI
    (async () => {
      try {
        const sanitized = cleanForFirestore(value);
        const docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
        
        await setDoc(docRef, {
          [fieldName]: sanitized,
          updatedAt: new Date().toISOString()
        }, { merge: true });

        // Also update dedicated slice doc in background
        const sliceDocRef = doc(db, FIRESTORE_COLLECTION, fieldName);
        setDoc(sliceDocRef, {
          data: sanitized,
          updatedAt: new Date().toISOString()
        }, { merge: true }).catch(() => {});
      } catch (err) {
        console.warn(`[Firestore Sync Notice] ${fieldName}:`, err);
      }
    })();
  }, []);

  // CRUD Implementations
  const updateSiteConfig = async (config: Partial<SiteConfig>) => {
    const updated = { ...siteConfig, ...config };
    setSiteConfig(updated);
    await updateFirestoreField('siteConfig', updated);
  };

  const updateSliderImage = async (id: string, updates: Partial<SliderImage>) => {
    const updated = sliderImages.map(img => img.id === id ? { ...img, ...updates } : img);
    setSliderImages(updated);
    await updateFirestoreField('sliderImages', updated);
  };

  const addSliderSlot = async (item: Omit<SliderImage, 'id'>) => {
    const newSlot: SliderImage = {
      ...item,
      id: `img-slot-${Date.now()}`
    };
    const updated = [...sliderImages, newSlot];
    setSliderImages(updated);
    await updateFirestoreField('sliderImages', updated);
  };

  const deleteSliderSlot = async (id: string) => {
    const updated = sliderImages.filter(img => img.id !== id);
    setSliderImages(updated);
    await updateFirestoreField('sliderImages', updated);
  };

  const reorderSliderImages = async (newOrder: SliderImage[]) => {
    setSliderImages(newOrder);
    await updateFirestoreField('sliderImages', newOrder);
  };

  const addNewsItem = async (item: Omit<NewsItem, 'id' | 'serialNumber'>) => {
    const newCount = newsItems.length + 1;
    const serial = newCount < 10 ? `0${newCount}` : `${newCount}`;
    const newItem: NewsItem = {
      ...item,
      id: `news-${Date.now()}`,
      serialNumber: serial
    };
    const updated = [newItem, ...newsItems];
    setNewsItems(updated);
    await updateFirestoreField('newsItems', updated);
  };

  const updateNewsItem = async (id: string, updates: Partial<NewsItem>) => {
    const updated = newsItems.map(item => item.id === id ? { ...item, ...updates } : item);
    setNewsItems(updated);
    await updateFirestoreField('newsItems', updated);
  };

  const deleteNewsItem = async (id: string) => {
    const updated = newsItems.filter(item => item.id !== id);
    setNewsItems(updated);
    await updateFirestoreField('newsItems', updated);
  };

  const addEvent = async (item: Omit<EventItem, 'id'>) => {
    const newEvent: EventItem = {
      ...item,
      id: `ev-${Date.now()}`
    };
    const updated = [newEvent, ...events];
    setEvents(updated);
    await updateFirestoreField('events', updated);
  };

  const updateEvent = async (id: string, updates: Partial<EventItem>) => {
    const updated = events.map(ev => ev.id === id ? { ...ev, ...updates } : ev);
    setEvents(updated);
    await updateFirestoreField('events', updated);
  };

  const deleteEvent = async (id: string) => {
    const updated = events.filter(ev => ev.id !== id);
    setEvents(updated);
    await updateFirestoreField('events', updated);
  };

  const addMediaItem = async (item: Omit<MediaItem, 'id' | 'uploadedAt'>) => {
    const newItem: MediaItem = {
      ...item,
      id: `media-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    const updated = [newItem, ...mediaItems];
    setMediaItems(updated);
    await updateFirestoreField('mediaItems', updated);
  };

  const updateMediaItem = async (id: string, updates: Partial<MediaItem>) => {
    const updated = mediaItems.map(m => m.id === id ? { ...m, ...updates } : m);
    setMediaItems(updated);
    await updateFirestoreField('mediaItems', updated);
  };

  const deleteMediaItem = async (id: string) => {
    const updated = mediaItems.filter(m => m.id !== id);
    setMediaItems(updated);
    await updateFirestoreField('mediaItems', updated);
  };

  const addSyllabusDoc = async (docData: Omit<SyllabusDocument, 'id'>) => {
    const newDoc: SyllabusDocument = {
      ...docData,
      id: `syl-${Date.now()}`
    };
    const updated = [...syllabusDocs, newDoc];
    setSyllabusDocs(updated);
    await updateFirestoreField('syllabusDocs', updated);
  };

  const updateSyllabusDoc = async (id: string, updates: Partial<SyllabusDocument>) => {
    const updated = syllabusDocs.map(d => d.id === id ? { ...d, ...updates } : d);
    setSyllabusDocs(updated);
    await updateFirestoreField('syllabusDocs', updated);
  };

  const deleteSyllabusDoc = async (id: string) => {
    const updated = syllabusDocs.filter(d => d.id !== id);
    setSyllabusDocs(updated);
    await updateFirestoreField('syllabusDocs', updated);
  };

  const addCalendarItem = async (item: Omit<AcademicCalendarItem, 'id'>) => {
    const newItem: AcademicCalendarItem = {
      ...item,
      id: `cal-${Date.now()}`
    };
    const updated = [...calendarItems, newItem];
    setCalendarItems(updated);
    await updateFirestoreField('calendarItems', updated);
  };

  const updateCalendarItem = async (id: string, updates: Partial<AcademicCalendarItem>) => {
    const updated = calendarItems.map(c => c.id === id ? { ...c, ...updates } : c);
    setCalendarItems(updated);
    await updateFirestoreField('calendarItems', updated);
  };

  const deleteCalendarItem = async (id: string) => {
    const updated = calendarItems.filter(c => c.id !== id);
    setCalendarItems(updated);
    await updateFirestoreField('calendarItems', updated);
  };

  const addAdmission = async (item: Omit<AdmissionNotification, 'id'>) => {
    const newItem: AdmissionNotification = {
      ...item,
      id: `adm-${Date.now()}`
    };
    const updated = [newItem, ...admissions];
    setAdmissions(updated);
    await updateFirestoreField('admissions', updated);
  };

  const updateAdmission = async (id: string, updates: Partial<AdmissionNotification>) => {
    const updated = admissions.map(a => a.id === id ? { ...a, ...updates } : a);
    setAdmissions(updated);
    await updateFirestoreField('admissions', updated);
  };

  const deleteAdmission = async (id: string) => {
    const updated = admissions.filter(a => a.id !== id);
    setAdmissions(updated);
    await updateFirestoreField('admissions', updated);
  };

  const addResearchProject = async (proj: Omit<ResearchProject, 'id'>) => {
    const newProj: ResearchProject = {
      ...proj,
      id: `res-${Date.now()}`
    };
    const updated = [...researchProjects, newProj];
    setResearchProjects(updated);
    await updateFirestoreField('researchProjects', updated);
  };

  const updateResearchProject = async (id: string, updates: Partial<ResearchProject>) => {
    const updated = researchProjects.map(p => p.id === id ? { ...p, ...updates } : p);
    setResearchProjects(updated);
    await updateFirestoreField('researchProjects', updated);
  };

  const deleteResearchProject = async (id: string) => {
    const updated = researchProjects.filter(p => p.id !== id);
    setResearchProjects(updated);
    await updateFirestoreField('researchProjects', updated);
  };

  const addGalleryItem = async (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`
    };
    const updated = [newItem, ...galleryItems];
    setGalleryItems(updated);
    await updateFirestoreField('galleryItems', updated);
  };

  const updateGalleryItem = async (id: string, updates: Partial<GalleryItem>) => {
    const updated = galleryItems.map(g => g.id === id ? { ...g, ...updates } : g);
    setGalleryItems(updated);
    await updateFirestoreField('galleryItems', updated);
  };

  const deleteGalleryItem = async (id: string) => {
    const updated = galleryItems.filter(g => g.id !== id);
    setGalleryItems(updated);
    await updateFirestoreField('galleryItems', updated);
  };

  const addDownload = async (item: Omit<DownloadDocument, 'id'>) => {
    const newItem: DownloadDocument = {
      ...item,
      id: `down-${Date.now()}`
    };
    const updated = [newItem, ...downloads];
    setDownloads(updated);
    await updateFirestoreField('downloads', updated);
  };

  const updateDownload = async (id: string, updates: Partial<DownloadDocument>) => {
    const updated = downloads.map(d => d.id === id ? { ...d, ...updates } : d);
    setDownloads(updated);
    await updateFirestoreField('downloads', updated);
  };

  const deleteDownload = async (id: string) => {
    const updated = downloads.filter(d => d.id !== id);
    setDownloads(updated);
    await updateFirestoreField('downloads', updated);
  };

  const updateCoordinator = async (data: Partial<CoordinatorData>) => {
    const updated = { ...coordinator, ...data };
    setCoordinator(updated);
    await updateFirestoreField('coordinator', updated);
  };

  const addFaculty = async (member: Omit<FacultyMember, 'id'>) => {
    const newMember: FacultyMember = {
      ...member,
      id: `fac-${Date.now()}`
    };
    const updated = [...facultyList, newMember];
    setFacultyList(updated);
    await updateFirestoreField('facultyList', updated);
  };

  const updateFaculty = async (id: string, updates: Partial<FacultyMember>) => {
    const updated = facultyList.map(m => m.id === id ? { ...m, ...updates } : m);
    setFacultyList(updated);
    await updateFirestoreField('facultyList', updated);
  };

  const deleteFaculty = async (id: string) => {
    const updated = facultyList.filter(m => m.id !== id);
    setFacultyList(updated);
    await updateFirestoreField('facultyList', updated);
  };

  const addDepartment = async (dept: Omit<DepartmentItem, 'id'>) => {
    const newDept: DepartmentItem = {
      ...dept,
      id: `dept-${Date.now()}`
    };
    const updated = [...departments, newDept];
    setDepartments(updated);
    await updateFirestoreField('departments', updated);
  };

  const updateDepartment = async (id: string, updates: Partial<DepartmentItem>) => {
    const updated = departments.map(d => d.id === id ? { ...d, ...updates } : d);
    setDepartments(updated);
    await updateFirestoreField('departments', updated);
  };

  const deleteDepartment = async (id: string) => {
    const updated = departments.filter(d => d.id !== id);
    setDepartments(updated);
    await updateFirestoreField('departments', updated);
  };

  const updateLibrary = async (data: Partial<LibraryData>) => {
    const updated = { ...library, ...data };
    setLibrary(updated);
    await updateFirestoreField('library', updated);
  };

  const updatePaymentPortal = async (data: Partial<PaymentPortalData>) => {
    const updated = { ...paymentPortal, ...data };
    setPaymentPortal(updated);
    await updateFirestoreField('paymentPortal', updated);
  };

  const submitGrievance = async (submission: Omit<GrievanceSubmission, 'id' | 'referenceId' | 'submittedAt' | 'status'>) => {
    const year = new Date().getFullYear();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const ref = `NU/MDRC/GR-${year}-${randomSuffix}`;
    const newGrievance: GrievanceSubmission = {
      ...submission,
      id: `gr-${Date.now()}`,
      referenceId: ref,
      submittedAt: new Date().toISOString(),
      status: 'Pending'
    };
    const updated = [newGrievance, ...grievances];
    setGrievances(updated);
    await updateFirestoreField('grievances', updated);
    return ref;
  };

  const updateGrievanceStatus = async (id: string, status: 'Pending' | 'Under Review' | 'Resolved') => {
    const updated = grievances.map(g => g.id === id ? { 
      ...g, 
      status,
      resolvedAt: status === 'Resolved' && !g.resolvedAt ? new Date().toISOString() : g.resolvedAt
    } : g);
    setGrievances(updated);
    await updateFirestoreField('grievances', updated);
  };

  const updateGrievance = async (id: string, updates: Partial<GrievanceSubmission>) => {
    const updated = grievances.map(g => {
      if (g.id === id) {
        const next = { ...g, ...updates };
        if (updates.status === 'Resolved' && !next.resolvedAt) {
          next.resolvedAt = new Date().toISOString();
        }
        return next;
      }
      return g;
    });
    setGrievances(updated);
    await updateFirestoreField('grievances', updated);
  };

  const deleteGrievance = async (id: string) => {
    const updated = grievances.filter(g => g.id !== id);
    setGrievances(updated);
    await updateFirestoreField('grievances', updated);
  };

  // --- Dynamic Navigation Category Management ---
  const updateNavCategory = async (id: string, updates: Partial<NavCategory>) => {
    const updated = navCategories.map(cat => cat.id === id ? { ...cat, ...updates } : cat);
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const addNavCategory = async (category: Omit<NavCategory, 'id'>) => {
    const newCat: NavCategory = {
      ...category,
      id: `cat-${Date.now()}`
    };
    const updated = [...navCategories, newCat];
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const deleteNavCategory = async (id: string) => {
    const updated = navCategories.filter(cat => cat.id !== id);
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const toggleHideNavCategory = async (id: string) => {
    const updated = navCategories.map(cat => cat.id === id ? { ...cat, isHidden: !cat.isHidden } : cat);
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const reorderNavCategories = async (newOrder: NavCategory[]) => {
    setNavCategories(newOrder);
    setCachedState('navCategories', newOrder);
    await updateFirestoreField('navigationCategories', newOrder);
  };

  const addNavSubItem = async (categoryId: string, subItem: Omit<NavSubItem, 'id'>) => {
    const newSub: NavSubItem = {
      ...subItem,
      id: `sub-${Date.now()}`
    };
    const updated = navCategories.map(cat => {
      if (cat.id === categoryId) {
        return { ...cat, items: [...(cat.items || []), newSub] };
      }
      return cat;
    });
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const updateNavSubItem = async (categoryId: string, subItemId: string, updates: Partial<NavSubItem>) => {
    const updated = navCategories.map(cat => {
      if (cat.id === categoryId) {
        const items = (cat.items || []).map(item => item.id === subItemId ? { ...item, ...updates } : item);
        return { ...cat, items };
      }
      return cat;
    });
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const deleteNavSubItem = async (categoryId: string, subItemId: string) => {
    const updated = navCategories.map(cat => {
      if (cat.id === categoryId) {
        const items = (cat.items || []).filter(item => item.id !== subItemId);
        return { ...cat, items };
      }
      return cat;
    });
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const toggleHideNavSubItem = async (categoryId: string, subItemId: string) => {
    const updated = navCategories.map(cat => {
      if (cat.id === categoryId) {
        const items = (cat.items || []).map(item => item.id === subItemId ? { ...item, isHidden: !item.isHidden } : item);
        return { ...cat, items };
      }
      return cat;
    });
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  const reorderNavSubItems = async (categoryId: string, newOrder: NavSubItem[]) => {
    const updated = navCategories.map(cat => {
      if (cat.id === categoryId) {
        return { ...cat, items: newOrder };
      }
      return cat;
    });
    setNavCategories(updated);
    setCachedState('navCategories', updated);
    await updateFirestoreField('navigationCategories', updated);
  };

  // --- Student Representative Management ---
  const addStudentRepresentative = async (rep: Omit<StudentRepresentative, 'id'>) => {
    const newRep: StudentRepresentative = {
      ...rep,
      id: `rep-${Date.now()}`
    };
    const updated = [newRep, ...studentRepresentatives];
    setStudentRepresentatives(updated);
    setCachedState('studentRepresentatives', updated);
    await updateFirestoreField('studentRepresentatives', updated);
  };

  const updateStudentRepresentative = async (id: string, updates: Partial<StudentRepresentative>) => {
    const updated = studentRepresentatives.map(r => r.id === id ? { ...r, ...updates } : r);
    setStudentRepresentatives(updated);
    setCachedState('studentRepresentatives', updated);
    await updateFirestoreField('studentRepresentatives', updated);
  };

  const deleteStudentRepresentative = async (id: string) => {
    const updated = studentRepresentatives.filter(r => r.id !== id);
    setStudentRepresentatives(updated);
    setCachedState('studentRepresentatives', updated);
    await updateFirestoreField('studentRepresentatives', updated);
  };

  // --- Student Information Management ---
  const addStudentInfo = async (info: Omit<StudentInfo, 'id'>) => {
    const newInfo: StudentInfo = {
      ...info,
      id: `stu-${Date.now()}`
    };
    const updated = [newInfo, ...studentInfoList];
    setStudentInfoList(updated);
    setCachedState('studentInfoList', updated);
    await updateFirestoreField('studentInfoList', updated);
  };

  const updateStudentInfo = async (id: string, updates: Partial<StudentInfo>) => {
    const updated = studentInfoList.map(s => s.id === id ? { ...s, ...updates } : s);
    setStudentInfoList(updated);
    setCachedState('studentInfoList', updated);
    await updateFirestoreField('studentInfoList', updated);
  };

  const deleteStudentInfo = async (id: string) => {
    const updated = studentInfoList.filter(s => s.id !== id);
    setStudentInfoList(updated);
    setCachedState('studentInfoList', updated);
    await updateFirestoreField('studentInfoList', updated);
  };

  const resetAllToDefault = async () => {
    const defaults = {
      siteConfig: initialSiteConfig,
      sliderImages: initialSliderImages,
      newsItems: initialNewsItems,
      events: initialEvents,
      mediaItems: initialMediaItems,
      syllabusDocs: initialSyllabusDocs,
      calendarItems: initialCalendarItems,
      admissions: initialAdmissions,
      researchProjects: initialResearchProjects,
      galleryItems: initialGalleryItems,
      downloads: initialDownloads,
      coordinator: initialCoordinator,
      facultyList: initialFaculty,
      departments: initialDepartments,
      library: initialLibrary,
      paymentPortal: initialPaymentPortal,
      grievances: initialGrievances,
      navigationCategories: initialNavCategories,
      studentRepresentatives: initialStudentRepresentatives,
      studentInfoList: initialStudentInfo,
      updatedAt: new Date().toISOString()
    };
    const docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
    await setDoc(docRef, defaults);
  };

  return (
    <DataContext.Provider
      value={{
        siteConfig,
        updateSiteConfig,
        sliderImages,
        updateSliderImage,
        addSliderSlot,
        deleteSliderSlot,
        reorderSliderImages,
        newsItems,
        newsList: newsItems || [],
        addNewsItem,
        updateNewsItem,
        deleteNewsItem,
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        mediaItems,
        addMediaItem,
        updateMediaItem,
        deleteMediaItem,
        syllabusDocs,
        addSyllabusDoc,
        updateSyllabusDoc,
        deleteSyllabusDoc,
        calendarItems,
        addCalendarItem,
        updateCalendarItem,
        deleteCalendarItem,
        admissions,
        addAdmission,
        updateAdmission,
        deleteAdmission,
        researchProjects,
        addResearchProject,
        updateResearchProject,
        deleteResearchProject,
        galleryItems,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        downloads,
        addDownload,
        updateDownload,
        deleteDownload,
        coordinator,
        updateCoordinator,
        facultyList,
        addFaculty,
        updateFaculty,
        deleteFaculty,
        departments,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        library,
        updateLibrary,
        paymentPortal,
        updatePaymentPortal,
        grievances,
        submitGrievance,
        updateGrievanceStatus,
        updateGrievance,
        deleteGrievance,
        navCategories,
        updateNavCategory,
        addNavCategory,
        deleteNavCategory,
        toggleHideNavCategory,
        reorderNavCategories,
        addNavSubItem,
        updateNavSubItem,
        deleteNavSubItem,
        toggleHideNavSubItem,
        reorderNavSubItems,
        studentRepresentatives,
        addStudentRepresentative,
        updateStudentRepresentative,
        deleteStudentRepresentative,
        studentInfoList,
        addStudentInfo,
        updateStudentInfo,
        deleteStudentInfo,
        activeView,
        setActiveView,
        navigateTo,
        navigateBack,
        academicTab,
        setAcademicTab,
        selectedDepartment,
        setSelectedDepartment,
        selectedNewsItem,
        setSelectedNewsItem,
        resetAllToDefault,
        isMenuOpen,
        setIsMenuOpen,
        isFirebaseConnected,
        isLoadingData,
        isInitialLoading: isLoadingData,
        hasLocalCache,
        syncStatus,
        isAdminLoggedIn,
        setIsAdminLoggedIn,
        checkViewVisibility
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
