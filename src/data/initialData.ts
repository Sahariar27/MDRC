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
  EventItem,
  MediaItem,
  SyllabusDocument,
  AcademicCalendarItem,
  AdmissionNotification,
  ResearchProject,
  GalleryItem,
  DownloadDocument,
  OfficialFormItem,
  NavCategory,
  StudentRepresentative,
  StudentInfo
} from '../types';

export const initialSiteConfig: SiteConfig = {
  centreName: "MDRC",
  subTitle: "MULTI-DISCIPLINARY RESEARCH CENTRE",
  universityName: "NAGALAND UNIVERSITY",
  universityUrl: "https://nagalanduniversity.ac.in/about/genesis",
  universityGenesisUrl: "https://nagalanduniversity.ac.in/about/genesis",
  aboutP1: "The Multidisciplinary Research Centre (MDRC) serves as a dynamic environment for fostering progress in research, innovation, product development, and the practical application of science and technology.",
  aboutP2: "The MDRC has been established with an aim for Multidisciplinary collaboration among faculty and students which can lead to innovative research breakthrough. It also aims to bridge the gap between research and practical application by actively engaging in cutting-edge research and development endeavour.",
  officialEmail: "mdrc@nagalanduniversity.ac.in",
  officialPhone: "+91 9170707089",
  campusLocation: "Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India",
  campusAddress: "MDRC Building , Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India",
  contactsList: [
    {
      id: "c-rep",
      role: "Student Representative",
      phone: "+91 7047020490",
      subtitle: "Student Leadership",
      category: "student"
    },
    {
      id: "c-inch",
      role: "Centre Incharge / Co-ordinator",
      phone: "+91 9170707089",
      subtitle: "Centre Leadership",
      category: "coordinator"
    }
  ],
  emailsList: [
    {
      id: "e-off",
      label: "Official Mail",
      email: "mdrc@nagalanduniversity.ac.in",
      subtitle: "Institutional"
    },
    {
      id: "e-oth",
      label: "Other Mail",
      email: "contact@mdrc.in",
      subtitle: "General Inquiries"
    }
  ],
  syllabusUrl: "https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus",
  socialLinks: {
    facebook: "",
    twitter: "",
    youtube: "",
    instagram: ""
  },
  sections: {
    showHeroIntro: true,
    showSlider: true,
    showQuickAccess: true,
    showLatestNews: true,
    showSocialLinks: true
  }
};

export const initialSliderImages: SliderImage[] = [
  {
    id: "img-01",
    slotNumber: "IMG 01",
    title: "Central Instrumentation Facility & Advanced Analytical Laboratories",
    caption: "High-precision instrumentation supporting cross-faculty scientific experimentation",
    imageUrl: "" // empty placeholder as required
  },
  {
    id: "img-02",
    slotNumber: "IMG 02",
    title: "Interdisciplinary Research & Academic Collaboration Complex",
    caption: "Fostering collaboration between physical sciences, life sciences, and indigenous technologies",
    imageUrl: "" // empty placeholder
  },
  {
    id: "img-03",
    slotNumber: "IMG 03",
    title: "Computational Modelling & High Performance Computing Suite",
    caption: "State-of-the-art data processing infrastructure for multidisciplinary researchers",
    imageUrl: "" // empty placeholder
  },
  {
    id: "img-04",
    slotNumber: "IMG 04",
    title: "Bio-resources & Himalayan Biodiversity Repository",
    caption: "Dedicated documentation and research hub on regional flora, fauna, and agro-ecosystems",
    imageUrl: "" // empty placeholder
  },
  {
    id: "img-05",
    slotNumber: "IMG 05",
    title: "Innovation, Incubation & Intellectual Property Development Wing",
    caption: "Facilitating transition from laboratory discovery to practical societal applications",
    imageUrl: "" // empty placeholder
  }
];

