export interface SliderImage {
  id: string;
  slotNumber: string; // "IMG 01", "IMG 02", etc.
  title: string;
  caption?: string;
  imageUrl?: string; // empty means placeholder
}

export interface NewsItem {
  id: string;
  serialNumber: string; // "01", "02", etc.
  title: string;
  date: string;
  shortDescription: string;
  fullContent: string;
  externalLink?: string;
  isPinned?: boolean;
  attachmentName?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  specialisation?: string;
  email: string;
  phone?: string;
  photoUrl?: string;
  profileUrl?: string;
  category?: 'Center Incharge' | 'FYUGP' | 'General';
}

export interface CoordinatorData {
  name: string;
  designation: string;
  shortIntroduction: string;
  email: string;
  contact?: string;
  photoUrl?: string;
  department?: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
  code: string;
  disciplines: string[];
  overview: string;
}

export type Department = DepartmentItem;

export interface GrievanceSubmission {
  id: string;
  referenceId: string;
  name: string;
  email: string;
  contact: string;
  category: string;
  subject: string;
  message: string;
  attachmentName?: string;
  submittedAt: string;
  status: 'Pending' | 'Under Review' | 'Resolved';
}

export interface LibraryData {
  title: string;
  overview: string;
  portalUrl: string;
  resources: {
    name: string;
    description: string;
    link: string;
  }[];
  notices: string[];
}

export interface PaymentPortalData {
  portalUrl: string;
  description: string;
  bankName: string;
  supportedMethods: string[];
}

export interface SiteConfig {
  centreName: string;
  subTitle: string;
  universityName: string;
  universityUrl: string;
  aboutP1: string;
  aboutP2: string;
  officialEmail: string;
  officialPhone: string;
  campusLocation: string;
  syllabusUrl?: string;
  sections?: {
    showSlider?: boolean;
    showQuickAccess?: boolean;
    showLatestNews?: boolean;
    showHeroIntro?: boolean;
  };
}

export type ActiveView = 
  | 'home'
  | 'coordinator'
  | 'faculty'
  | 'grievances'
  | 'syllabus'
  | 'departments'
  | 'library'
  | 'payment-portal'
  | 'academics'
  | 'research'
  | 'admissions'
  | 'downloads'
  | 'gallery'
  | 'contact'
  | 'admin';
