export interface SliderImage {
  id: string;
  slotNumber: string; // "IMG 01", "IMG 02", etc.
  title: string;
  caption?: string;
  imageUrl?: string; // empty means placeholder
  showcaseText?: string; // Custom showcase label below image in bottom status bar
}

export interface NewsAttachment {
  id: string;
  name: string;
  url?: string;
  type?: string; // pdf, docx, image, etc.
  size?: string;
}

export interface NewsItem {
  id: string;
  serialNumber: string; // "01", "02", etc.
  title: string;
  date: string;
  category?: string; // "Academic", "Notice", "Event", "Circular", "Tender", "Admission"
  shortDescription: string;
  fullContent: string;
  externalLink?: string;
  isPinned?: boolean;
  isFeatured?: boolean;
  status?: 'published' | 'draft';
  attachmentName?: string;
  attachments?: NewsAttachment[];
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time?: string;
  venue?: string;
  category: string; // Workshop, Seminar, Conference, Orientation, Lecture
  description: string;
  registrationLink?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'document' | 'video';
  url: string;
  size?: string;
  fileType?: string;
  uploadedAt: string;
  tag?: string; // 'slider', 'news', 'faculty', 'document', 'gallery'
  slotNumber?: string; // "IMG 01", "IMG 02", etc. if assigned to slider
}

export interface SyllabusDocument {
  id: string;
  programme: string; // e.g. "B.Sc. (Honours)", "B.Sc. (Honours with Research)", "FYUGP Common"
  code: string;
  title: string;
  credits: number;
  semester: string;
  fileUrl?: string;
  fileName?: string;
  lastUpdated: string;
}

export interface AcademicCalendarItem {
  id: string;
  event: string;
  startDate: string;
  endDate?: string;
  semester?: string;
  category: string;
}

export interface AdmissionNotification {
  id: string;
  title: string;
  date: string;
  deadline: string;
  eligibility: string;
  status: 'open' | 'closed' | 'upcoming';
  link?: string;
  prospectusName?: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  investigator: string;
  department: string;
  fundingAgency: string;
  grantAmount?: string;
  duration: string;
  status: 'Ongoing' | 'Completed' | 'Approved';
}

export interface GalleryItem {
  id: string;
  title: string;
  type: 'image' | 'video';
  url: string;
  caption?: string;
  category: string;
  date: string;
}

export interface DownloadDocument {
  id: string;
  title: string;
  category: 'Forms' | 'Prospectus' | 'Academic' | 'Reports' | 'General';
  fileName: string;
  fileUrl?: string;
  fileSize?: string;
  date: string;
}

export interface OfficialFormItem {
  id: string;
  serial?: number | string;
  title: string;
  category: 'General Forms' | 'Library Forms' | 'Hostel Form' | 'ID Card Form';
  url: string;
  fileType: 'pdf' | 'google-form';
  description?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  specialisation?: string;
  email: string;
  phone?: string;
  contact?: string;
  photoUrl?: string;
  profileUrl?: string;
  category?: 'Center Incharge' | 'FYUGP' | 'General' | 'Core Science';
}

export interface CoordinatorData {
  name: string;
  designation: string;
  shortIntroduction: string;
  email: string;
  contact?: string;
  photoUrl?: string;
  department?: string;
  officeHours?: string;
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
  resolutionNotes?: string;
  resolutionImageUrl?: string;
  resolutionAttachmentName?: string;
  resolvedAt?: string;
  assignedOfficer?: string;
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
  helpline?: string;
}

export interface ContactEntry {
  id: string;
  role: string;
  phone: string;
  subtitle?: string;
  category?: string;
}

export interface EmailEntry {
  id: string;
  label: string;
  email: string;
  subtitle?: string;
}

export interface SocialLinks {
  facebook?: string;
  twitter?: string;
  youtube?: string;
  instagram?: string;
}

export interface SiteConfig {
  centreName: string;
  subTitle: string;
  universityName: string;
  universityUrl: string;
  universityGenesisUrl?: string;
  aboutP1: string;
  aboutP2: string;
  officialEmail: string;
  officialPhone: string;
  campusLocation: string;
  campusAddress?: string;
  contactsList?: ContactEntry[];
  emailsList?: EmailEntry[];
  syllabusUrl?: string;
  footerText?: string;
  officeHours?: string;
  socialLinks?: SocialLinks;
  sections?: {
    showSlider?: boolean;
    showQuickAccess?: boolean;
    showLatestNews?: boolean;
    showHeroIntro?: boolean;
    showSocialLinks?: boolean;
  };
}

export interface NavSubItem {
  id: string;
  label: string;
  view?: ActiveView | string;
  tab?: string;
  externalUrl?: string;
  isHidden?: boolean;
}

export interface NavCategory {
  id: string;
  title: string;
  iconName?: string; // 'Building2', 'GraduationCap', 'Users', 'Layers', 'FileText', 'FolderDown', 'Phone', 'UserCheck', 'BookOpen', etc.
  isHidden?: boolean;
  items: NavSubItem[];
}

export interface StudentRepresentative {
  id: string;
  name: string;
  role: string; // e.g., "Student Representative", "Council Secretary", "Batch Representative"
  department: string;
  batch?: string;
  batchOrSemester?: string;
  email?: string;
  phone?: string;
  photoUrl?: string;
  message?: string;
  bio?: string;
  status: 'active' | 'former' | 'alumni' | 'inactive';
}

export interface StudentInfo {
  id: string;
  name: string;
  rollNumber: string;
  department: string;
  programme: string; // e.g. "FYUGP - B.Sc. (Honours)", "Ph.D."
  semester: string; // e.g. "Semester 1", "Semester 3"
  email?: string;
  phone?: string;
  status: 'enrolled' | 'graduated' | 'on-leave';
  notes?: string;
}

export type ActiveView = 
  | 'home'
  | 'about'
  | 'vision'
  | 'coordinator'
  | 'faculty'
  | 'grievances'
  | 'syllabus'
  | 'departments'
  | 'undergraduate'
  | 'library'
  | 'payment-portal'
  | 'academics'
  | 'academic-structure'
  | 'bsc-honours'
  | 'bsc-research'
  | 'academic-overview'
  | 'research'
  | 'facilities'
  | 'admissions'
  | 'downloads'
  | 'forms'
  | 'gallery'
  | 'contact'
  | 'location'
  | 'important-contacts'
  | 'news'
  | 'notices'
  | 'academic-calendar'
  | 'prospectus'
  | 'admission-guidelines'
  | 'seat-matrix'
  | 'fee-structure'
  | 'how-to-apply'
  | 'privacy-policy'
  | 'students'
  | 'student-representative'
  | 'student-info'
  | 'admin';