export const initialNewsItems: NewsItem[] = [
  {
    id: "news-01",
    serialNumber: "01",
    title: "Commencement of B.Sc. (Honours with Research) Multidisciplinary Academic Session 2026–27",
    date: "September 02, 2026",
    category: "Academic",
    shortDescription: "Notification regarding induction schedule, registration verification, and orientation for incoming research scholars and students.",
    fullContent: "The Multi-Disciplinary Research Centre (MDRC), Nagaland University, announces the commencement of academic and research sessions for the 2026–2027 term. Admitted scholars and undergraduate research candidates are advised to complete physical document verification at the Centre Office. Detailed lab safety orientation and orientation schedule have been dispatched to registered academic emails.",
    isPinned: true,
    isFeatured: true,
    status: 'published',
    attachmentName: "Academic_Schedule_MDRC_2026.pdf",
    attachments: [
      { id: "att-01", name: "Academic_Schedule_MDRC_2026.pdf", type: "application/pdf", size: "1.4 MB" },
      { id: "att-02", name: "Laboratory_Safety_Guidelines.pdf", type: "application/pdf", size: "840 KB" }
    ]
  },
  {
    id: "news-02",
    serialNumber: "02",
    title: "Call for Interdisciplinary Research Proposals under University Seed Grant Scheme",
    date: "August 24, 2026",
    category: "Research",
    shortDescription: "Faculty and research fellows are invited to submit multidisciplinary collaborative project drafts.",
    fullContent: "Applications are invited from faculty members across Science, Agricultural, and Social Science departments for interdisciplinary collaborative research projects. Proposals focusing on indigenous knowledge systems, biodiversity conservation, sustainable hill agriculture, and materials science will be given priority consideration. Submission deadline is September 30, 2026.",
    isPinned: true,
    isFeatured: false,
    status: 'published',
    attachmentName: "Call_For_Proposals_Format.pdf",
    attachments: [
      { id: "att-03", name: "Call_For_Proposals_Format.pdf", type: "application/pdf", size: "520 KB" }
    ]
  },
  {
    id: "news-03",
    serialNumber: "03",
    title: "Scheduled Maintenance & Calibration of Central Analytical Instruments",
    date: "August 15, 2026",
    category: "Notice",
    shortDescription: "Notice concerning routine bi-annual calibration of spectroscopy, chromatography, and electron microscopy suites.",
    fullContent: "Researchers utilizing the Central Analytical Facilities are hereby notified that the High-Resolution Mass Spectrometry and Field Emission Scanning Electron Microscope units will undergo preventive maintenance and calibration between September 12 and September 14, 2026. Slot bookings will resume promptly on September 15.",
    isPinned: false,
    isFeatured: false,
    status: 'published'
  }
];

export const initialCoordinator: CoordinatorData = {
  name: "Prof. Ambrish Singh",
  designation: "Center Incharge, Multi-Disciplinary Research Centre (MDRC)",
  department: "Dept. of Chemistry",
  shortIntroduction: "Professor in the Department of Chemistry and Center Incharge leading the Multi-Disciplinary Research Centre (MDRC), Nagaland University. Guiding interdisciplinary research initiatives, academic excellence, and the Four-Year Undergraduate Programme (FYUGP).",
  email: "mdrc@nagalanduniversity.ac.in",
  contact: "+91 9170707089",
  photoUrl: "/assets/img/ambrish.jpg"
};

export const initialFaculty: FacultyMember[] = [
  {
    id: "fac-incharge",
    name: "Prof. Ambrish Singh",
    designation: "Center Incharge",
    department: "Dept. of Chemistry",
    specialisation: "Corrosion Science, Green Chemistry & Environmental Materials",
    email: "mdrc@nagalanduniversity.ac.in",
    phone: "+91 9170707089",
    photoUrl: "/assets/img/ambrish.jpg",
    profileUrl: "https://lumami.nagalanduniversity.ac.in/chem_faculty#:~:text=Ambrish%20Singh",
    category: "Center Incharge"
  },
  {
    id: "fac-01",
    name: "Dr. Thejano Ngullie",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Botany",
    specialisation: "Plant Sciences & Biodiversity Conservation",
    email: "thejano_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/thejano.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-02",
    name: "Luchieu Doulo",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Chemistry",
    specialisation: "Chemical Sciences & Material Synthesis",
    email: "luchieu_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/luchieu.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-03",
    name: "Dr. Priyanka Sarkar",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Chemistry",
    specialisation: "Applied Chemistry & Environmental Analytics",
    email: "priyanka_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/priyanka.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-04",
    name: "Dr. Ankan Shaw",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Mathematics",
    specialisation: "Applied Mathematics & Mathematical Modelling",
    email: "ankan_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/ankan.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-05",
    name: "Dr. Jackson Pame",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Physics",
    specialisation: "Experimental Physics & Material Characterisation",
    email: "jackson_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/jackson.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-06",
    name: "Dr. Paramjyot Kumar Jha",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Physics",
    specialisation: "Solid Electrolytes, SOFC, Energy Storage & Batteries",
    email: "paramjyot_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/paramjyot.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-07",
    name: "Dr. Abuno Thepa",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Zoology",
    specialisation: "Animal Biology, Neurobiology & Genetics",
    email: "abuno_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/abuno.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-08",
    name: "Dr. Lirikum",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of Zoology",
    specialisation: "Ecology, Soil Zoology & Waste Management",
    email: "lirikum_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/lirikum.jpg",
    category: "FYUGP"
  },
  {
    id: "fac-09",
    name: "Dr. Alka Nanda Amethia",
    designation: "Faculty Member (FYUGP)",
    department: "Dept. of English",
    specialisation: "English Literature, Cultural Studies & Academic Writing",
    email: "alka_mdrc@nagalanduniversity.ac.in",
    photoUrl: "/assets/img/alka.jpg",
    category: "FYUGP"
  }
];

