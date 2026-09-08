import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useData } from '../context/DataContext';
import { ActiveView, NewsItem, FacultyMember, DepartmentItem } from '../types';
import {
  Search,
  X,
  ChevronRight,
  GraduationCap,
  Users,
  FileText,
  Calendar,
  Building2,
  FolderDown,
  Phone,
  CreditCard,
  CornerDownLeft,
  Compass,
  BookOpen,
  Sparkles,
  Info,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Layers,
  Clock,
  MapPin,
  Mail
} from 'lucide-react';

export interface SearchResultDetail {
  overview: string;
  highlights?: { label: string; value: string }[];
  keyPoints?: string[];
  actionLabel?: string;
  actionUrl?: string;
  isExternal?: boolean;
}

export interface SearchResultItem {
  id: string;
  serial: number;
  title: string;
  category: string;
  description: string;
  view: ActiveView;
  tab?: string;
  categoryId?: string;
  subItemId?: string;
  externalUrl?: string;
  newsItem?: NewsItem;
  departmentName?: string;
  facultyMember?: FacultyMember;
  keywords: string;
  details: SearchResultDetail;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const {
    navigateTo,
    setSelectedDepartment,
    setSelectedNewsItem,
    newsItems = [],
    facultyList = [],
    departments = [],
    syllabusDocs = [],
    downloads = [],
    admissions = [],
    studentRepresentatives = [],
    studentInfoList = [],
    navCategories = [],
    checkViewVisibility,
    coordinator,
    siteConfig
  } = useData();

  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedDetailItem, setSelectedDetailItem] = useState<SearchResultItem | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  // Focus input and lock scroll on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSubmittedQuery('');
      setHasSearched(false);
      setSelectedDetailItem(null);
      setSelectedIndex(0);
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Global keyboard shortcut (Escape to close or go back to results)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        if (selectedDetailItem) {
          // If viewing details, back to results first
          setSelectedDetailItem(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedDetailItem, onClose]);

  // Static portal navigation items with comprehensive details
  const staticPortalItems = useMemo<Omit<SearchResultItem, 'serial'>[]>(() => [
    {
      id: 'page-admission-guidelines',
      title: 'Admission Guidelines & Eligibility Criteria',
      category: 'Admissions',
      description: 'Official admission rules, eligibility norms, candidate selection procedure, and reservation policies.',
      view: 'admission-guidelines',
      keywords: 'admission guidelines eligibility criteria requirements qualifying marks quota reservation registration apply admission process dates',
      details: {
        overview: 'Official admission guidelines for Multidisciplinary Research Centre (MDRC), Nagaland University. Admissions follow academic merit and statutory reservation norms for all scientific and multidisciplinary undergraduate programmes.',
        highlights: [
          { label: 'Qualifying Stream', value: '10+2 / HSSLC Science' },
          { label: 'Academic Framework', value: 'NEP 2020 FYUGP' },
          { label: 'Reservation Policy', value: 'ST / SC / OBC / EWS / PWD Norms' },
          { label: 'Admission Mode', value: 'Merit-based with verification' }
        ],
        keyPoints: [
          'Applicants must have passed 10+2 or equivalent examination with recognized science subject combinations.',
          'Statutory reservation quotas are strictly adhered to as per Nagaland University and Government of India directives.',
          'Mandatory verification of original marksheets, admit cards, category certificates, and domicile documents prior to final admission.',
          'Candidates must ensure timely online registration and fee remittance before announced cut-off dates.'
        ],
        actionLabel: 'Open Admission Guidelines Page'
      }
    },
    {
      id: 'page-seat-matrix',
      title: 'Seat Matrix & Intake Capacity',
      category: 'Admissions',
      description: 'Department-wise intake limits, seat distribution, reservation quotas across Botany, Chemistry, Math, Physics, Zoology, English.',
      view: 'seat-matrix',
      keywords: 'seats seat matrix intake capacity distribution reservation quota admission numbers botany chemistry mathematics physics zoology english',
      details: {
        overview: 'Official intake capacity across academic disciplines at MDRC. Seats are structured to ensure optimal faculty-student mentorship and specialized laboratory access.',
        highlights: [
          { label: 'Disciplines', value: '6 Academic Disciplines' },
          { label: 'Biological Sciences', value: 'Botany & Zoology cohorts' },
          { label: 'Physical Sciences', value: 'Physics & Chemistry labs' },
          { label: 'Mathematical & Humanities', value: 'Math & English cohorts' }
        ],
        keyPoints: [
          'Intake capacity is balanced across Botany, Chemistry, Mathematics, Physics, Zoology, and English.',
          'Reservation quotas are allocated strictly adhering to university statutes.',
          'Discipline allocation is subject to merit rankings and candidate preferences during admission counseling.'
        ],
        actionLabel: 'View Complete Seat Matrix'
      }
    },
    {
      id: 'page-fee-structure',
      title: 'Fee Structure & Schedule of Fees',
      category: 'Admissions / Finance',
      description: 'Breakup of academic tuition fees, laboratory fees, examination fees, hostel charges, and payment schedules.',
      view: 'fee-structure',
      keywords: 'fees fee structure tuition hostel payment charges exam laboratory schedule installment cost',
      details: {
        overview: 'Official fee breakdown for undergraduate multidisciplinary programmes, detailing tuition, specialized laboratory usage, library deposits, and examination fees.',
        highlights: [
          { label: 'Payment Method', value: '100% Digital Payment' },
          { label: 'Receipt Generation', value: 'Instant Digital E-Receipt' },
          { label: 'Fee Components', value: 'Tuition, Lab, Library, Exam' }
        ],
        keyPoints: [
          'Semester tuition and laboratory caution fees are payable at the start of each semester.',
          'All payments must be completed electronically via the authorized university payment gateway.',
          'Concessions and fee exemptions apply to eligible scholarship recipients as per university rules.'
        ],
        actionLabel: 'Open Fee Structure Page'
      }
    },
    {
      id: 'page-payment-portal',
      title: 'Online Fee Payment Gateway',
      category: 'Finance / Portal',
      description: 'Secure university fee payment portal via SBI Collect, Net Banking, UPI, debit/credit cards with instant e-receipts.',
      view: 'payment-portal',
      keywords: 'payment fee online pay gateway sbi collect net banking upi transaction receipt fees dues challan',
      details: {
        overview: 'Official electronic payment gateway for student tuition fees, admission confirmation fees, semester examination dues, and hostel charges.',
        highlights: [
          { label: 'Payment Gateway', value: 'State Bank of India (SBI Collect)' },
          { label: 'Supported Modes', value: 'UPI, Net Banking, Debit/Credit Card' },
          { label: 'Security Standard', value: '256-bit SSL Encrypted Transaction' }
        ],
        keyPoints: [
          'Keep your Student Registration Number or Application Number ready before initiating payment.',
          'Download and print the computer-generated transaction receipt immediately after successful payment.',
          'If funds are deducted without a receipt, please allow 15 minutes for bank reconciliation before reattempting.'
        ],
        actionLabel: 'Go to Online Payment Gateway'
      }
    },
    {
      id: 'page-how-to-apply',
      title: 'How to Apply for Admissions',
      category: 'Admissions',
      description: 'Step-by-step application walkthrough, document checklist, photo/signature guidelines, and portal submission guide.',
      view: 'how-to-apply',
      keywords: 'how to apply admission application step by step instructions documents form registration portal guidelines submit',
      details: {
        overview: 'Complete procedural guide for prospective candidates applying for admissions into multidisciplinary undergraduate programmes at Nagaland University MDRC.',
        highlights: [
          { label: 'Application Mode', value: 'Online Submission' },
          { label: 'Mandatory Requisite', value: 'Active Mobile & Email ID' },
          { label: 'Required Documents', value: 'Marksheets, Certificates, Photo' }
        ],
        keyPoints: [
          'Step 1: Register on the portal with an active email address and phone number.',
          'Step 2: Complete personal, academic, and subject preference details accurately.',
          'Step 3: Upload scanned copies of required documents in the prescribed file size and format.',
          'Step 4: Pay the application processing fee online and preserve the acknowledgment slip.'
        ],
        actionLabel: 'Read Step-by-Step Application Guide'
      }
    },
    {
      id: 'page-undergraduate',
      title: 'Undergraduate Programmes (NEP 2020 FYUGP)',
      category: 'Academics',
      description: 'Four-year undergraduate programme framework featuring Major, Minor, Multidisciplinary, AEC, SEC, and VAC courses.',
      view: 'undergraduate',
      keywords: 'undergraduate programme fyugp nep 2020 bsc bachelor of science courses curriculum major minor credit framework',
      details: {
        overview: 'MDRC offers four-year undergraduate programmes framed under the National Education Policy (NEP) 2020, offering students flexible academic mobility and strong research exposure.',
        highlights: [
          { label: 'Degree Model', value: '4-Year FYUGP Framework' },
          { label: 'Credit Architecture', value: 'National Credit Framework (NCrF)' },
          { label: 'Course Spectrum', value: 'Major, Minor, Multidisciplinary, SEC, VAC' }
        ],
        keyPoints: [
          'Allows students to specialize in a primary Major while gaining interdisciplinary breadth through complementary Minors.',
          'Integrated Skill Enhancement Courses (SEC) and Value Addition Courses (VAC) foster practical career readiness.',
          'Academic credits are digitally logged through the Academic Bank of Credits (ABC).'
        ],
        actionLabel: 'Explore Undergraduate Programmes'
      }
    },
    {
      id: 'page-bsc-honours',
      title: 'B.Sc. (Honours) Academic Programme',
      category: 'Academics',
      description: '3-year / 4-year degree pathway with advanced core concentrations in scientific disciplines.',
      view: 'academics',
      tab: 'bsc-honours',
      keywords: 'bsc honours b.sc bachelor science honours degree curriculum courses semester syllabus',
      details: {
        overview: 'Advanced Bachelor of Science (Honours) degree curriculum providing in-depth theoretical and experimental scientific training across multiple natural science domains.',
        highlights: [
          { label: 'Programme Duration', value: '3 to 4 Years' },
          { label: 'Discipline Focus', value: 'Core Science Specializations' },
          { label: 'Practical Training', value: 'Weekly Laboratory Practicals' }
        ],
        keyPoints: [
          'Designed for students seeking mastery in laboratory sciences, theoretical analysis, and mathematical foundations.',
          'Offers comprehensive coverage of fundamental principles alongside contemporary multidisciplinary applications.',
          'Prepares graduates for postgraduate admissions, competitive examinations, and scientific industry roles.'
        ],
        actionLabel: 'View B.Sc. (Honours) Programme'
      }
    },
    {
      id: 'page-bsc-research',
      title: 'B.Sc. (Honours with Research) Programme',
      category: 'Academics',
      description: 'Fourth-year research track with specialized faculty mentorship, project dissertation, and lab thesis.',
      view: 'academics',
      tab: 'bsc-research',
      keywords: 'bsc honours with research dissertation thesis research project 4th year investigation laboratory',
      details: {
        overview: 'Prestigious fourth-year research track open to high-achieving undergraduates, featuring independent scientific research, faculty mentorship, and a written dissertation.',
        highlights: [
          { label: 'Eligibility', value: 'Cumulative Grade Threshold in Years 1–3' },
          { label: 'Core Component', value: 'Original Research Dissertation' },
          { label: 'Mentorship', value: 'Direct Faculty Lab Advisory' }
        ],
        keyPoints: [
          'Undergraduates conduct investigative experimental or computational research under faculty guidance.',
          'Culminates in a peer-reviewed research dissertation and defense viva voce.',
          'Direct pathway for direct entry into Ph.D. programmes as per UGC regulations.'
        ],
        actionLabel: 'View B.Sc. Research Track'
      }
    },
    {
      id: 'page-exit-options',
      title: 'Academic Structure & Multiple Exit Options',
      category: 'Academics',
      description: 'Multiple exit & entry pathways: Certificate (Year 1), Diploma (Year 2), Degree (Year 3), Honours/Research (Year 4).',
      view: 'academics',
      tab: 'exit-options',
      keywords: 'exit options multiple exit entry nep 2020 certificate diploma degree honours credit bank abc credits',
      details: {
        overview: 'Flexible multi-point entry and exit architecture mandated by NEP 2020, allowing students to earn certified credentials according to their completed credit milestones.',
        highlights: [
          { label: 'Year 1 Exit', value: 'Undergraduate Certificate' },
          { label: 'Year 2 Exit', value: 'Undergraduate Diploma' },
          { label: 'Year 3 Exit', value: 'Bachelor Degree' },
          { label: 'Year 4 Exit', value: 'Bachelor Degree (Honours / Research)' }
        ],
        keyPoints: [
          'Students who exit after Year 1 or Year 2 receive recognized university credentials and vocational skill credits.',
          'Re-entry is permitted within a specified timeframe to resume studies without credit forfeiture.',
          'All accumulated academic credits remain safely stored in the national Academic Bank of Credits (ABC).'
        ],
        actionLabel: 'Review Exit & Entry Options'
      }
    },
    {
      id: 'page-syllabus',
      title: 'Curriculum & Syllabi Portal',
      category: 'Academics',
      description: 'Download official course syllabi, semester credit allocations, course codes, and unit outlines.',
      view: 'syllabus',
      keywords: 'syllabus syllabi curriculum subjects courses course code units semesters nep 2020 modules download',
      details: {
        overview: 'Official repository of course syllabi and detailed semester-wise curriculum units for all academic disciplines taught at MDRC Nagaland University.',
        highlights: [
          { label: 'Framework', value: 'NEP 2020 Approved Curriculum' },
          { label: 'Format', value: 'Detailed Unit Outlines & Recommended Texts' },
          { label: 'Coverage', value: 'All 8 Semesters' }
        ],
        keyPoints: [
          'Provides complete breakdown of course learning objectives, contact hours, and credit weighting.',
          'Includes theory, practical laboratory syllabi, and continuous internal evaluation guidelines.',
          'Links directly to downloadable PDF copies of official university syllabus notifications.'
        ],
        actionLabel: 'Open Syllabus Portal'
      }
    },
    {
      id: 'page-news',
      title: 'Official News & Notices',
      category: 'Notices',
      description: 'Latest institutional updates, examination circulars, announcements, and press releases.',
      view: 'news',
      keywords: 'news notices circulars announcements press release official updates notifications alerts',
      details: {
        overview: 'Central bulletin board for institutional announcements, academic schedules, examination notifications, and student advisories at MDRC.',
        highlights: [
          { label: 'Frequency', value: 'Regular Official Updates' },
          { label: 'Scope', value: 'Admissions, Exams, Events, Administration' }
        ],
        keyPoints: [
          'Access verified official notifications issued by the Coordinator and Nagaland University administration.',
          'Includes circulars regarding examinations, holiday declarations, fee deadlines, and workshops.',
          'Searchable by categories such as Academic, Administrative, and Admissions.'
        ],
        actionLabel: 'View All Official Notices'
      }
    },
    {
      id: 'page-academic-calendar',
      title: 'Academic Calendar & Schedules',
      category: 'Notices / Academics',
      description: 'Semester timelines, admission dates, class commencement, internal assessment weeks, and holiday lists.',
      view: 'academic-calendar',
      keywords: 'academic calendar schedule dates semester holidays examination commencement timeline vacation',
      details: {
        overview: 'Official academic calendar outlining semester commencement, internal evaluation schedules, end-semester examinations, and recess periods.',
        highlights: [
          { label: 'Sessions', value: 'Odd & Even Semesters' },
          { label: 'Key Milestones', value: 'Registration, Sessional Tests, Final Exams' }
        ],
        keyPoints: [
          'Lists authoritative dates for class commencement, registration deadlines, and mid-term assessments.',
          'Outlines statutory university holidays, festival breaks, and winter/summer vacations.',
          'Crucial reference for students and faculty for planning academic progression.'
        ],
        actionLabel: 'View Academic Calendar'
      }
    },
    {
      id: 'page-prospectus',
      title: 'Prospectus & Information Brochure',
      category: 'Downloads',
      description: 'Official MDRC Nagaland University admission prospectus, campus regulations, and programme guides.',
      view: 'prospectus',
      keywords: 'prospectus brochure handbook bulletin guide download pdf admission details course list',
      details: {
        overview: 'Official institutional prospectus offering prospective candidates and guardians an in-depth look into MDRC academic programmes, code of conduct, and campus life.',
        highlights: [
          { label: 'Document Type', value: 'Annual Admission Prospectus' },
          { label: 'Format', value: 'Digital PDF Handbook' }
        ],
        keyPoints: [
          'Contains comprehensive discipline descriptions, faculty directory, and campus infrastructure details.',
          'Outlines student conduct regulations, anti-ragging mandates, and academic integrity policies.',
          'Provides complete contact directory of university administration and student support services.'
        ],
        actionLabel: 'Download Official Prospectus'
      }
    },
    {
      id: 'page-downloads',
      title: 'Application Forms & Proformas',
      category: 'Downloads',
      description: 'Standard downloadable application forms, library registration, hostel allotment, and ID card proformas.',
      view: 'downloads',
      keywords: 'downloads forms proforma library form hostel form id card requisition format application',
      details: {
        overview: 'Official forms repository containing downloadable proformas for student administrative requirements, identity card generation, and campus facilities.',
        highlights: [
          { label: 'Available Forms', value: 'Library, Hostel, ID Card, Leave Proformas' },
          { label: 'Format', value: 'Official Printable PDF Proformas' }
        ],
        keyPoints: [
          'Download official forms for library membership, laboratory clearance, and identity card issuance.',
          'Submit filled proformas with appropriate endorsements to the administrative desk.',
          'Ensures streamlined processing for student services and campus amenities.'
        ],
        actionLabel: 'Open Downloads & Forms'
      }
    },
    {
      id: 'page-coordinator',
      title: 'Coordinator’s Desk & Executive Profile',
      category: 'Administration',
      description: coordinator ? `${coordinator.name} — ${coordinator.designation}, leadership vision and center administration.` : 'Executive leadership, center coordinator, and administration contact.',
      view: 'coordinator',
      keywords: `coordinator director incharge leadership administration office ${coordinator?.name || ''} ${coordinator?.email || ''}`,
      details: {
        overview: `Executive message and administrative profile from the Coordinator of MDRC Nagaland University, emphasizing multidisciplinary scientific excellence and student innovation.`,
        highlights: [
          { label: 'Coordinator', value: coordinator?.name || 'Center Coordinator' },
          { label: 'Designation', value: coordinator?.designation || 'Head of Centre' },
          { label: 'Official Email', value: coordinator?.email || siteConfig?.officialEmail || 'mdrc@nagalanduniversity.ac.in' }
        ],
        keyPoints: [
          'Fosters collaborative scientific research across natural sciences and humanities disciplines.',
          'Oversees student academic welfare, laboratory infrastructure, and university statutory compliance.',
          'Direct channel for institutional collaborations, research grants, and high-level academic inquiries.'
        ],
        actionLabel: 'Visit Coordinator Desk'
      }
    },
    {
      id: 'page-faculty',
      title: 'Faculty & Academic Staff Directory',
      category: 'Faculty & Staff',
      description: 'Directory of professors, assistant professors, teaching staff with academic qualifications and research areas.',
      view: 'faculty',
      keywords: 'faculty teachers professors staff directory mentors academic instructors departments',
      details: {
        overview: 'Comprehensive roster of distinguished faculty members and academic instructors across all departments at MDRC Nagaland University.',
        highlights: [
          { label: 'Faculty Disciplines', value: 'Botany, Chemistry, Math, Physics, Zoology, English' },
          { label: 'Mentorship', value: 'Undergraduate Mentoring & Research Advisory' }
        ],
        keyPoints: [
          'Profiles feature academic qualifications, specialized research interests, and publications.',
          'Provides direct university contact email addresses for academic consultation.',
          'Dedicated instructors guiding theoretical coursework, lab experiments, and research dissertations.'
        ],
        actionLabel: 'View Faculty Directory'
      }
    },
    {
      id: 'page-departments',
      title: 'Academic Departments & Disciplines',
      category: 'Departments',
      description: 'Multidisciplinary academic disciplines including Botany, Chemistry, Mathematics, Physics, Zoology, and English.',
      view: 'departments',
      tab: 'Chemistry',
      keywords: 'departments disciplines subjects branches botany chemistry mathematics physics zoology english',
      details: {
        overview: 'Explore the academic disciplines housed at MDRC: Botany, Chemistry, Mathematics, Physics, Zoology, and English, each equipped with dedicated modern facilities.',
        highlights: [
          { label: 'Natural Sciences', value: 'Botany, Chemistry, Physics, Zoology' },
          { label: 'Formal & Humanities', value: 'Mathematics, English' },
          { label: 'Approach', value: 'Interdisciplinary Scientific Curriculum' }
        ],
        keyPoints: [
          'State-of-the-art laboratory infrastructure with modern instrumentation.',
          'Interactive seminar rooms, computer laboratories, and specialized scientific software.',
          'Close interdisciplinary collaboration enabling students to explore intersecting fields of research.'
        ],
        actionLabel: 'Browse All Departments'
      }
    },
    {
      id: 'page-grievances',
      title: 'Feedback & Grievance Redressal Portal',
      category: 'Support',
      description: 'Submit student or institutional grievances online with automated tracking and resolution updates.',
      view: 'grievances',
      keywords: 'grievance complaint feedback redressal student problem issue ticket reference status help',
      details: {
        overview: 'Transparent online mechanism for students, faculty, and stakeholders to register concerns or feedback for prompt and impartial resolution.',
        highlights: [
          { label: 'Redressal Cell', value: 'University Grievance Redressal Committee' },
          { label: 'Tracking', value: 'Online Ticket Reference Number' },
          { label: 'Confidentiality', value: 'Strictly Protected' }
        ],
        keyPoints: [
          'Submit grievances regarding academic matters, examination issues, or campus amenities.',
          'All submissions are reviewed impartially by designated university committee officers.',
          'Periodic status updates and resolution notices are communicated directly to the applicant.'
        ],
        actionLabel: 'Open Grievance Redressal Portal'
      }
    },
    {
      id: 'page-contact',
      title: 'Contact MDRC Information Desk',
      category: 'Contact',
      description: `Official campus communication desk: ${siteConfig?.officialEmail || 'mdrc@nagalanduniversity.ac.in'}`,
      view: 'contact',
      keywords: 'contact phone telephone email address enquiry helpdesk support location reach us',
      details: {
        overview: 'Primary contact point for general inquiries, admissions assistance, academic verifications, and institutional correspondence.',
        highlights: [
          { label: 'Campus', value: siteConfig?.campusLocation || 'Nagaland University Campus' },
          { label: 'Official Email', value: siteConfig?.officialEmail || 'mdrc@nagalanduniversity.ac.in' },
          { label: 'Office Hours', value: 'Monday – Friday, 9:30 AM – 4:30 PM' }
        ],
        keyPoints: [
          'Reach administrative officers for admission inquiries and certificate verification.',
          'Locate campus administrative offices, student facilitation counters, and helpdesks.',
          'Direct email correspondence for institutional inquiries.'
        ],
        actionLabel: 'View Contact Information'
      }
    },
    {
      id: 'page-location',
      title: 'Campus Location & Physical Address',
      category: 'Contact',
      description: `${siteConfig?.campusLocation || 'Nagaland University Campus'} — geographical location, campus maps, and access route.`,
      view: 'location',
      keywords: 'location address campus map directions route reached kohima lumami nagaland university',
      details: {
        overview: 'Physical geographical location and travel accessibility details for the Multidisciplinary Research Centre at Nagaland University.',
        highlights: [
          { label: 'Location', value: siteConfig?.campusLocation || 'Nagaland University Campus' },
          { label: 'Access', value: 'Well connected via state highways and public transit' }
        ],
        keyPoints: [
          'Convenient road access from major urban hubs in Nagaland.',
          'Detailed campus layout maps to assist visitors, prospective students, and delegates.',
          'Security checkpoint guidelines for visitors upon entry.'
        ],
        actionLabel: 'View Campus Location & Map'
      }
    },
    {
      id: 'page-important-contacts',
      title: 'Important Contacts & Phone Directory',
      category: 'Contact',
      description: 'University emergency helplines, administrative officers, admissions desk, and technical support numbers.',
      view: 'important-contacts',
      keywords: 'important contacts phone directory telephone mobile numbers helpline emergency administration',
      details: {
        overview: 'Essential telephone directory featuring key university officers, emergency helplines, security desk, and academic support desks.',
        highlights: [
          { label: 'Helplines', value: 'Admissions, Anti-Ragging, Security, IT Support' },
          { label: 'Authority', value: 'Nagaland University Central Administration' }
        ],
        keyPoints: [
          'Direct contact numbers for the Coordinator’s office and student welfare officer.',
          'Emergency security and campus medical clinic helpline numbers available 24/7.',
          'IT helpdesk contact for portal issues and online payment inquiries.'
        ],
        actionLabel: 'Open Important Contacts Directory'
      }
    },
    {
      id: 'page-student-representatives',
      title: 'Student Representatives & Council',
      category: 'Students',
      description: 'Official student council leaders, batch representatives, and departmental delegates at MDRC, Nagaland University.',
      view: 'students',
      tab: 'representatives',
      categoryId: 'students',
      subItemId: 'stu-sub-1',
      keywords: 'student representative students representatives council leadership batch delegate student affairs',
      details: {
        overview: 'Official student representatives and council leadership advocating for students across multidisciplinary departments at MDRC Nagaland University.',
        highlights: [
          { label: 'Body', value: 'Student Council' },
          { label: 'Role', value: 'Student Leadership & Academic Delegation' }
        ],
        keyPoints: [
          'Serves as the vital link between the student body and centre administration.',
          'Coordinates academic activities, student forums, and interdisciplinary events.',
          'Provides peer mentorship and batch assistance for new entrants.'
        ],
        actionLabel: 'View Student Representatives'
      }
    },
    {
      id: 'page-student-info',
      title: 'Student Information & Registry Directory',
      category: 'Students',
      description: 'Official student enrollment database, semester registries, roll numbers, and academic records.',
      view: 'student-info',
      tab: 'info',
      categoryId: 'students',
      subItemId: 'stu-sub-2',
      keywords: 'student info students directory roll number enrollment records semester register',
      details: {
        overview: 'Official student academic directory and roll registry at MDRC Nagaland University.',
        highlights: [
          { label: 'Registry', value: 'Student Enrollment Database' },
          { label: 'Coverage', value: 'Active Student Cohorts' }
        ],
        keyPoints: [
          'Contains verified student roll numbers, departments, programmes, and academic semesters.',
          'Maintained under the authority of MDRC and Nagaland University administration.'
        ],
        actionLabel: 'Open Student Info Directory'
      }
    }
  ], [coordinator, siteConfig]);

  // Dynamic helper to check if a navigation item, view, or category is visible or hidden in the Admin Panel
  const isSubItemVisible = useCallback((opts: {
    view?: ActiveView | string;
    tab?: string;
    categoryId?: string;
    subItemId?: string;
    label?: string;
    departmentName?: string;
  }): boolean => {
    if (!navCategories || navCategories.length === 0) return true;

    // 1. Direct match with parent category ID or Title
    if (opts.categoryId) {
      const parentCat = navCategories.find(
        c => c.id.toLowerCase() === opts.categoryId!.toLowerCase() || c.title.toLowerCase() === opts.categoryId!.toLowerCase()
      );
      if (parentCat && parentCat.isHidden) {
        return false;
      }
    }

    // 2. Specific student section visibility logic (Student Council / Info)
    const isStudentTarget =
      opts.view === 'students' ||
      opts.view === 'student-representative' ||
      opts.view === 'student-info' ||
      opts.categoryId === 'students' ||
      opts.tab === 'representative' ||
      opts.tab === 'representatives' ||
      opts.tab === 'info';

    if (isStudentTarget) {
      const studentsCat = navCategories.find(c => c.id === 'students' || c.title.toLowerCase() === 'students');
      if (studentsCat && studentsCat.isHidden) {
        return false;
      }

      // Check subcategory: Student Representatives
      if (
        opts.view === 'student-representative' ||
        opts.tab === 'representative' ||
        opts.tab === 'representatives' ||
        opts.subItemId === 'stu-sub-1'
      ) {
        const repSub = studentsCat?.items?.find(i =>
          i.id === 'stu-sub-1' ||
          i.view === 'student-representative' ||
          i.tab === 'representative' ||
          i.label.toLowerCase().includes('representative')
        );
        if (repSub && repSub.isHidden) return false;
      }

      // Check subcategory: Student Info Directory
      if (
        opts.view === 'student-info' ||
        opts.tab === 'info' ||
        opts.subItemId === 'stu-sub-2'
      ) {
        const infoSub = studentsCat?.items?.find(i =>
          i.id === 'stu-sub-2' ||
          i.view === 'student-info' ||
          i.tab === 'info' ||
          i.label.toLowerCase().includes('info')
        );
        if (infoSub && infoSub.isHidden) return false;
      }
    }

    // 3. Departments view & individual discipline subcategories (Botany, Chemistry, Physics, etc.)
    if (opts.view === 'departments' && (opts.departmentName || opts.tab)) {
      const deptName = (opts.departmentName || opts.tab || '').toLowerCase().trim();
      const deptCat = navCategories.find(c => c.id === 'departments' || c.title.toLowerCase().includes('department'));
      if (deptCat && deptCat.isHidden) {
        return false;
      }
      if (deptCat && deptCat.items) {
        const matchingSub = deptCat.items.find(i =>
          i.tab?.toLowerCase() === deptName ||
          i.label.toLowerCase() === deptName ||
          i.label.toLowerCase().includes(deptName)
        );
        if (matchingSub && matchingSub.isHidden) {
          return false;
        }
      }
    }

    // 4. If explicit subItemId is provided, check its parent category & subitem isHidden flag
    if (opts.subItemId) {
      for (const cat of navCategories) {
        const foundItem = (cat.items || []).find(i => i.id === opts.subItemId);
        if (foundItem) {
          if (cat.isHidden || foundItem.isHidden) return false;
          return true;
        }
      }
    }

    // 5. Check if this view and tab exists in navCategories structure
    if (opts.view) {
      const categoriesContainingView = navCategories.filter(cat =>
        (cat.items || []).some(item => {
          if (opts.tab && item.tab && item.tab !== opts.tab) return false;
          return item.view === opts.view;
        })
      );

      if (categoriesContainingView.length > 0) {
        const hasVisibleParentAndSub = categoriesContainingView.some(cat =>
          !cat.isHidden && (cat.items || []).some(item => {
            if (item.isHidden) return false;
            if (opts.tab && item.tab && item.tab !== opts.tab) return false;
            return item.view === opts.view;
          })
        );
        if (!hasVisibleParentAndSub) {
          return false;
        }
      }
    }

    // 6. DataContext checkViewVisibility fallback
    if (opts.view && typeof checkViewVisibility === 'function') {
      const vis = checkViewVisibility(opts.view as ActiveView);
      if (vis.isHidden) return false;
    }

    return true;
  }, [navCategories, checkViewVisibility]);

  // Build comprehensive searchable dataset filtered strictly by admin visibility settings
  const allSearchableItems = useMemo<SearchResultItem[]>(() => {
    const items: Omit<SearchResultItem, 'serial'>[] = [];

    // 1. Filter static portal items that are currently visible
    staticPortalItems.forEach((item) => {
      const isVisible = isSubItemVisible({
        view: item.view,
        tab: item.tab,
        categoryId: item.categoryId || (item.view === 'students' || item.view === 'student-representative' || item.view === 'student-info' ? 'students' : undefined),
        subItemId: item.subItemId
      });
      if (isVisible) {
        items.push(item);
      }
    });

    // 2. Add individual departments only if visible
    departments.forEach((dept) => {
      const isVisible = isSubItemVisible({
        view: 'departments',
        tab: dept.name,
        departmentName: dept.name,
        categoryId: 'departments'
      });
      if (isVisible) {
        items.push({
          id: `dept-${dept.id || dept.name}`,
          title: `Department of ${dept.name}`,
          category: 'Department',
          description: dept.overview || `Academic discipline of ${dept.name} offering undergraduate study and research facilities.`,
          view: 'departments',
          tab: dept.name,
          departmentName: dept.name,
          categoryId: 'departments',
          keywords: `department ${dept.name} ${dept.code || ''} ${dept.disciplines?.join(' ') || ''} ${dept.overview || ''}`,
          details: {
            overview: dept.overview || `The Department of ${dept.name} at MDRC provides comprehensive undergraduate instruction, specialized experimental laboratories, and interdisciplinary research mentorship.`,
            highlights: [
              { label: 'Discipline', value: dept.name },
              { label: 'Curriculum', value: 'NEP 2020 FYUGP Aligned' },
              { label: 'Facilities', value: 'Modern Laboratories & Equipment' }
            ],
            keyPoints: [
              `Offers comprehensive Major and Minor course sequences in ${dept.name}.`,
              'Features hands-on experimental sessions and scientific laboratory investigations.',
              'Faculty members actively guide undergraduate research projects and dissertations.'
            ],
            actionLabel: `Open Department of ${dept.name} Page`
          }
        });
      }
    });

    // 3. Add faculty members only if teaching faculty section is visible
    if (isSubItemVisible({ view: 'faculty', categoryId: 'faculty', subItemId: 'fac-2' })) {
      facultyList.forEach((fac) => {
        items.push({
          id: `fac-${fac.id}`,
          title: `${fac.name} (${fac.designation})`,
          category: 'Faculty',
          description: `Department of ${fac.department}${fac.specialisation ? ` • Specialisation: ${fac.specialisation}` : ''}${fac.email ? ` • ${fac.email}` : ''}`,
          view: 'faculty',
          facultyMember: fac,
          categoryId: 'faculty',
          subItemId: 'fac-2',
          keywords: `faculty teacher professor ${fac.name} ${fac.designation} ${fac.department} ${fac.specialisation || ''} ${fac.email || ''}`,
          details: {
            overview: `${fac.name} is ${fac.designation} in the Department of ${fac.department} at Multidisciplinary Research Centre (MDRC), Nagaland University.`,
            highlights: [
              { label: 'Designation', value: fac.designation },
              { label: 'Department', value: fac.department },
              { label: 'Specialisation', value: fac.specialisation || 'Natural Sciences' },
              { label: 'Email', value: fac.email || 'Contact via university portal' }
            ],
            keyPoints: [
              `Conducts undergraduate lectures, laboratory tutorials, and continuous assessments in ${fac.department}.`,
              fac.specialisation ? `Research focus and academic specialization in: ${fac.specialisation}.` : 'Engages in interdisciplinary scientific investigation and academic mentorship.',
              'Available for student academic consultation and research dissertation guidance.'
            ],
            actionLabel: `View Faculty Profile`
          }
        });
      });
    }

    // 4. Add dynamic news & notices only if news section is visible
    if (isSubItemVisible({ view: 'news', categoryId: 'downloads', subItemId: 'down-1' })) {
      newsItems.forEach((news) => {
        items.push({
          id: `news-${news.id}`,
          title: news.title,
          category: news.category ? `Notice: ${news.category}` : 'Official Notice',
          description: `${news.date ? `Date: ${news.date} — ` : ''}${news.shortDescription || news.title}`,
          view: 'news',
          newsItem: news,
          categoryId: 'downloads',
          subItemId: 'down-1',
          keywords: `news notice circular announcement update ${news.title} ${news.category || ''} ${news.shortDescription || ''} ${news.date || ''}`,
          details: {
            overview: news.shortDescription || news.title,
            highlights: [
              { label: 'Published Date', value: news.date || 'Current Session' },
              { label: 'Category', value: news.category || 'Official Notification' }
            ],
            keyPoints: [
              news.fullContent ? news.fullContent.substring(0, 240) + '...' : 'Refer to the official notification for complete details, instructions, and annexures.',
              'Issued under the authority of Multidisciplinary Research Centre, Nagaland University.'
            ],
            actionLabel: 'Read Complete Notice'
          }
        });
      });
    }

    // 5. Add syllabus documents only if syllabus section is visible
    if (isSubItemVisible({ view: 'syllabus', categoryId: 'academics', subItemId: 'acad-5' })) {
      syllabusDocs.forEach((syl) => {
        items.push({
          id: `syl-${syl.id}`,
          title: `${syl.title} (${syl.code || syl.programme})`,
          category: 'Syllabus',
          description: `Programme: ${syl.programme}${syl.semester ? ` • Semester: ${syl.semester}` : ''}${syl.credits ? ` • ${syl.credits} Credits` : ''}`,
          view: 'syllabus',
          categoryId: 'academics',
          subItemId: 'acad-5',
          keywords: `syllabus course curriculum ${syl.title} ${syl.code} ${syl.programme} ${syl.semester || ''}`,
          details: {
            overview: `Detailed syllabus document for ${syl.title}. Outlines module units, lecture distribution, practical assessments, and references.`,
            highlights: [
              { label: 'Course Code', value: syl.code || 'Standard Course' },
              { label: 'Programme', value: syl.programme },
              { label: 'Semester', value: syl.semester || 'All Semesters' },
              { label: 'Credits', value: syl.credits ? `${syl.credits} Credits` : 'As prescribed' }
            ],
            keyPoints: [
              'Outlines theoretical lecture units, examination patterns, and internal assessments.',
              'Prescribes recommended standard reference books and laboratory manual protocols.'
            ],
            actionLabel: 'View Course Syllabus'
          }
        });
      });
    }

    // 6. Add downloadable documents only if downloads section is visible
    if (isSubItemVisible({ view: 'downloads', categoryId: 'downloads', subItemId: 'down-4' })) {
      downloads.forEach((doc) => {
        items.push({
          id: `doc-${doc.id}`,
          title: doc.title,
          category: doc.category ? `Download: ${doc.category}` : 'Downloads',
          description: `Official Document: ${doc.fileName}${doc.fileSize ? ` (${doc.fileSize})` : ''}`,
          view: 'downloads',
          categoryId: 'downloads',
          subItemId: 'down-4',
          keywords: `download document file pdf ${doc.title} ${doc.category || ''} ${doc.fileName || ''}`,
          details: {
            overview: `Official downloadable file: "${doc.title}". File name: ${doc.fileName}${doc.fileSize ? ` (${doc.fileSize})` : ''}.`,
            highlights: [
              { label: 'File Name', value: doc.fileName },
              { label: 'Category', value: doc.category || 'General Form' },
              { label: 'Size', value: doc.fileSize || 'Standard PDF' }
            ],
            keyPoints: [
              'Printable official format for university administrative submissions.',
              'Ensure all fields are completed legibly before physical submission.'
            ],
            actionLabel: 'Open Downloads Section'
          }
        });
      });
    }

    // 7. Add admission notifications only if admission section is visible
    if (isSubItemVisible({ view: 'admission-guidelines', categoryId: 'admissions', subItemId: 'adm-1' })) {
      admissions.forEach((adm) => {
        items.push({
          id: `adm-${adm.id}`,
          title: adm.title,
          category: 'Admission Alert',
          description: `Eligibility: ${adm.eligibility || 'Refer to guidelines'}${adm.deadline ? ` • Deadline: ${adm.deadline}` : ''}`,
          view: 'admission-guidelines',
          categoryId: 'admissions',
          subItemId: 'adm-1',
          keywords: `admission apply eligibility deadline intake quota ${adm.title} ${adm.eligibility || ''}`,
          details: {
            overview: `Official admission alert: ${adm.title}.`,
            highlights: [
              { label: 'Status', value: 'Active Admission Notice' },
              { label: 'Eligibility', value: adm.eligibility || '10+2 Science criteria' },
              { label: 'Deadline', value: adm.deadline || 'Announced on portal' }
            ],
            keyPoints: [
              'Eligible candidates are advised to verify criteria and submit applications promptly.',
              'Adherence to published deadlines is strictly mandatory.'
            ],
            actionLabel: 'View Admission Details'
          }
        });
      });
    }

    // 8. Add student representatives only if student representatives section is visible
    if (isSubItemVisible({ view: 'student-representative', tab: 'representative', categoryId: 'students', subItemId: 'stu-sub-1' })) {
      studentRepresentatives.forEach((rep) => {
        items.push({
          id: `rep-${rep.id}`,
          title: `${rep.name} — ${rep.role}`,
          category: 'Student Representative',
          description: `Dept. of ${rep.department} • Batch: ${rep.batch || rep.batchOrSemester || 'Current'} • ${rep.status === 'former' ? 'Former' : 'Active'}`,
          view: 'students',
          tab: 'representatives',
          categoryId: 'students',
          subItemId: 'stu-sub-1',
          keywords: `student representative ${rep.name} ${rep.role} ${rep.department} ${rep.batch || ''} ${rep.batchOrSemester || ''} council`,
          details: {
            overview: `${rep.name} serves as ${rep.role} for the Department of ${rep.department} at MDRC, Nagaland University.`,
            highlights: [
              { label: 'Role', value: rep.role },
              { label: 'Department', value: rep.department },
              { label: 'Batch', value: rep.batch || rep.batchOrSemester || 'N/A' },
              { label: 'Status', value: rep.status === 'former' ? 'Former' : 'Active' }
            ],
            keyPoints: [
              rep.message || rep.bio || `${rep.name} represents students of Department of ${rep.department}.`,
              rep.email ? `Email: ${rep.email}` : 'Contact through student representative desk.',
              rep.phone ? `Phone: ${rep.phone}` : 'Available during academic consultation hours.'
            ],
            actionLabel: 'View Student Representative'
          }
        });
      });
    }

    // 9. Add student directory records only if student info section is visible
    if (isSubItemVisible({ view: 'student-info', tab: 'info', categoryId: 'students', subItemId: 'stu-sub-2' })) {
      studentInfoList.forEach((stu) => {
        items.push({
          id: `stu-${stu.id}`,
          title: `${stu.name} (${stu.rollNumber})`,
          category: 'Student Directory',
          description: `Roll: ${stu.rollNumber} • Dept: ${stu.department} • ${stu.programme} (${stu.semester})`,
          view: 'students',
          tab: 'info',
          categoryId: 'students',
          subItemId: 'stu-sub-2',
          keywords: `student info roll number ${stu.name} ${stu.rollNumber} ${stu.department} ${stu.programme} ${stu.semester} ${stu.email || ''}`,
          details: {
            overview: `Enrolled student record for ${stu.name} (Roll No: ${stu.rollNumber}) in Department of ${stu.department}.`,
            highlights: [
              { label: 'Roll Number', value: stu.rollNumber },
              { label: 'Department', value: stu.department },
              { label: 'Programme', value: stu.programme },
              { label: 'Semester', value: stu.semester }
            ],
            keyPoints: [
              `Status: ${stu.status.toUpperCase()}`,
              stu.email ? `Email: ${stu.email}` : 'Contact via department administration desk.'
            ],
            actionLabel: 'View Student Details'
          }
        });
      });
    }

    // 10. Add any custom navigation subitems created by admin that are unhidden
    (navCategories || []).forEach((cat) => {
      if (!cat.isHidden) {
        (cat.items || []).forEach((subItem) => {
          if (!subItem.isHidden) {
            const isAlreadyIndexed = items.some(
              (i) => i.id === subItem.id || (subItem.view && i.view === subItem.view && (!subItem.tab || i.tab === subItem.tab))
            );
            if (!isAlreadyIndexed) {
              items.push({
                id: `custom-nav-${subItem.id}`,
                title: subItem.label,
                category: cat.title,
                description: subItem.externalUrl ? `Official External Link: ${subItem.label}` : `Section: ${subItem.label} under ${cat.title}`,
                view: (subItem.view as ActiveView) || 'home',
                tab: subItem.tab,
                externalUrl: subItem.externalUrl,
                categoryId: cat.id,
                subItemId: subItem.id,
                keywords: `${subItem.label} ${cat.title} ${subItem.tab || ''} navigation link`,
                details: {
                  overview: `Official portal link: ${subItem.label} under ${cat.title}.`,
                  highlights: [
                    { label: 'Category', value: cat.title },
                    { label: 'Destination', value: subItem.externalUrl ? 'External Portal' : 'MDRC Section' }
                  ],
                  keyPoints: [
                    subItem.externalUrl ? `Direct link: ${subItem.externalUrl}` : `Navigate to ${subItem.label}.`
                  ],
                  actionLabel: subItem.externalUrl ? `Open ${subItem.label}` : `Navigate to ${subItem.label}`
                }
              });
            }
          }
        });
      }
    });

    // Assign sequential serial numbers
    return items.map((item, idx) => ({
      ...item,
      serial: idx + 1
    }));
  }, [
    staticPortalItems,
    departments,
    facultyList,
    newsItems,
    syllabusDocs,
    downloads,
    admissions,
    studentRepresentatives,
    studentInfoList,
    navCategories,
    isSubItemVisible
  ]);

  // Execute Search on submit
  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setSubmittedQuery(trimmed);
    setHasSearched(true);
    setSelectedDetailItem(null);
    setSelectedIndex(0);
  };

  // Quick suggestion click
  const handleSuggestionClick = (suggestionText: string) => {
    setQuery(suggestionText);
    setSubmittedQuery(suggestionText);
    setHasSearched(true);
    setSelectedDetailItem(null);
    setSelectedIndex(0);
  };

  // Filtered results based on SUBMITTED query
  const searchResults = useMemo<SearchResultItem[]>(() => {
    if (!hasSearched || !submittedQuery.trim()) {
      return [];
    }

    const trimmed = submittedQuery.trim().toLowerCase();
    const queryTerms = trimmed.split(/\s+/).filter(Boolean);

    const matches = allSearchableItems.filter((item) => {
      const searchBlob = `${item.title} ${item.category} ${item.description} ${item.keywords}`.toLowerCase();
      // Require all entered terms to be present in the item blob
      return queryTerms.every((term) => searchBlob.includes(term));
    });

    // Re-index serials starting from 1 for the filtered list
    return matches.map((item, index) => ({
      ...item,
      serial: index + 1
    }));
  }, [hasSearched, submittedQuery, allSearchableItems]);

  // Handle keyboard navigation inside results list
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (selectedDetailItem) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedDetailItem(null);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (searchResults.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % searchResults.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (searchResults.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + searchResults.length) % searchResults.length);
      }
    } else if (e.key === 'Enter') {
      // If user is typing and hasn't submitted yet, the form submit handles it.
      // If results are showing and user hits enter on a selected card:
      if (hasSearched && searchResults.length > 0 && searchResults[selectedIndex]) {
        e.preventDefault();
        setSelectedDetailItem(searchResults[selectedIndex]);
      }
    }
  };

  // Scroll selected item into view
  useEffect(() => {
    if (!selectedDetailItem && resultsContainerRef.current) {
      const selectedEl = resultsContainerRef.current.querySelector<HTMLElement>(`[data-index="${selectedIndex}"]`);
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex, selectedDetailItem]);

  // User selects an option from the available results to see its details
  const handleSelectOption = (item: SearchResultItem) => {
    setSelectedDetailItem(item);
  };

  // User clicks the primary action inside the details view to open the page
  const handleGoToPage = (item: SearchResultItem) => {
    onClose();

    if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (item.departmentName) {
      setSelectedDepartment(item.departmentName);
    }
    if (item.newsItem) {
      setSelectedNewsItem(item.newsItem);
    }

    navigateTo(item.view, item.tab);

    // Smooth scroll to top of destination page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const rawSuggestions = [
    { label: 'Admission', query: 'admission', view: 'admission-guidelines', categoryId: 'admissions' },
    { label: 'Syllabus', query: 'syllabus', view: 'syllabus', categoryId: 'academics' },
    { label: 'Fee Structure', query: 'fee', view: 'fee-structure', categoryId: 'admissions' },
    { label: 'Chemistry', query: 'chemistry', view: 'departments', tab: 'Chemistry', categoryId: 'departments' },
    { label: 'Physics', query: 'physics', view: 'departments', tab: 'Physics', categoryId: 'departments' },
    { label: 'Faculty Directory', query: 'faculty', view: 'faculty', categoryId: 'faculty' },
    { label: 'Notices & Circulars', query: 'notice', view: 'news', categoryId: 'downloads' },
    { label: 'Academic Calendar', query: 'calendar', view: 'academic-calendar', categoryId: 'downloads' },
    { label: 'Payment Gateway', query: 'payment', view: 'payment-portal', categoryId: 'admissions' },
    { label: 'Contact Helpdesk', query: 'contact', view: 'contact', categoryId: 'contact' },
    { label: 'Student Representatives', query: 'student', view: 'student-representative', categoryId: 'students' }
  ];

  const popularSuggestions = useMemo(() => {
    return rawSuggestions.filter(sug =>
      isSubItemVisible({
        view: sug.view,
        tab: sug.tab,
        categoryId: sug.categoryId
      })
    );
  }, [rawSuggestions, isSubItemVisible]);

  if (!isOpen) return null;

  return (
    <div
      id="search-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 sm:pt-14 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="search-modal-container"
        className="w-full max-w-2xl bg-slate-900 border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-slate-100 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Input Bar with Search Button */}
        <div className="p-3 sm:p-4 border-b border-white/[0.08] bg-slate-900/95">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type to search (e.g. admission, syllabus, chemistry, fees)..."
                className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl pl-10 pr-9 py-2.5 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 transition-all"
                aria-label="Search MDRC portal"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSubmittedQuery('');
                    setHasSearched(false);
                    setSelectedDetailItem(null);
                    inputRef.current?.focus();
                  }}
                  className="absolute right-2.5 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Hit Search Button */}
            <button
              type="submit"
              disabled={!query.trim()}
              className="px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-blue-900/30 flex-shrink-0"
              title="Hit search to see available results"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </button>

            {/* Close ESC Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 sm:px-2.5 sm:py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer flex-shrink-0"
              title="Close modal (Esc)"
            >
              <X className="w-4 h-4 sm:hidden" />
              <span className="hidden sm:inline">Esc</span>
            </button>
          </form>
        </div>

        {/* Results Container / Details Container */}
        <div 
          ref={resultsContainerRef} 
          className="flex-1 overflow-y-auto divide-y divide-white/[0.04] max-h-[62vh] p-3 sm:p-4"
        >
          {/* VIEW A: DETAIL SCREEN (User clicked a particular result to see full details) */}
          {selectedDetailItem ? (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Back navigation & Category Tag */}
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
                <button
                  onClick={() => setSelectedDetailItem(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white border border-white/[0.08] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to available results</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    Option {selectedDetailItem.serial < 10 ? `0${selectedDetailItem.serial}` : selectedDetailItem.serial}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-white/[0.06] text-slate-300 border border-white/[0.08]">
                    {selectedDetailItem.category}
                  </span>
                </div>
              </div>

              {/* Title & Overview */}
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                  {selectedDetailItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedDetailItem.details.overview}
                </p>
              </div>

              {/* Highlights Matrix (if available) */}
              {selectedDetailItem.details.highlights && selectedDetailItem.details.highlights.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {selectedDetailItem.details.highlights.map((hl, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-center"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                        {hl.label}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-white">
                        {hl.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Details & Points */}
              {selectedDetailItem.details.keyPoints && selectedDetailItem.details.keyPoints.length > 0 && (
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>Key Particulars & Instructions</span>
                  </h4>
                  <div className="space-y-2">
                    {selectedDetailItem.details.keyPoints.map((pt, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 sm:p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs text-slate-300 leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Primary Action Button */}
              <div className="pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedDetailItem(null)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  ← Choose another option
                </button>

                <button
                  onClick={() => handleGoToPage(selectedDetailItem)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-blue-900/40"
                >
                  <span>{selectedDetailItem.details.actionLabel || 'Open Full View in Portal'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : hasSearched ? (
            /* VIEW B: SEARCH RESULTS LIST (User hit search and matching results are shown serially) */
            searchResults.length > 0 ? (
              <div className="space-y-3">
                {/* Result header count */}
                <div className="px-1 flex items-center justify-between text-xs text-slate-400 pb-1 border-b border-white/[0.06]">
                  <span>
                    Available results for &ldquo;<strong className="text-white">{submittedQuery}</strong>&rdquo; ({searchResults.length} {searchResults.length === 1 ? 'option' : 'options'} found):
                  </span>
                  <span className="text-[11px] text-blue-400 font-medium">
                    Click any option to view details
                  </span>
                </div>

                {/* Serial list of results */}
                <div className="space-y-2" role="listbox">
                  {searchResults.map((item, index) => {
                    const isSelected = index === selectedIndex;
                    return (
                      <div
                        key={item.id}
                        data-index={index}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectOption(item)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`group relative p-3 sm:p-3.5 rounded-xl transition-all cursor-pointer flex items-start gap-3.5 border ${
                          isSelected
                            ? 'bg-blue-600/15 border-blue-500/40 text-white shadow-md'
                            : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.06] hover:border-white/[0.12] text-slate-200'
                        }`}
                      >
                        {/* Serial Number Badge */}
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold font-mono transition-colors ${
                            isSelected
                              ? 'bg-blue-500 text-white shadow-sm'
                              : 'bg-white/[0.08] text-slate-300 group-hover:bg-blue-600 group-hover:text-white'
                          }`}
                        >
                          {item.serial < 10 ? `0${item.serial}` : item.serial}
                        </div>

                        {/* Result Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center flex-wrap gap-2 mb-1">
                            <span className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                              {item.title}
                            </span>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                                item.category.includes('Admission')
                                  ? 'bg-rose-950/40 text-rose-300 border-rose-500/30'
                                  : item.category.includes('Department')
                                    ? 'bg-purple-950/40 text-purple-300 border-purple-500/30'
                                    : item.category.includes('Faculty')
                                      ? 'bg-amber-950/40 text-amber-300 border-amber-500/30'
                                      : item.category.includes('Syllabus') || item.category.includes('Academic')
                                        ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                                        : 'bg-blue-950/40 text-blue-300 border-blue-500/30'
                              }`}
                            >
                              {item.category}
                            </span>
                          </div>

                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Select to View Details Arrow */}
                        <div className="flex-shrink-0 self-center pl-1 text-slate-500 group-hover:text-blue-400 transition-colors flex items-center gap-1">
                          <span className="hidden sm:inline text-[11px] font-medium text-slate-400 group-hover:text-blue-300">Details</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* VIEW C: NO DATA FOUND (Search was hit, but no matching results) */
              <div className="py-8 sm:py-12 px-4 text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Search className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-base font-semibold text-white">
                    No data found
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We couldn&rsquo;t find any records matching &ldquo;<span className="text-white font-medium">{submittedQuery}</span>&rdquo;. Try searching something related to university programmes, admissions, or faculty.
                  </p>
                </div>

                {/* Related Suggestions */}
                <div className="pt-3">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                    Try searching something related:
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg mx-auto">
                    {popularSuggestions.map((sug) => (
                      <button
                        key={sug.label}
                        onClick={() => handleSuggestionClick(sug.query)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.06] hover:bg-blue-600/20 hover:text-blue-300 hover:border-blue-500/30 border border-white/[0.08] text-slate-300 transition-all cursor-pointer"
                      >
                        {sug.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )
          ) : (
            /* VIEW D: INITIAL STATE (User has not hit search yet - show prompt and quick suggestions) */
            <div className="py-6 px-2 sm:px-4 space-y-6">
              <div className="text-center space-y-1.5 max-w-md mx-auto">
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Search the MDRC Portal
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Type what you are looking for (e.g. admission, syllabus, chemistry, fees) and hit the <strong className="text-blue-400 font-medium">Search</strong> button to view available options.
                </p>
              </div>

              {/* Popular Search Suggestions */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>Popular Search Topics</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {popularSuggestions.map((sug) => (
                    <button
                      key={sug.label}
                      onClick={() => handleSuggestionClick(sug.query)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] hover:bg-blue-600/20 hover:text-blue-300 hover:border-blue-500/30 border border-white/[0.08] text-slate-300 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Search className="w-3 h-3 text-slate-400" />
                      <span>{sug.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Topics */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Compass className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Direct Section Jump</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {isSubItemVisible({ view: 'admission-guidelines', categoryId: 'admissions' }) && (
                    <button
                      onClick={() => handleSuggestionClick('admission')}
                      className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] text-left flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                          <FileText className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                          Admission Options
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                    </button>
                  )}

                  {isSubItemVisible({ view: 'syllabus', categoryId: 'academics' }) && (
                    <button
                      onClick={() => handleSuggestionClick('syllabus')}
                      className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] text-left flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                          Curriculum & Syllabi
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                    </button>
                  )}

                  {isSubItemVisible({ view: 'departments', categoryId: 'departments' }) && (
                    <button
                      onClick={() => handleSuggestionClick('chemistry')}
                      className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] text-left flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                          Science Departments
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                    </button>
                  )}

                  {isSubItemVisible({ view: 'payment-portal', categoryId: 'admissions' }) && (
                    <button
                      onClick={() => handleSuggestionClick('payment')}
                      className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] text-left flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-teal-500/10 text-teal-400">
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                          Fee Payment Portal
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                    </button>
                  )}

                  {isSubItemVisible({ view: 'student-representative', categoryId: 'students' }) && (
                    <button
                      onClick={() => handleSuggestionClick('student')}
                      className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] text-left flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                          <Users className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                          Student Council
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span>MDRC Search</span>
            <span>•</span>
            <span>Nagaland University</span>
          </div>
          <div className="flex items-center gap-3">
            {selectedDetailItem ? (
              <button
                onClick={() => setSelectedDetailItem(null)}
                className="hover:text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Back to list</span>
              </button>
            ) : (
              <span className="hidden sm:inline">
                Enter search query & press <kbd className="px-1 py-0.5 bg-white/[0.06] rounded border border-white/[0.08] text-[10px]">Enter</kbd> or click Search
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
