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
  ActiveView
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
  initialGrievances
} from '../data/initialData';

interface DataContextType {
  siteConfig: SiteConfig;
  updateSiteConfig: (config: Partial<SiteConfig>) => void;
  sliderImages: SliderImage[];
  updateSliderImage: (id: string, updates: Partial<SliderImage>) => void;
  newsItems: NewsItem[];
  addNewsItem: (item: Omit<NewsItem, 'id' | 'serialNumber'>) => void;
  updateNewsItem: (id: string, updates: Partial<NewsItem>) => void;
  deleteNewsItem: (id: string) => void;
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
        newsItems,
        addNewsItem,
        updateNewsItem,
        deleteNewsItem,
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