export const initialDepartments: DepartmentItem[] = [
  {
    id: "dept-botany",
    name: "Department of Botany",
    code: "DEPT-BOT",
    disciplines: ["Botany", "Plant Molecular Biology", "Himalayan Floristics", "Bioresources & Ecology"],
    overview: "Conducting botanical education and frontline research in plant diversity, indigenous medicinal flora of Nagaland, plant systematics, and conservation biology."
  },
  {
    id: "dept-chemistry",
    name: "Department of Chemistry",
    code: "DEPT-CHEM",
    disciplines: ["Chemistry", "Organic Synthesis", "Corrosion Science", "Green Chemistry & Materials"],
    overview: "Fostering academic excellence and advanced research in materials synthesis, environmental electrochemistry, corrosion inhibition, and natural products."
  },
  {
    id: "dept-mathematics",
    name: "Department of Mathematics",
    code: "DEPT-MATH",
    disciplines: ["Mathematics", "Applied Mathematics", "Differential Equations", "Mathematical Modelling"],
    overview: "Providing comprehensive mathematical training, computational modeling, theoretical frameworks, and analytical foundations for multidisciplinary sciences."
  },
  {
    id: "dept-physics",
    name: "Department of Physics",
    code: "DEPT-PHYS",
    disciplines: ["Physics", "Solid State Ionics", "Batteries & SOFC", "Condensed Matter & Nanotechnology"],
    overview: "Specialising in solid electrolytes, fuel cells, energy storage systems, advanced functional ceramics, and condensed matter physics."
  },
  {
    id: "dept-zoology",
    name: "Department of Zoology",
    code: "DEPT-ZOOL",
    disciplines: ["Zoology", "Animal Ecology", "Soil Zoology", "Genetics & Wildlife Conservation"],
    overview: "Engaged in zoological research, faunal biodiversity documentation of Northeast India, animal physiology, ecological waste recycling, and molecular genetics."
  },
  {
    id: "dept-english",
    name: "Department of English",
    code: "DEPT-ENG",
    disciplines: ["Ability Enhancement Courses (AEC)", "Skill Enhancement Courses (SEC)", "Language Courses (3 & 2 Credits)", "Academic & Scientific Writing"],
    overview: "The Department of English supports foundational and professional communicative proficiencies across all science streams at the Multi-Disciplinary Research Centre."
  }
];

export const initialLibrary: LibraryData = {
  title: "MDRC Resource Centre & Digital Repository",
  overview: "The MDRC Library and Knowledge Commons provides access to high-impact international scientific journals, interdisciplinary research archives, databases, and e-learning resources affiliated with Nagaland University Central Library and INFLIBNET e-ShodhSindhu consortium.",
  portalUrl: "https://nagalanduniversity.ac.in/library",
  resources: [
    {
      name: "INFLIBNET / e-ShodhSindhu Consortium",
      description: "Direct electronic access to over 10,000+ peer-reviewed scientific e-journals and conference proceedings.",
      link: "https://ess.inflibnet.ac.in"
    },
    {
      name: "Shodhganga Repository for Theses",
      description: "National repository for doctoral research work and academic dissertations produced by Nagaland University scholars.",
      link: "https://shodhganga.inflibnet.ac.in"
    },
    {
      name: "Nagaland University Institutional Repository",
      description: "Curated open-access archive of faculty publications, working papers, and university technical bulletins.",
      link: "https://nagalanduniversity.ac.in"
    }
  ],
  notices: [
    "Remote access credentials for institutional e-resources can be acquired through the Coordinator's office.",
    "Central Library orientation workshop for all MDRC admitted students is scheduled in the 2nd week of the semester."
  ]
};

export const initialPaymentPortal: PaymentPortalData = {
  portalUrl: "https://www.onlinesbi.sbi/sbicollect/icollecthome.htm",
  description: "Official online payment gateway for Nagaland University tuition, laboratory access, examination fees, and research enrollment dues.",
  bankName: "State Bank of India (SBI Collect) / Nagaland University Headquarter Account",
  supportedMethods: ["UPI", "Net Banking", "Debit / Credit Cards", "NEFT / RTGS"]
};

export const initialGrievances: GrievanceSubmission[] = [
  {
    id: "gr-01",
    referenceId: "NU/MDRC/GR-2026-0041",
    name: "Academic Representative",
    email: "student.rep@nagalanduniversity.ac.in",
    contact: "+91 9862000000",
    category: "Laboratory Facility Access",
    subject: "Extension of Spectrophotometry lab working hours during weekend project phases",
    message: "Requesting provision for supervised access to the analytical instrument suite on Saturday mornings to complete time-sensitive kinetics trials.",
    attachmentName: "Lab_Schedule_Proposal.pdf",
    submittedAt: "2026-08-28T10:15:00.000Z",
    status: "Under Review"
  }
];

