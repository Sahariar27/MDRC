import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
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
  DownloadDocument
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
  initialDownloads
} from '../data/initialData';

interface DataContextType {
  siteConfig: SiteConfig;
  updateSiteConfig: (config: Partial<SiteConfig>) => void;
  sliderImages: SliderImage[];
  updateSliderImage: (id: string, updates: Partial<SliderImage>) => void;
  addSliderSlot: (item: Omit<SliderImage, 'id'>) => void;
  deleteSliderSlot: (id: string) => void;
  reorderSliderImages: (newOrder: SliderImage[]) => void;
  newsItems: NewsItem[];
  addNewsItem: (item: Omit<NewsItem, 'id' | 'serialNumber'>) => void;
  updateNewsItem: (id: string, updates: Partial<NewsItem>) => void;
  deleteNewsItem: (id: string) => void;
  events: EventItem[];
  addEvent: (item: Omit<EventItem, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<EventItem>) => void;
  deleteEvent: (id: string) => void;
  mediaItems: MediaItem[];
  addMediaItem: (item: Omit<MediaItem, 'id' | 'uploadedAt'>) => void;
  updateMediaItem: (id: string, updates: Partial<MediaItem>) => void;
  deleteMediaItem: (id: string) => void;
  syllabusDocs: SyllabusDocument[];
  addSyllabusDoc: (doc: Omit<SyllabusDocument, 'id'>) => void;
  updateSyllabusDoc: (id: string, updates: Partial<SyllabusDocument>) => void;
  deleteSyllabusDoc: (id: string) => void;
  calendarItems: AcademicCalendarItem[];
  addCalendarItem: (item: Omit<AcademicCalendarItem, 'id'>) => void;
  updateCalendarItem: (id: string, updates: Partial<AcademicCalendarItem>) => void;
  deleteCalendarItem: (id: string) => void;
  admissions: AdmissionNotification[];
  addAdmission: (item: Omit<AdmissionNotification, 'id'>) => void;
  updateAdmission: (id: string, updates: Partial<AdmissionNotification>) => void;
  deleteAdmission: (id: string) => void;
  researchProjects: ResearchProject[];
  addResearchProject: (proj: Omit<ResearchProject, 'id'>) => void;
  updateResearchProject: (id: string, updates: Partial<ResearchProject>) => void;
  deleteResearchProject: (id: string) => void;
  galleryItems: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, updates: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;
  downloads: DownloadDocument[];
  addDownload: (item: Omit<DownloadDocument, 'id'>) => void;
  updateDownload: (id: string, updates: Partial<DownloadDocument>) => void;
  deleteDownload: (id: string) => void;
  coordinator: CoordinatorData;
  updateCoordinator: (data: Partial<CoordinatorData>) => void;
  facultyList: FacultyMember[];
  addFaculty: (member: Omit<FacultyMember, 'id'>) => void;
  updateFaculty: (id: string, updates: Partial<FacultyMember>) => void;
  deleteFaculty: (id: string) => void;
  departments: DepartmentItem[];
  addDepartment: (dept: Omit<DepartmentItem, 'id'>) => void;
  updateDepartment: (id: string, updates: Partial<DepartmentItem>) => void;
  deleteDepartment: (id: string) => void;
  library: LibraryData;
  updateLibrary: (data: Partial<LibraryData>) => void;
  paymentPortal: PaymentPortalData;
  updatePaymentPortal: (data: Partial<PaymentPortalData>) => void;
  grievances: GrievanceSubmission[];
  submitGrievance: (submission: Omit<GrievanceSubmission, 'id' | 'referenceId' | 'submittedAt' | 'status'>) => string;
  updateGrievanceStatus: (id: string, status: 'Pending' | 'Under Review' | 'Resolved') => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  academicTab: string;
  setAcademicTab: (tab: string) => void;
  selectedNewsItem: NewsItem | null;
  setSelectedNewsItem: (item: NewsItem | null) => void;
  resetAllToDefault: () => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const STORAGE_PREFIX = 'mdrc_nu_2026_v3_';

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'siteConfig');
    return saved ? JSON.parse(saved) : initialSiteConfig;
  });

  const [sliderImages, setSliderImages] = useState<SliderImage[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'sliderImages');
    return saved ? JSON.parse(saved) : initialSliderImages;
  });

  const [newsItems, setNewsItems] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'newsItems');
    return saved ? JSON.parse(saved) : initialNewsItems;
  });

  const [coordinator, setCoordinator] = useState<CoordinatorData>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'coordinator');
    return saved ? JSON.parse(saved) : initialCoordinator;
  });

  const [facultyList, setFacultyList] = useState<FacultyMember[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'facultyList');
    return saved ? JSON.parse(saved) : initialFaculty;
  });

  const [departments, setDepartments] = useState<DepartmentItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'departments');
    return saved ? JSON.parse(saved) : initialDepartments;
  });

  const [library, setLibrary] = useState<LibraryData>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'library');
    return saved ? JSON.parse(saved) : initialLibrary;
  });

  const [paymentPortal, setPaymentPortal] = useState<PaymentPortalData>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'paymentPortal');
    return saved ? JSON.parse(saved) : initialPaymentPortal;
  });

  const [grievances, setGrievances] = useState<GrievanceSubmission[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'grievances');
    return saved ? JSON.parse(saved) : initialGrievances;
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'mediaItems');
    return saved ? JSON.parse(saved) : initialMediaItems;
  });

  const [syllabusDocs, setSyllabusDocs] = useState<SyllabusDocument[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'syllabusDocs');
    return saved ? JSON.parse(saved) : initialSyllabusDocs;
  });

  const [calendarItems, setCalendarItems] = useState<AcademicCalendarItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'calendarItems');
    return saved ? JSON.parse(saved) : initialCalendarItems;
  });

  const [admissions, setAdmissions] = useState<AdmissionNotification[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'admissions');
    return saved ? JSON.parse(saved) : initialAdmissions;
  });

  const [researchProjects, setResearchProjects] = useState<ResearchProject[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'researchProjects');
    return saved ? JSON.parse(saved) : initialResearchProjects;
  });

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'galleryItems');
    return saved ? JSON.parse(saved) : initialGalleryItems;
  });

  const [downloads, setDownloads] = useState<DownloadDocument[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'downloads');
    if (!saved) return initialDownloads;
    try {
      const parsed: DownloadDocument[] = JSON.parse(saved);
      const existingIds = new Set(parsed.map(d => d.id));
      const missing = initialDownloads.filter(d => !existingIds.has(d.id));
      return missing.length > 0 ? [...parsed, ...missing] : parsed;
    } catch {
      return initialDownloads;
    }
  });

  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [academicTab, setAcademicTab] = useState<string>('all');
  const [selectedNewsItem, setSelectedNewsItem] = useState<NewsItem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'siteConfig', JSON.stringify(siteConfig));
  }, [siteConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'sliderImages', JSON.stringify(sliderImages));
  }, [sliderImages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'newsItems', JSON.stringify(newsItems));
  }, [newsItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'coordinator', JSON.stringify(coordinator));
  }, [coordinator]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'facultyList', JSON.stringify(facultyList));
  }, [facultyList]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'departments', JSON.stringify(departments));
  }, [departments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'library', JSON.stringify(library));
  }, [library]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'paymentPortal', JSON.stringify(paymentPortal));
  }, [paymentPortal]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'grievances', JSON.stringify(grievances));
  }, [grievances]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'mediaItems', JSON.stringify(mediaItems));
  }, [mediaItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'syllabusDocs', JSON.stringify(syllabusDocs));
  }, [syllabusDocs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'calendarItems', JSON.stringify(calendarItems));
  }, [calendarItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'admissions', JSON.stringify(admissions));
  }, [admissions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'researchProjects', JSON.stringify(researchProjects));
  }, [researchProjects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'galleryItems', JSON.stringify(galleryItems));
  }, [galleryItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'downloads', JSON.stringify(downloads));
  }, [downloads]);

  // Cross-tab / cross-window synchronization with admin.html
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (!e.key || !e.key.startsWith(STORAGE_PREFIX)) return;
      try {
        if (e.key === STORAGE_PREFIX + 'siteConfig' && e.newValue) setSiteConfig(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'sliderImages' && e.newValue) setSliderImages(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'newsItems' && e.newValue) setNewsItems(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'coordinator' && e.newValue) setCoordinator(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'facultyList' && e.newValue) setFacultyList(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'departments' && e.newValue) setDepartments(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'library' && e.newValue) setLibrary(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'paymentPortal' && e.newValue) setPaymentPortal(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'events' && e.newValue) setEvents(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'mediaItems' && e.newValue) setMediaItems(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'syllabusDocs' && e.newValue) setSyllabusDocs(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'calendarItems' && e.newValue) setCalendarItems(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'admissions' && e.newValue) setAdmissions(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'researchProjects' && e.newValue) setResearchProjects(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'galleryItems' && e.newValue) setGalleryItems(JSON.parse(e.newValue));
        if (e.key === STORAGE_PREFIX + 'downloads' && e.newValue) setDownloads(JSON.parse(e.newValue));
      } catch (err) {
        console.error("Storage sync error:", err);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Actions
  const updateSiteConfig = (config: Partial<SiteConfig>) => {
    setSiteConfig(prev => ({ ...prev, ...config }));
  };

  const updateSliderImage = (id: string, updates: Partial<SliderImage>) => {
    setSliderImages(prev => prev.map(img => img.id === id ? { ...img, ...updates } : img));
  };

  const addSliderSlot = (item: Omit<SliderImage, 'id'>) => {
    const newSlot: SliderImage = {
      ...item,
      id: `img-slot-${Date.now()}`
    };
    setSliderImages(prev => [...prev, newSlot]);
  };

  const deleteSliderSlot = (id: string) => {
    setSliderImages(prev => prev.filter(img => img.id !== id));
  };

  const reorderSliderImages = (newOrder: SliderImage[]) => {
    setSliderImages(newOrder);
  };

  const addNewsItem = (item: Omit<NewsItem, 'id' | 'serialNumber'>) => {
    const newCount = newsItems.length + 1;
    const serial = newCount < 10 ? `0${newCount}` : `${newCount}`;
    const newItem: NewsItem = {
      ...item,
      id: `news-${Date.now()}`,
      serialNumber: serial
    };
    // Newest news appears first
    setNewsItems(prev => [newItem, ...prev]);
  };

  const updateNewsItem = (id: string, updates: Partial<NewsItem>) => {
    setNewsItems(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const deleteNewsItem = (id: string) => {
    setNewsItems(prev => prev.filter(item => item.id !== id));
  };

  const addEvent = (item: Omit<EventItem, 'id'>) => {
    const newEvent: EventItem = {
      ...item,
      id: `ev-${Date.now()}`
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const updateEvent = (id: string, updates: Partial<EventItem>) => {
    setEvents(prev => prev.map(ev => ev.id === id ? { ...ev, ...updates } : ev));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
  };

  const addMediaItem = (item: Omit<MediaItem, 'id' | 'uploadedAt'>) => {
    const newItem: MediaItem = {
      ...item,
      id: `media-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    setMediaItems(prev => [newItem, ...prev]);
  };

  const updateMediaItem = (id: string, updates: Partial<MediaItem>) => {
    setMediaItems(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteMediaItem = (id: string) => {
    setMediaItems(prev => prev.filter(m => m.id !== id));
  };

  const addSyllabusDoc = (doc: Omit<SyllabusDocument, 'id'>) => {
    const newDoc: SyllabusDocument = {
      ...doc,
      id: `syl-${Date.now()}`
    };
    setSyllabusDocs(prev => [...prev, newDoc]);
  };

  const updateSyllabusDoc = (id: string, updates: Partial<SyllabusDocument>) => {
    setSyllabusDocs(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const deleteSyllabusDoc = (id: string) => {
    setSyllabusDocs(prev => prev.filter(d => d.id !== id));
  };

  const addCalendarItem = (item: Omit<AcademicCalendarItem, 'id'>) => {
    const newItem: AcademicCalendarItem = {
      ...item,
      id: `cal-${Date.now()}`
    };
    setCalendarItems(prev => [...prev, newItem]);
  };

  const updateCalendarItem = (id: string, updates: Partial<AcademicCalendarItem>) => {
    setCalendarItems(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCalendarItem = (id: string) => {
    setCalendarItems(prev => prev.filter(c => c.id !== id));
  };

  const addAdmission = (item: Omit<AdmissionNotification, 'id'>) => {
    const newItem: AdmissionNotification = {
      ...item,
      id: `adm-${Date.now()}`
    };
    setAdmissions(prev => [newItem, ...prev]);
  };

  const updateAdmission = (id: string, updates: Partial<AdmissionNotification>) => {
    setAdmissions(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const deleteAdmission = (id: string) => {
    setAdmissions(prev => prev.filter(a => a.id !== id));
  };

  const addResearchProject = (proj: Omit<ResearchProject, 'id'>) => {
    const newProj: ResearchProject = {
      ...proj,
      id: `res-${Date.now()}`
    };
    setResearchProjects(prev => [...prev, newProj]);
  };

  const updateResearchProject = (id: string, updates: Partial<ResearchProject>) => {
    setResearchProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteResearchProject = (id: string) => {
    setResearchProjects(prev => prev.filter(p => p.id !== id));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`
    };
    setGalleryItems(prev => [newItem, ...prev]);
  };

  const updateGalleryItem = (id: string, updates: Partial<GalleryItem>) => {
    setGalleryItems(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const deleteGalleryItem = (id: string) => {
    setGalleryItems(prev => prev.filter(g => g.id !== id));
  };

  const addDownload = (item: Omit<DownloadDocument, 'id'>) => {
    const newItem: DownloadDocument = {
      ...item,
      id: `down-${Date.now()}`
    };
    setDownloads(prev => [...prev, newItem]);
  };

  const updateDownload = (id: string, updates: Partial<DownloadDocument>) => {
    setDownloads(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const deleteDownload = (id: string) => {
    setDownloads(prev => prev.filter(d => d.id !== id));
  };

  const updateCoordinator = (data: Partial<CoordinatorData>) => {
    setCoordinator(prev => ({ ...prev, ...data }));
  };

  const addFaculty = (member: Omit<FacultyMember, 'id'>) => {
    const newMember: FacultyMember = {
      ...member,
      id: `fac-${Date.now()}`
    };
    setFacultyList(prev => [...prev, newMember]);
  };

  const updateFaculty = (id: string, updates: Partial<FacultyMember>) => {
    setFacultyList(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteFaculty = (id: string) => {
    setFacultyList(prev => prev.filter(m => m.id !== id));
  };

  const addDepartment = (dept: Omit<DepartmentItem, 'id'>) => {
    const newDept: DepartmentItem = {
      ...dept,
      id: `dept-${Date.now()}`
    };
    setDepartments(prev => [...prev, newDept]);
  };

  const updateDepartment = (id: string, updates: Partial<DepartmentItem>) => {
    setDepartments(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const deleteDepartment = (id: string) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
  };

  const updateLibrary = (data: Partial<LibraryData>) => {
    setLibrary(prev => ({ ...prev, ...data }));
  };

  const updatePaymentPortal = (data: Partial<PaymentPortalData>) => {
    setPaymentPortal(prev => ({ ...prev, ...data }));
  };

  const submitGrievance = (submission: Omit<GrievanceSubmission, 'id' | 'referenceId' | 'submittedAt' | 'status'>) => {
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
    setGrievances(prev => [newGrievance, ...prev]);
    return ref;
  };

  const updateGrievanceStatus = (id: string, status: 'Pending' | 'Under Review' | 'Resolved') => {
    setGrievances(prev => prev.map(g => g.id === id ? { ...g, status } : g));
  };

  const resetAllToDefault = () => {
    setSiteConfig(initialSiteConfig);
    setSliderImages(initialSliderImages);
    setNewsItems(initialNewsItems);
    setEvents(initialEvents);
    setMediaItems(initialMediaItems);
    setSyllabusDocs(initialSyllabusDocs);
    setCalendarItems(initialCalendarItems);
    setAdmissions(initialAdmissions);
    setResearchProjects(initialResearchProjects);
    setGalleryItems(initialGalleryItems);
    setDownloads(initialDownloads);
    setCoordinator(initialCoordinator);
    setFacultyList(initialFaculty);
    setDepartments(initialDepartments);
    setLibrary(initialLibrary);
    setPaymentPortal(initialPaymentPortal);
    setGrievances(initialGrievances);
    localStorage.clear();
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
        activeView,
        setActiveView,
        academicTab,
        setAcademicTab,
        selectedNewsItem,
        setSelectedNewsItem,
        resetAllToDefault,
        isMenuOpen,
        setIsMenuOpen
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
