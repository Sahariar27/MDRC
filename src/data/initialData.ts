import {
  SliderImage,
  NewsItem,
  FacultyMember,
  CoordinatorData,
  DepartmentItem,
  LibraryData,
  PaymentPortalData,
  SiteConfig,
  GrievanceSubmission
} from '../types';

export const initialSiteConfig: SiteConfig = {
  centreName: "MDRC",
  subTitle: "MULTI-DISCIPLINARY RESEARCH CENTRE",
  universityName: "NAGALAND UNIVERSITY",
  universityUrl: "https://nagalanduniversity.ac.in/about/genesis",
  aboutP1: "The Multidisciplinary Research Centre (MDRC) serves as a dynamic environment for fostering progress in research, innovation, product development, and the practical application of science and technology.",
  aboutP2: "The MDRC has been established with an aim for Multidisciplinary collaboration among faculty and students which can lead to innovative research breakthrough. It also aims to bridge the gap between research and practical application by actively engaging in cutting-edge research and development endeavour.",
  officialEmail: "mdrc@nagalanduniversity.ac.in",
  officialPhone: "+91 9170707089",
  campusLocation: "Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India",
  syllabusUrl: "https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus",
  sections: {
    showHeroIntro: true,
    showSlider: true,
    showQuickAccess: true,
    showLatestNews: true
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
    shortDescription: "Notification regarding induction schedule, registration verification, and orientation for incoming research scholars and students.",
    fullContent: "The Multi-Disciplinary Research Centre (MDRC), Nagaland University, announces the commencement of academic and research sessions for the 2026–2027 term. Admitted scholars and undergraduate research candidates are advised to complete physical document verification at the Centre Office. Detailed lab safety orientation and orientation schedule have been dispatched to registered academic emails.",
    isPinned: true,
    attachmentName: "Academic_Schedule_MDRC_2026.pdf"
  },
  {
    id: "news-02",
    serialNumber: "02",
    title: "Call for Interdisciplinary Research Proposals under University Seed Grant Scheme",
    date: "August 24, 2026",
    shortDescription: "Faculty and research fellows are invited to submit multidisciplinary collaborative project drafts.",
    fullContent: "Applications are invited from faculty members across Science, Agricultural, and Social Science departments for interdisciplinary collaborative research projects. Proposals focusing on indigenous knowledge systems, biodiversity conservation, sustainable hill agriculture, and materials science will be given priority consideration. Submission deadline is September 30, 2026.",
    isPinned: true,
    attachmentName: "Call_For_Proposals_Format.pdf"
  },
  {
    id: "news-03",
    serialNumber: "03",
    title: "Scheduled Maintenance & Calibration of Central Analytical Instruments",
    date: "August 15, 2026",
    shortDescription: "Notice concerning routine bi-annual calibration of spectroscopy, chromatography, and electron microscopy suites.",
    fullContent: "Researchers utilizing the Central Analytical Facilities are hereby notified that the High-Resolution Mass Spectrometry and Field Emission Scanning Electron Microscope units will undergo preventive maintenance and calibration between September 12 and September 14, 2026. Slot bookings will resume promptly on September 15.",
    isPinned: false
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