export const initialEvents: EventItem[] = [
  {
    id: "ev-01",
    title: "National Seminar on Multidisciplinary Trends in Himalayan Biodiversity & Material Science",
    date: "October 14, 2026",
    time: "10:00 AM – 04:30 PM",
    venue: "MDRC Auditorium, Nagaland University Lumami HQ",
    category: "Seminar",
    description: "Invited lectures and paper presentations from eminent researchers across India covering indigenous technologies, green synthesis, and computational biological models.",
    registrationLink: "https://nagalanduniversity.ac.in/seminars/mdrc-2026",
    status: "upcoming"
  },
  {
    id: "ev-02",
    title: "Hands-on Analytical Training: High-Resolution Spectrophotometry & Microscopy",
    date: "November 04, 2026",
    time: "09:30 AM – 05:00 PM",
    venue: "Central Instrumentation Facility (CIF), MDRC",
    category: "Workshop",
    description: "Practical workshop for postgraduate students and research scholars on sample preparation and data interpretation using FE-SEM and HPLC units.",
    status: "upcoming"
  },
  {
    id: "ev-03",
    title: "FYUGP Orientation & Induction Colloquium for Science Scholars",
    date: "August 20, 2026",
    time: "11:00 AM – 01:30 PM",
    venue: "Conference Hall, MDRC",
    category: "Orientation",
    description: "Orientation session introducing the 4-year undergraduate research framework, credit structures, laboratory ethics, and academic mentoring.",
    status: "completed"
  }
];

export const initialMediaItems: MediaItem[] = [
  {
    id: "media-01",
    name: "CIF Analytical Laboratories (IMG 01)",
    type: "image",
    url: "",
    fileType: "image/jpeg",
    size: "1.2 MB",
    uploadedAt: "2026-08-10",
    tag: "slider",
    slotNumber: "IMG 01"
  },
  {
    id: "media-02",
    name: "Interdisciplinary Research Complex (IMG 02)",
    type: "image",
    url: "",
    fileType: "image/jpeg",
    size: "1.5 MB",
    uploadedAt: "2026-08-10",
    tag: "slider",
    slotNumber: "IMG 02"
  },
  {
    id: "media-03",
    name: "Computational High Performance Suite (IMG 03)",
    type: "image",
    url: "",
    fileType: "image/jpeg",
    size: "1.1 MB",
    uploadedAt: "2026-08-10",
    tag: "slider",
    slotNumber: "IMG 03"
  },
  {
    id: "media-04",
    name: "Bio-resources Repository (IMG 04)",
    type: "image",
    url: "",
    fileType: "image/jpeg",
    size: "980 KB",
    uploadedAt: "2026-08-10",
    tag: "slider",
    slotNumber: "IMG 04"
  },
  {
    id: "media-05",
    name: "Innovation & Incubation Wing (IMG 05)",
    type: "image",
    url: "",
    fileType: "image/jpeg",
    size: "1.4 MB",
    uploadedAt: "2026-08-10",
    tag: "slider",
    slotNumber: "IMG 05"
  },
  {
    id: "media-06",
    name: "MDRC_NEP_FYUGP_Curriculum_Handbook_2026.pdf",
    type: "document",
    url: "/documents/MDRC_NEP_FYUGP_Curriculum_Handbook_2026.pdf",
    fileType: "application/pdf",
    size: "2.8 MB",
    uploadedAt: "2026-08-25",
    tag: "document"
  },
  {
    id: "media-07",
    name: "Central_Instrumentation_Facility_Requisition_Form.docx",
    type: "document",
    url: "/documents/Central_Instrumentation_Facility_Requisition_Form.docx",
    fileType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    size: "420 KB",
    uploadedAt: "2026-08-28",
    tag: "document"
  }
];

export const initialSyllabusDocs: SyllabusDocument[] = [
  {
    id: "syl-01",
    programme: "B.Sc. (Honours)",
    code: "NEP-FYUGP-3YR",
    title: "B.Sc. (Honours) 3-Year Curriculum Framework (Semesters I–VI)",
    credits: 120,
    semester: "Semesters I to VI",
    fileName: "BSc_Honours_3Year_Curriculum_NU.pdf",
    lastUpdated: "July 2026"
  },
  {
    id: "syl-02",
    programme: "B.Sc. (Honours with Research)",
    code: "NEP-FYUGP-4YR-RES",
    title: "B.Sc. (Honours with Research) 4-Year Dissertation & Advanced Electives (Semesters VII–VIII)",
    credits: 160,
    semester: "Semesters VII & VIII",
    fileName: "BSc_Honours_Research_4Year_Specification.pdf",
    lastUpdated: "August 2026"
  },
  {
    id: "syl-03",
    programme: "FYUGP Common",
    code: "NEP-EXIT-GUIDELINES",
    title: "NEP 2020 Multiple Exit and Re-Entry Regulations & Credit Requirements",
    credits: 40,
    semester: "Certificates, Diplomas & Degrees",
    fileName: "NEP_Exit_ReEntry_Guidelines_NU.pdf",
    lastUpdated: "June 2026"
  }
];

export const initialCalendarItems: AcademicCalendarItem[] = [
  {
    id: "cal-01",
    event: "Induction & Commencement of Odd Semester Academic Classes",
    startDate: "September 02, 2026",
    semester: "Odd Semesters (I, III, V, VII)",
    category: "Academic"
  },
  {
    id: "cal-02",
    event: "Continuous Internal Assessment (CIA-I) & Lab Practical Evaluations",
    startDate: "October 19, 2026",
    endDate: "October 24, 2026",
    semester: "All Undergraduates",
    category: "Examination"
  },
  {
    id: "cal-03",
    event: "University Winter Break & Inter-Semester Research Immersion",
    startDate: "December 18, 2026",
    endDate: "January 10, 2027",
    semester: "All Programmes",
    category: "Vacation"
  },
  {
    id: "cal-04",
    event: "End-Semester Theory & Practical Laboratory Board Examinations",
    startDate: "January 18, 2027",
    endDate: "January 30, 2027",
    semester: "Odd Semesters",
    category: "Examination"
  }
];

