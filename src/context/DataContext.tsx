import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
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
import { db } from '../lib/firebase';
import { cleanForFirestore } from '../lib/sanitize';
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
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  academicTab: string;
  setAcademicTab: (tab: string) => void;
  selectedNewsItem: NewsItem | null;
  setSelectedNewsItem: (item: NewsItem | null) => void;
  resetAllToDefault: () => Promise<void>;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  isFirebaseConnected: boolean;
  isLoadingData: boolean;
  syncStatus: string;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const FIRESTORE_COLLECTION = 'mdrc_content';
const FIRESTORE_DOC_ID = 'main_store';

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(initialSiteConfig);
  const [sliderImages, setSliderImages] = useState<SliderImage[]>(initialSliderImages);
  const [newsItems, setNewsItems] = useState<NewsItem[]>(initialNewsItems);
  const [coordinator, setCoordinator] = useState<CoordinatorData>(initialCoordinator);
  const [facultyList, setFacultyList] = useState<FacultyMember[]>(initialFaculty);
  const [departments, setDepartments] = useState<DepartmentItem[]>(initialDepartments);
  const [library, setLibrary] = useState<LibraryData>(initialLibrary);
  const [paymentPortal, setPaymentPortal] = useState<PaymentPortalData>(initialPaymentPortal);
  const [grievances, setGrievances] = useState<GrievanceSubmission[]>(initialGrievances);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(initialMediaItems);
  const [syllabusDocs, setSyllabusDocs] = useState<SyllabusDocument[]>(initialSyllabusDocs);
  const [calendarItems, setCalendarItems] = useState<AcademicCalendarItem[]>(initialCalendarItems);
  const [admissions, setAdmissions] = useState<AdmissionNotification[]>(initialAdmissions);
  const [researchProjects, setResearchProjects] = useState<ResearchProject[]>(initialResearchProjects);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(initialGalleryItems);
  const [downloads, setDownloads] = useState<DownloadDocument[]>(initialDownloads);

  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [academicTab, setAcademicTab] = useState<string>('all');
  const [selectedNewsItem, setSelectedNewsItem] = useState<NewsItem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean>(true);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [syncStatus, setSyncStatus] = useState<string>('Connecting to Firebase...');

  // Real-time listener to Firestore
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const setupFirestoreSync = async () => {
      try {
        const docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
        
        // Initial fetch or bootstrap if document doesn't exist yet
        const docSnap = await getDoc(docRef);
        if (!docSnap.exists()) {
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
            updatedAt: new Date().toISOString()
          };
          await setDoc(docRef, initialData);
        }

        // Setup real-time listener for instant bidirectional sync
        unsubscribe = onSnapshot(docRef, (snap) => {
          if (snap.exists()) {
            const data = snap.data();
            if (data.siteConfig) setSiteConfig(data.siteConfig);
            if (data.sliderImages) setSliderImages(data.sliderImages);
            if (data.newsItems) setNewsItems(data.newsItems);
            if (data.coordinator) setCoordinator(data.coordinator);
            if (data.facultyList) setFacultyList(data.facultyList);
            if (data.departments) setDepartments(data.departments);
            if (data.library) setLibrary(data.library);
            if (data.paymentPortal) setPaymentPortal(data.paymentPortal);
            if (data.grievances) setGrievances(data.grievances);
            if (data.events) setEvents(data.events);
            if (data.mediaItems) setMediaItems(data.mediaItems);
            if (data.syllabusDocs) setSyllabusDocs(data.syllabusDocs);
            if (data.calendarItems) setCalendarItems(data.calendarItems);
            if (data.admissions) setAdmissions(data.admissions);
            if (data.researchProjects) setResearchProjects(data.researchProjects);
            if (data.galleryItems) setGalleryItems(data.galleryItems);
            if (data.downloads) setDownloads(data.downloads);

            setIsFirebaseConnected(true);
            setIsLoadingData(false);
            setSyncStatus('Live with Firestore');
          }
        }, (err) => {
          console.error('Firestore onSnapshot error:', err);
          setIsFirebaseConnected(false);
          setIsLoadingData(false);
          setSyncStatus('Local Cache Mode');
        });

      } catch (err) {
        console.error('Failed to initialize Firestore connection:', err);
        setIsFirebaseConnected(false);
        setIsLoadingData(false);
        setSyncStatus('Offline / Local Cache');
      }
    };

    setupFirestoreSync();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Generic helper to update a specific slice in Firestore
  const updateFirestoreField = useCallback(async (fieldName: string, value: unknown) => {
    try {
      const sanitized = cleanForFirestore(value);
      const docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
      await setDoc(docRef, {
        [fieldName]: sanitized,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      console.log(`[Firestore Success] Persisted ${fieldName} to collection ${FIRESTORE_COLLECTION}/${FIRESTORE_DOC_ID}`);
    } catch (err) {
      console.error(`[Firestore Failure] Error persisting ${fieldName} to Firestore:`, err);
      throw err;
    }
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
    const updated = grievances.map(g => g.id === id ? { ...g, status } : g);
    setGrievances(updated);
    await updateFirestoreField('grievances', updated);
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
        setIsMenuOpen,
        isFirebaseConnected,
        isLoadingData,
        syncStatus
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
