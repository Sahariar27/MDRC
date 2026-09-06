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
  officialPhone: "+91 369 2268270",
  campusLocation: "Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India"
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
  name: "Dr. L. Jamir",
  designation: "Coordinator, Multi-Disciplinary Research Centre (MDRC)",
  shortIntroduction: "Appointed coordinator overseeing interdepartmental academic programmes, research infrastructure development, and national/international institutional linkages at MDRC, Nagaland University.",
  email: "coordinator.mdrc@nagalanduniversity.ac.in",
  contact: "+91 369 2268270 (Ext. 204)",
  photoUrl: "" // editable placeholder
};

export const initialFaculty: FacultyMember[] = [
  {
    id: "fac-01",
    name: "Dr. Temjenwabang Ao",
    designation: "Associate Professor & Research Lead",
    department: "Life Sciences & Biotechnology",
    specialisation: "Plant Molecular Biology, Himalayan Phytochemistry & Bioresources",
    email: "t.ao@nagalanduniversity.ac.in"
  },
  {
    id: "fac-02",
    name: "Dr. Rachel Yepthomi",
    designation: "Assistant Professor",
    department: "Physical & Chemical Sciences",
    specialisation: "Materials Science, Nanomaterials & Green Synthesis",
    email: "r.yepthomi@nagalanduniversity.ac.in"
  },
  {
    id: "fac-03",
    name: "Dr. Kethosenuo Chase",
    designation: "Assistant Professor",
    department: "Environmental & Earth Sciences",
    specialisation: "Climate Resilience, Watershed Management & GIS Modelling",
    email: "k.chase@nagalanduniversity.ac.in"
  },
  {
    id: "fac-04",
    name: "Dr. N. Sorenthung Lotha",
    designation: "Senior Scientist & Lab Superintendent",
    department: "Instrumentation & Applied Physics",
    specialisation: "Analytical Instrumentation, Condensed Matter & Sensors",
    email: "s.lotha@nagalanduniversity.ac.in"
  }
];

export const initialDepartments: DepartmentItem[] = [
  {
    id: "dept-01",
    name: "Division of Biological & Bio-Resource Sciences",
    code: "MDRC-BBRS",
    disciplines: ["Botany", "Zoology", "Biotechnology", "Microbiology"],
    overview: "Engaged in exploring Northeast India's endemic biodiversity, medicinal flora, genetic documentation, and microbial bioprospecting."
  },
  {
    id: "dept-02",
    name: "Division of Chemical & Materials Sciences",
    code: "MDRC-CMS",
    disciplines: ["Chemistry", "Nanomaterials", "Natural Products Chemistry"],
    overview: "Conducting research in green synthesis, organic characterisation, renewable materials, and environmental catalysis."
  },
  {
    id: "dept-03",
    name: "Division of Earth, Environmental & Geoinformatics",
    code: "MDRC-EEG",
    disciplines: ["Environmental Science", "Geography", "Remote Sensing & GIS"],
    overview: "Specialising in slope stability, Eastern Himalayan climate studies, biodiversity mapping, and geospatial analysis."
  },
  {
    id: "dept-04",
    name: "Division of Data Sciences & Computational Biology",
    code: "MDRC-DSCB",
    disciplines: ["Bioinformatics", "Computational Physics", "Data Analytics"],
    overview: "Providing computational modeling, molecular docking simulations, and data analytical support for multidisciplinary projects."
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