export const initialAdmissions: AdmissionNotification[] = [
  {
    id: "adm-01",
    title: "Undergraduate Admissions to B.Sc. (Honours) / B.Sc. (Honours with Research) 2026–27",
    date: "August 01, 2026",
    deadline: "September 15, 2026",
    eligibility: "Higher Secondary (10+2) in Science Stream with 50% aggregate (45% for SC/ST)",
    status: "open",
    link: "https://nagalanduniversity.ac.in/admission/portal",
    prospectusName: "MDRC_Admission_Prospectus_2026.pdf"
  },
  {
    id: "adm-02",
    title: "Merit List Publication & First Round Physical Document Verification",
    date: "September 18, 2026",
    deadline: "September 22, 2026",
    eligibility: "Applicants in Provisional Merit Ranks 1 to 60",
    status: "upcoming"
  }
];

export const initialResearchProjects: ResearchProject[] = [
  {
    id: "res-01",
    title: "Screening & Chemical Characterization of Indigenous Medicinal Flora in Nagaland for Corrosion Inhibitors",
    investigator: "Prof. Ambrish Singh (Dept. of Chemistry)",
    department: "Dept. of Chemistry",
    fundingAgency: "DST-SERB / University Seed Grant",
    grantAmount: "₹ 38,50,000",
    duration: "2025–2028",
    status: "Ongoing"
  },
  {
    id: "res-02",
    title: "Solid Electrolytes and Ionic Conductivity Optimization for Next-Generation Solid Oxide Fuel Cells (SOFC)",
    investigator: "Dr. Paramjyot Kumar Jha (Dept. of Physics)",
    department: "Dept. of Physics",
    fundingAgency: "CSIR Research Grant",
    grantAmount: "₹ 24,00,000",
    duration: "2024–2027",
    status: "Ongoing"
  },
  {
    id: "res-03",
    title: "Taxonomic Inventory and Molecular Barcoding of High-Altitude Himalayan Plant Diversity in Zunheboto",
    investigator: "Dr. Thejano Ngullie (Dept. of Botany)",
    department: "Dept. of Botany",
    fundingAgency: "DBT Himalayan Bio-resource Mission",
    grantAmount: "₹ 18,75,000",
    duration: "2025–2027",
    status: "Ongoing"
  }
];

export const initialGalleryItems: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Central Analytical Instrumentation Suite & Spectrophotometry Setup",
    type: "image",
    url: "/assets/img/mdrc-lab-1.jpg",
    caption: "Scholars conducting multi-sample absorption measurements at CIF",
    category: "Laboratories",
    date: "August 2026"
  },
  {
    id: "gal-02",
    title: "Interdisciplinary Faculty Colloquium on Himalayan Eco-systems",
    type: "image",
    url: "/assets/img/mdrc-seminar.jpg",
    caption: "Faculty and researchers discussing sustainable bio-resource documentation",
    category: "Seminars",
    date: "July 2026"
  },
  {
    id: "gal-03",
    title: "Nagaland University Lumami Campus Overview & Research Hills",
    type: "image",
    url: "/assets/img/mdrc-campus.jpg",
    caption: "Headquarters Lumami academic blocks amidst the natural mountain biome",
    category: "Campus",
    date: "June 2026"
  }
];

export const officialUniversityForms: OfficialFormItem[] = [
  // General Forms
  {
    id: "form-gen-01",
    serial: 1,
    title: "Eligibility form",
    category: "General Forms",
    url: "https://nagalanduniversity.ac.in/file/Files/forms/student/EligibilityForm.pdf",
    fileType: "pdf",
    description: "Application format for student eligibility assessment and verification"
  },
  {
    id: "form-gen-02",
    serial: 2,
    title: "Migration Certificate",
    category: "General Forms",
    url: "https://nagalanduniversity.ac.in/file/documents/migrationcertificate.pdf",
    fileType: "pdf",
    description: "Official requisition for issuance of university migration certificate"
  },
  {
    id: "form-gen-03",
    serial: 3,
    title: "Semester Exam",
    category: "General Forms",
    url: "https://nagalanduniversity.ac.in/file/Files/forms/student/SemExamForms.pdf",
    fileType: "pdf",
    description: "Undergraduate and postgraduate semester examination enrolment form"
  },
  {
    id: "form-gen-04",
    serial: 4,
    title: "Registration of Students",
    category: "General Forms",
    url: "https://nagalanduniversity.ac.in/file/Files/forms/student/ApplicationRegistrationStudents.pdf",
    fileType: "pdf",
    description: "Application format for registration of newly enrolled students"
  },
  {
    id: "form-gen-05",
    serial: 5,
    title: "Students Profile",
    category: "General Forms",
    url: "https://nagalanduniversity.ac.in/file/Files/forms/student/StdProfile2025.pdf",
    fileType: "pdf",
    description: "Comprehensive student institutional profile and biographical record"
  },
  {
    id: "form-gen-06",
    serial: 6,
    title: "Re-Evaluation Form",
    category: "General Forms",
    url: "https://nagalanduniversity.ac.in/file/documents/reevaluationform.pdf",
    fileType: "pdf",
    description: "Prescribed requisition for answer script re-evaluation and scrutiny"
  },
  {
    id: "form-gen-07",
    serial: 7,
    title: "Duplicate Admit-Card/Mark sheet/Certificate/Reg. Card",
    category: "General Forms",
    url: "https://nagalanduniversity.ac.in/file/Files/forms/student/DuplicateAdmitCardMarksheet.pdf",
    fileType: "pdf",
    description: "Requisition for duplicate academic credentials, marksheet, or registration card"
  },

  // Library Forms
  {
    id: "form-lib-01",
    serial: 1,
    title: "Indian Research Information Network System",
    category: "Library Forms",
    url: "https://nagalanduniversity.ac.in/file/Files/forms/student/NU-IRINS.pdf",
    fileType: "pdf",
    description: "NU-IRINS scholar registration and researcher profile indexing format"
  },
  {
    id: "form-lib-02",
    serial: 2,
    title: "Library Card",
    category: "Library Forms",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdLIevAm2i61li9mIJPQ87B25zCFdoawiNsGMi5--Ywbx9RTA/viewform?usp=send_form&pli=1&authuser=0",
    fileType: "google-form",
    description: "Online submission portal for issuance of new central library card"
  },
  {
    id: "form-lib-03",
    serial: 3,
    title: "Duplicate Library Card",
    category: "Library Forms",
    url: "https://library.nagalanduniversity.ac.in/friend/docs/LibraryCardDuplicate.pdf",
    fileType: "pdf",
    description: "Requisition format for lost or damaged library card replacement"
  },

  // Hostel Form
  {
    id: "form-hostel-01",
    serial: "•",
    title: "Hostel Admission Form",
    category: "Hostel Form",
    url: "https://nagalanduniversity.ac.in/file/Files/forms/student/HostelAdmForm.pdf",
    fileType: "pdf",
    description: "Application for campus hostel accommodation and boarding facilities"
  },

  // ID Card Form
  {
    id: "form-idcard-01",
    serial: "•",
    title: "UG Students ID Card Form",
    category: "ID Card Form",
    url: "https://forms.gle/fXdK2ZLKQJjTk2ms7",
    fileType: "google-form",
    description: "Official online registration portal for undergraduate student ID cards"
  }
];

export const initialDownloads: DownloadDocument[] = [
  // Official General Forms
  {
    id: "form-gen-01",
    title: "Eligibility form",
    category: "Forms",
    fileName: "EligibilityForm.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/Files/forms/student/EligibilityForm.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  {
    id: "form-gen-02",
    title: "Migration Certificate",
    category: "Forms",
    fileName: "migrationcertificate.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/documents/migrationcertificate.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  {
    id: "form-gen-03",
    title: "Semester Exam",
    category: "Forms",
    fileName: "SemExamForms.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/Files/forms/student/SemExamForms.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  {
    id: "form-gen-04",
    title: "Registration of Students",
    category: "Forms",
    fileName: "ApplicationRegistrationStudents.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/Files/forms/student/ApplicationRegistrationStudents.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  {
    id: "form-gen-05",
    title: "Students Profile",
    category: "Forms",
    fileName: "StdProfile2025.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/Files/forms/student/StdProfile2025.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  {
    id: "form-gen-06",
    title: "Re-Evaluation Form",
    category: "Forms",
    fileName: "reevaluationform.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/documents/reevaluationform.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  {
    id: "form-gen-07",
    title: "Duplicate Admit-Card/Mark sheet/Certificate/Reg. Card",
    category: "Forms",
    fileName: "DuplicateAdmitCardMarksheet.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/Files/forms/student/DuplicateAdmitCardMarksheet.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  // Official Library Forms
  {
    id: "form-lib-01",
    title: "Indian Research Information Network System",
    category: "Forms",
    fileName: "NU-IRINS.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/Files/forms/student/NU-IRINS.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  {
    id: "form-lib-02",
    title: "Library Card",
    category: "Forms",
    fileName: "Online Library Card Form",
    fileUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdLIevAm2i61li9mIJPQ87B25zCFdoawiNsGMi5--Ywbx9RTA/viewform?usp=send_form&pli=1&authuser=0",
    fileSize: "Google Form",
    date: "2025–2026"
  },
  {
    id: "form-lib-03",
    title: "Duplicate Library Card",
    category: "Forms",
    fileName: "LibraryCardDuplicate.pdf",
    fileUrl: "https://library.nagalanduniversity.ac.in/friend/docs/LibraryCardDuplicate.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  // Official Hostel Form
  {
    id: "form-hostel-01",
    title: "Hostel Admission Form",
    category: "Forms",
    fileName: "HostelAdmForm.pdf",
    fileUrl: "https://nagalanduniversity.ac.in/file/Files/forms/student/HostelAdmForm.pdf",
    fileSize: "Official PDF",
    date: "2025–2026"
  },
  // Official ID Card Form
  {
    id: "form-idcard-01",
    title: "UG Students ID Card Form",
    category: "Forms",
    fileName: "Online ID Card Form",
    fileUrl: "https://forms.gle/fXdK2ZLKQJjTk2ms7",
    fileSize: "Google Form",
    date: "2025–2026"
  },
  // Academic & Institutional Documents
  {
    id: "down-01",
    title: "Undergraduate Academic Regulations & NEP Credit Structure Guide",
    category: "Academic",
    fileName: "MDRC_NEP_Academic_Regulations_2026.pdf",
    fileSize: "2.4 MB",
    date: "August 2026"
  },
  {
    id: "down-02",
    title: "Central Instrumentation Facility (CIF) Sample Requisition Form",
    category: "Forms",
    fileName: "CIF_Instrument_Slot_Requisition_Form.docx",
    fileSize: "320 KB",
    date: "August 2026"
  },
  {
    id: "down-03",
    title: "Annual Multidisciplinary Research Report & Technical Bulletin",
    category: "Reports",
    fileName: "MDRC_Annual_Research_Report_2025_26.pdf",
    fileSize: "4.8 MB",
    date: "July 2026"
  },
  {
    id: "down-04",
    title: "Student Grievance Redressal Form (Hardcopy Submission Format)",
    category: "Forms",
    fileName: "Grievance_Redressal_Submission_Format.pdf",
    fileSize: "180 KB",
    date: "June 2026"
  }
];

export const initialNavCategories: NavCategory[] = [
  {
    id: 'about',
    title: 'ABOUT MDRC',
    iconName: 'Building2',
    isHidden: false,
    items: [
      { id: 'about-1', label: 'About MDRC', view: 'about', isHidden: false },
      { id: 'about-2', label: 'Vision and Mission', view: 'vision', isHidden: false },
      { id: 'about-3', label: 'Centre Overview', view: 'departments', isHidden: false },
      { id: 'about-4', label: 'About Coordinator', view: 'coordinator', isHidden: false },
    ]
  },
  {
    id: 'academics',
    title: 'ACADEMICS',
    iconName: 'GraduationCap',
    isHidden: false,
    items: [
      { id: 'acad-1', label: 'Undergraduate Programmes', view: 'undergraduate', isHidden: false },
      { id: 'acad-2', label: 'B.Sc. (Honours)', view: 'academics', tab: 'bsc-honours', isHidden: false },
      { id: 'acad-3', label: 'B.Sc. (Honours with Research)', view: 'academics', tab: 'bsc-research', isHidden: false },
      { id: 'acad-4', label: 'Academic Structure & Exit Options', view: 'academics', tab: 'exit-options', isHidden: false },
      { id: 'acad-5', label: 'Curriculum & Syllabi', view: 'syllabus', isHidden: false },
      { id: 'acad-6', label: 'Academic Overview', view: 'academics', tab: 'all', isHidden: false },
      { id: 'acad-7', label: 'Official Syllabus Portal', externalUrl: 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus', isHidden: false },
    ]
  },
  {
    id: 'faculty',
    title: 'FACULTY & STAFF',
    iconName: 'Users',
    isHidden: false,
    items: [
      { id: 'fac-1', label: 'Coordinator', view: 'coordinator', isHidden: false },
      { id: 'fac-2', label: 'Teaching Faculty', view: 'faculty', isHidden: false },
    ]
  },
  {
    id: 'departments',
    title: 'DEPARTMENTS & DISCIPLINES',
    iconName: 'Layers',
    isHidden: false,
    items: [
      { id: 'dept-1', label: 'Botany', view: 'departments', tab: 'Botany', isHidden: false },
      { id: 'dept-2', label: 'Chemistry', view: 'departments', tab: 'Chemistry', isHidden: false },
      { id: 'dept-3', label: 'Mathematics', view: 'departments', tab: 'Mathematics', isHidden: false },
      { id: 'dept-4', label: 'Physics', view: 'departments', tab: 'Physics', isHidden: false },
      { id: 'dept-5', label: 'Zoology', view: 'departments', tab: 'Zoology', isHidden: false },
      { id: 'dept-6', label: 'English', view: 'departments', tab: 'English', isHidden: false },
    ]
  },
  {
    id: 'admissions',
    title: 'ADMISSIONS',
    iconName: 'FileText',
    isHidden: false,
    items: [
      { id: 'adm-1', label: 'Admission Guidelines & Eligibility', view: 'admission-guidelines', isHidden: false },
      { id: 'adm-2', label: 'Seat Matrix & Intake', view: 'seat-matrix', isHidden: false },
      { id: 'adm-3', label: 'Fee Structures', view: 'fee-structure', isHidden: false },
      { id: 'adm-4', label: 'Online Fee Payment Gateway', view: 'payment-portal', isHidden: false },
      { id: 'adm-5', label: 'How to Apply', view: 'how-to-apply', isHidden: false },
    ]
  },
  {
    id: 'downloads',
    title: 'NOTICES & DOWNLOADS',
    iconName: 'FolderDown',
    isHidden: false,
    items: [
      { id: 'down-1', label: 'News & Official Notices', view: 'news', isHidden: false },
      { id: 'down-2', label: 'Academic Calendar', view: 'academic-calendar', isHidden: false },
      { id: 'down-3', label: 'Prospectus & Brochures', view: 'prospectus', isHidden: false },
      { id: 'down-4', label: 'Application Forms & Proformas', view: 'downloads', isHidden: false },
    ]
  },
  {
    id: 'contact',
    title: 'CONTACT & HELP',
    iconName: 'Phone',
    isHidden: false,
    items: [
      { id: 'cnt-1', label: 'Contact MDRC', view: 'contact', isHidden: false },
      { id: 'cnt-2', label: 'Location', view: 'location', isHidden: false },
      { id: 'cnt-3', label: 'Important Contacts', view: 'important-contacts', isHidden: false },
      { id: 'cnt-4', label: 'Feedback & Grievance', view: 'grievances', isHidden: false },
    ]
  },
  {
    id: 'students',
    title: 'STUDENTS',
    iconName: 'UserCheck',
    isHidden: true, // Keep hidden from main website as requested!
    items: [
      { id: 'stu-sub-1', label: 'Student Representative', view: 'student-representative', tab: 'representative', isHidden: false },
      { id: 'stu-sub-2', label: 'Student Info', view: 'student-info', tab: 'info', isHidden: false },
    ]
  }
];

export const initialStudentRepresentatives: StudentRepresentative[] = [
  {
    id: "rep-01",
    name: "Toshitemjen Jamir",
    role: "General Student Secretary",
    department: "Physics",
    batchOrSemester: "FYUGP 2024–2028 (Semester 4)",
    email: "toshi.jamir@mdrc.ac.in",
    phone: "+91 94361 22890",
    status: "active",
    bio: "Liaison between undergraduate science cohorts, administrative bodies, and laboratory scheduling committees."
  },
  {
    id: "rep-02",
    name: "Arenla Aier",
    role: "Academic & Laboratory Representative",
    department: "Chemistry",
    batchOrSemester: "FYUGP 2024–2028 (Semester 4)",
    email: "arenla.aier@mdrc.ac.in",
    phone: "+91 94362 88412",
    status: "active",
    bio: "Coordinates Central Instrumentation Facility slot bookings, seminar presentations, and student peer tutorials."
  },
  {
    id: "rep-03",
    name: "Kuvetho Vero",
    role: "Department Representative (Life Sciences)",
    department: "Botany",
    batchOrSemester: "FYUGP 2025–2029 (Semester 2)",
    email: "kuvetho.vero@mdrc.ac.in",
    phone: "+91 94360 41578",
    status: "active",
    bio: "Represents field biology, herbarium expeditions, and interdisciplinary botanical research student groups."
  }
];

export const initialStudentInfo: StudentInfo[] = [
  {
    id: "stu-info-01",
    name: "Imnalong Longkumer",
    rollNumber: "NU/MDRC/2024/001",
    department: "Physics",
    programme: "FYUGP - B.Sc. (Honours)",
    semester: "Semester 4",
    email: "imnalong.nu24@mdrc.ac.in",
    phone: "+91 98620 11204",
    status: "enrolled",
    notes: "Specialization in Condensed Matter & Renewable Materials"
  },
  {
    id: "stu-info-02",
    name: "Sentila Pongen",
    rollNumber: "NU/MDRC/2024/002",
    department: "Chemistry",
    programme: "FYUGP - B.Sc. (Honours with Research)",
    semester: "Semester 4",
    email: "sentila.chem24@mdrc.ac.in",
    phone: "+91 98622 33419",
    status: "enrolled",
    notes: "Junior Research Fellow project on Green Synthesis"
  },
  {
    id: "stu-info-03",
    name: "Kevisenuo Rutsa",
    rollNumber: "NU/MDRC/2025/015",
    department: "Botany",
    programme: "FYUGP - B.Sc. (Honours)",
    semester: "Semester 2",
    email: "kevisenuo.bot25@mdrc.ac.in",
    phone: "+91 94363 77290",
    status: "enrolled",
    notes: "Northeast Biodiversity and Taxonomy Minor"
  },
  {
    id: "stu-info-04",
    name: "Vikas Sharma",
    rollNumber: "NU/MDRC/2025/028",
    department: "Mathematics",
    programme: "FYUGP - B.Sc. (Honours)",
    semester: "Semester 2",
    email: "vikas.math25@mdrc.ac.in",
    phone: "+91 98625 90124",
    status: "enrolled",
    notes: "Computational Modeling and Statistical Physics Minor"
  }
];

