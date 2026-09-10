import React, { useEffect } from 'react';
import { useData } from '../context/DataContext';
import { ActiveView, NewsItem, EventItem, DepartmentItem } from '../types';

interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  h1: string;
  breadcrumbName: string;
  image?: string;
  imageAlt?: string;
  isNoIndex?: boolean;
}

const BASE_URL = 'https://mdrc.in';
const DEFAULT_OG_IMAGE = `${BASE_URL}/assets/img/mdrc-og-image.jpg`;
const DEFAULT_OG_ALT = 'Multidisciplinary Research Centre (MDRC), Nagaland University';

const PAGE_SEO_CONFIG: Record<ActiveView, PageSeoMeta> = {
  home: {
    title: 'MDRC | NAGALAND UNIVERSITY',
    description: 'Official website of MDRC (Multidisciplinary Research Centre), Nagaland University (NU MDRC / MDRC NU), Lumami. Explore multidisciplinary research, academic facilities, departments, faculty, notices, and programmes.',
    path: '/',
    h1: 'Multidisciplinary Research Centre (MDRC), Nagaland University (MDRC NU)',
    breadcrumbName: 'Home'
  },
  about: {
    title: 'About MDRC | MDRC | NAGALAND UNIVERSITY',
    description: 'Learn about the Multidisciplinary Research Centre (MDRC) at Nagaland University, Lumami. Established to foster innovative cross-disciplinary research and scientific education.',
    path: '/about',
    h1: 'About MDRC — Multidisciplinary Research Centre',
    breadcrumbName: 'About'
  },
  coordinator: {
    title: 'Centre Leadership & Coordinator | MDRC | NAGALAND UNIVERSITY',
    description: 'Official message from the Centre Incharge / Coordinator of MDRC Nagaland University, outlining institutional vision, research goals, and academic development.',
    path: '/coordinator',
    h1: 'Centre Leadership & Co-ordinator Profile',
    breadcrumbName: 'Coordinator'
  },
  faculty: {
    title: 'Faculty Directory & Mentors | MDRC | NAGALAND UNIVERSITY',
    description: 'Meet the distinguished faculty members and research mentors at MDRC, Nagaland University, guiding multidisciplinary investigations and academic programmes.',
    path: '/faculty',
    h1: 'Faculty Profiles & Academic Mentors',
    breadcrumbName: 'Faculty'
  },
  departments: {
    title: 'Academic Departments | MDRC | NAGALAND UNIVERSITY',
    description: 'Explore academic and research departments at MDRC Nagaland University, including Botany, Chemistry, Economics, English, Geography, Mathematics, Physics, and Zoology.',
    path: '/departments',
    h1: 'Academic Departments & Specialized Wings',
    breadcrumbName: 'Departments'
  },
  research: {
    title: 'Research & Central Instrumentation Facility | MDRC | NAGALAND UNIVERSITY',
    description: 'Discover ongoing research initiatives, Central Instrumentation Facility (CIF), scientific publications, and interdisciplinary grant projects at MDRC Nagaland University.',
    path: '/research',
    h1: 'Research Initiatives & Facilities',
    breadcrumbName: 'Research'
  },
  news: {
    title: 'News & Announcements | MDRC | NAGALAND UNIVERSITY',
    description: 'Stay updated with the latest news, scientific seminars, institutional events, and academic updates from MDRC, Nagaland University, Lumami.',
    path: '/news',
    h1: 'Official News, Events & Circulars',
    breadcrumbName: 'News'
  },
  notices: {
    title: 'Official Notices & Circulars | MDRC | NAGALAND UNIVERSITY',
    description: 'Access official academic notifications, circulars, exam schedules, and administrative announcements from MDRC, Nagaland University.',
    path: '/notices',
    h1: 'Official Notices & Academic Circulars',
    breadcrumbName: 'Notices'
  },
  syllabus: {
    title: 'Curriculum & Syllabus | MDRC | NAGALAND UNIVERSITY',
    description: 'Download official syllabi, course structures, and NEP-aligned curriculum for undergraduate and doctoral programmes at MDRC Nagaland University.',
    path: '/syllabus',
    h1: 'Official Syllabus & Academic Regulations',
    breadcrumbName: 'Syllabus'
  },
  downloads: {
    title: 'Official Downloads & Documents | MDRC | NAGALAND UNIVERSITY',
    description: 'Download official MDRC guidelines, application forms, academic ordinances, and student resources from Nagaland University.',
    path: '/downloads',
    h1: 'Official Downloads & Documents',
    breadcrumbName: 'Downloads'
  },
  forms: {
    title: 'Forms & Application Downloads | MDRC | NAGALAND UNIVERSITY',
    description: 'Download admission forms, registration documents, and official applications for MDRC Nagaland University.',
    path: '/forms',
    h1: 'Forms & Application Downloads',
    breadcrumbName: 'Forms'
  },
  contact: {
    title: 'Contact & Campus Directory | MDRC | NAGALAND UNIVERSITY',
    description: 'Official contact information, email addresses, phone numbers, and office locations for MDRC, Nagaland University, Headquarters: Lumami, Nagaland.',
    path: '/contact',
    h1: 'Contact & Institutional Directory',
    breadcrumbName: 'Contact'
  },
  location: {
    title: 'Campus Location & Directions | MDRC | NAGALAND UNIVERSITY',
    description: 'Directions, transit routes, and geographic coordinates for MDRC at Nagaland University Headquarters, Lumami, Nagaland.',
    path: '/location',
    h1: 'Campus Location & Directions',
    breadcrumbName: 'Location'
  },
  'important-contacts': {
    title: 'Important Administrative Contacts | MDRC | NAGALAND UNIVERSITY',
    description: 'Emergency contacts, student representatives, administration helplines, and coordinator directory for MDRC Nagaland University.',
    path: '/important-contacts',
    h1: 'Important Institutional Contacts',
    breadcrumbName: 'Important Contacts'
  },
  facilities: {
    title: 'Infrastructure & CIF Laboratory | MDRC | NAGALAND UNIVERSITY',
    description: 'Explore state-of-the-art laboratory infrastructure, Central Instrumentation Facility (CIF), computing clusters, and library at MDRC Nagaland University.',
    path: '/facilities',
    h1: 'MDRC Infrastructure & Facilities',
    breadcrumbName: 'Facilities'
  },
  academics: {
    title: 'Academic Programmes & Framework | MDRC | NAGALAND UNIVERSITY',
    description: 'Explore the Four-Year Undergraduate Programme (FYUGP), multidisciplinary credit framework, and academic curriculum at MDRC Nagaland University.',
    path: '/academics',
    h1: 'Academic Programmes & Academic Framework',
    breadcrumbName: 'Academics'
  },
  'academic-structure': {
    title: 'Academic Structure & NEP Exit Options | MDRC | NAGALAND UNIVERSITY',
    description: 'National Education Policy (NEP 2020) multi-entry and multi-exit structure, certificate, diploma, and degree exit rules at MDRC Nagaland University.',
    path: '/academic-structure',
    h1: 'Academic Structure & NEP Multiple Exit Options',
    breadcrumbName: 'Academic Structure'
  },
  'bsc-honours': {
    title: 'B.Sc. (Honours) — 3 Years Degree | MDRC | NAGALAND UNIVERSITY',
    description: 'Comprehensive 3-year (6 semesters, 120 credits) undergraduate science degree with foundational core disciplines at MDRC Nagaland University.',
    path: '/bsc-honours',
    h1: 'B.Sc. (Honours) 3-Year Degree Programme',
    breadcrumbName: 'B.Sc. Honours'
  },
  'bsc-research': {
    title: 'B.Sc. (Honours with Research) — 4 Years & Direct Ph.D. | MDRC | NAGALAND UNIVERSITY',
    description: 'Four-year 160-credit undergraduate research stream with supervised dissertation and direct eligibility for Ph.D. programmes under UGC regulations.',
    path: '/bsc-research',
    h1: 'B.Sc. (Honours with Research) 4-Year & Direct Ph.D.',
    breadcrumbName: 'B.Sc. Honours with Research'
  },
  'academic-overview': {
    title: 'Academic Overview & FYUGP Structure | MDRC | NAGALAND UNIVERSITY',
    description: 'Comprehensive overview of all academic pathways, NEP 2020 multiple exit options, and departmental science disciplines at MDRC Nagaland University.',
    path: '/academics',
    h1: 'Academic Overview & Pathways',
    breadcrumbName: 'Academic Overview'
  },
  admissions: {
    title: 'Admissions 2026–2027 Guidelines | MDRC | NAGALAND UNIVERSITY',
    description: 'Admission guidelines, eligibility criteria, application process, and key dates for multidisciplinary programmes at Nagaland University.',
    path: '/admissions',
    h1: 'Admissions 2026–2027 Guidelines',
    breadcrumbName: 'Admissions'
  },
  'admission-guidelines': {
    title: 'Admissions 2026–2027 Guidelines | MDRC | NAGALAND UNIVERSITY',
    description: 'Admission guidelines, eligibility criteria, application process, and key dates for multidisciplinary programmes at Nagaland University.',
    path: '/admission-guidelines',
    h1: 'Admissions 2026–2027 Guidelines',
    breadcrumbName: 'Admission Guidelines'
  },
  'seat-matrix': {
    title: 'Seat Matrix & Programme Intake | MDRC | NAGALAND UNIVERSITY',
    description: 'Official seat intake, reservation quotas, and departmental distribution for admissions at MDRC Nagaland University.',
    path: '/seat-matrix',
    h1: 'Seat Matrix & Intake Framework',
    breadcrumbName: 'Seat Matrix'
  },
  'fee-structure': {
    title: 'Official Fee Structure | MDRC | NAGALAND UNIVERSITY',
    description: 'Detailed fee schedule, tuition, laboratory fees, and payment instructions for academic programmes at MDRC Nagaland University.',
    path: '/fee-structure',
    h1: 'Official Academic Fee Structure',
    breadcrumbName: 'Fee Structure'
  },
  'how-to-apply': {
    title: 'How to Apply for Admissions | MDRC | NAGALAND UNIVERSITY',
    description: 'Step-by-step application guide for prospective students applying to MDRC programmes at Nagaland University.',
    path: '/how-to-apply',
    h1: 'How to Apply for Admissions',
    breadcrumbName: 'How to Apply'
  },
  'academic-calendar': {
    title: 'Academic Calendar 2026–2027 | MDRC | NAGALAND UNIVERSITY',
    description: 'Official academic calendar for MDRC Nagaland University, detailing semester dates, admission deadlines, examinations, and holidays.',
    path: '/academic-calendar',
    h1: 'Official Academic Calendar 2026–2027',
    breadcrumbName: 'Academic Calendar'
  },
  prospectus: {
    title: 'Information Brochure & Prospectus | MDRC | NAGALAND UNIVERSITY',
    description: 'Download the official MDRC information brochure and admission prospectus for Nagaland University.',
    path: '/prospectus',
    h1: 'Information Brochure & Prospectus',
    breadcrumbName: 'Prospectus'
  },
  undergraduate: {
    title: 'Undergraduate Programmes (FYUGP) | MDRC | NAGALAND UNIVERSITY',
    description: 'Learn about the Four-Year Undergraduate Programme offerings and interdisciplinary major/minor tracks at MDRC Nagaland University.',
    path: '/undergraduate',
    h1: 'Four-Year Undergraduate Programme (FYUGP)',
    breadcrumbName: 'Undergraduate'
  },
  library: {
    title: 'Central Library & E-Resources | MDRC | NAGALAND UNIVERSITY',
    description: 'Explore reading rooms, national library consortia, INFLIBNET access, and academic resources available at MDRC Nagaland University.',
    path: '/library',
    h1: 'MDRC Central Library & Digital Reading Room',
    breadcrumbName: 'Library'
  },
  vision: {
    title: 'Vision & Mission | MDRC | NAGALAND UNIVERSITY',
    description: 'The institutional mission, core values, and strategic vision of the Multidisciplinary Research Centre at Nagaland University.',
    path: '/vision',
    h1: 'Institutional Vision & Mission Statement',
    breadcrumbName: 'Vision & Mission'
  },
  grievances: {
    title: 'Student Grievance Redressal Portal | MDRC | NAGALAND UNIVERSITY',
    description: 'Confidential grievance submission and institutional redressal mechanism for scholars and students at MDRC Nagaland University.',
    path: '/grievances',
    h1: 'Student Grievance Redressal Mechanism',
    breadcrumbName: 'Grievances'
  },
  'payment-portal': {
    title: 'Online Fee Payment Portal | MDRC | NAGALAND UNIVERSITY',
    description: 'Official SBI Collect fee payment link and banking instructions for MDRC Nagaland University students and applicants.',
    path: '/payment-portal',
    h1: 'Online Fee Payment (SBI Collect)',
    breadcrumbName: 'Payment Portal'
  },
  gallery: {
    title: 'Campus & Research Gallery | MDRC | NAGALAND UNIVERSITY',
    description: 'Photographic gallery showcasing research facilities, seminars, events, and campus life at MDRC Nagaland University.',
    path: '/gallery',
    h1: 'Institutional Gallery',
    breadcrumbName: 'Gallery'
  },
  'privacy-policy': {
    title: 'Privacy Policy & Terms | MDRC | NAGALAND UNIVERSITY',
    description: 'Data privacy policy, terms of service, and user information handling for the official MDRC Nagaland University digital portal.',
    path: '/privacy-policy',
    h1: 'Privacy Policy & Institutional Terms',
    breadcrumbName: 'Privacy Policy'
  },
  students: {
    title: 'Students Portal & Council Leadership | MDRC | NAGALAND UNIVERSITY',
    description: 'Student representatives, council leadership, and student directory at Multidisciplinary Research Centre (MDRC), Nagaland University.',
    path: '/students',
    h1: 'Students Portal & Directory',
    breadcrumbName: 'Students'
  },
  'student-representative': {
    title: 'Student Representatives & Leadership | MDRC | NAGALAND UNIVERSITY',
    description: 'Official student leadership, batch coordinators, and academic cohort representatives at Multidisciplinary Research Centre (MDRC), Nagaland University.',
    path: '/student-representative',
    h1: 'Student Representatives & Council Leadership',
    breadcrumbName: 'Student Representatives'
  },
  'student-info': {
    title: 'Student Info Directory & Registry | MDRC | NAGALAND UNIVERSITY',
    description: 'Official student enrollment registry and academic directory at Multidisciplinary Research Centre (MDRC), Nagaland University.',
    path: '/student-info',
    h1: 'Student Information Directory & Registry',
    breadcrumbName: 'Student Info Directory'
  },
  admin: {
    title: 'Administration Portal | MDRC | NAGALAND UNIVERSITY',
    description: 'Administrative Content Management System for MDRC Nagaland University.',
    path: '/admin',
    h1: 'MDRC Administrative Portal',
    breadcrumbName: 'Admin',
    isNoIndex: true
  }
};

/**
 * Clean plain text string for SEO description by stripping HTML, markdown and normalizing whitespace.
 */
function cleanTextForMeta(text?: string, maxLength = 160): string {
  if (!text) return '';
  const plain = text
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_#`~>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLength) return plain;
  return `${plain.substring(0, maxLength - 3).trim()}...`;
}

/**
 * Resolves absolute URL for any relative or external image path
 */
function toAbsoluteImageUrl(url?: string): string {
  if (!url || url.trim() === '') {
    return DEFAULT_OG_IMAGE;
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${BASE_URL}${url.startsWith('/') ? url : `/${url}`}`;
}

export const SeoHead: React.FC = () => {
  const { 
    activeView, 
    selectedNewsItem, 
    newsList, 
    newsItems, 
    events, 
    departments, 
    selectedDepartment, 
    academicTab, 
    coordinator 
  } = useData();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    // 1. Determine base metadata from current active view
    const currentConfig: PageSeoMeta = PAGE_SEO_CONFIG[activeView] || PAGE_SEO_CONFIG.home;
    let pageTitle = currentConfig.title;
    let metaDescription = currentConfig.description;
    let canonicalUrl = `${BASE_URL}${currentConfig.path === '/' ? '/' : currentConfig.path}`;
    let ogType = 'website';
    let ogImage = DEFAULT_OG_IMAGE;
    let ogImageAlt = DEFAULT_OG_ALT;
    let publishedDate: string | undefined = undefined;

    // Check query params for deep-linked items
    const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const queryId = searchParams.get('id');
    const queryTab = searchParams.get('tab') || academicTab;

    // 2. DYNAMIC NEWS & NOTICES METADATA
    let activeNews: NewsItem | null = selectedNewsItem;
    if (!activeNews && queryId && (activeView === 'news' || activeView === 'notices')) {
      const allNews = Array.isArray(newsList) && newsList.length > 0 ? newsList : newsItems;
      activeNews = allNews.find(n => n.id === queryId || String(n.serialNumber) === queryId) || null;
    }

    if (activeNews && (activeView === 'news' || activeView === 'notices')) {
      pageTitle = `${activeNews.title} | MDRC | NAGALAND UNIVERSITY`;
      const descSnippet = cleanTextForMeta(activeNews.shortDescription || activeNews.fullContent || '');
      if (descSnippet) {
        metaDescription = descSnippet;
      }
      canonicalUrl = `${BASE_URL}/${activeView === 'notices' ? 'notices' : 'news'}?id=${encodeURIComponent(activeNews.id)}`;
      ogType = 'article';
      ogImageAlt = `${activeNews.title} - MDRC Nagaland University`;
      publishedDate = activeNews.date;

      // Check if news item has an image attachment or explicit image
      if (activeNews.attachments && activeNews.attachments.length > 0) {
        const imageAtt = activeNews.attachments.find(a => a.type?.startsWith('image/') || a.url?.match(/\.(jpeg|jpg|png|webp|gif)$/i));
        if (imageAtt?.url) {
          ogImage = toAbsoluteImageUrl(imageAtt.url);
        }
      }
    }

    // 3. DYNAMIC EVENTS METADATA
    if (activeView === 'academic-calendar' || activeView === 'news') {
      const activeEvent: EventItem | undefined = queryId 
        ? events.find(e => e.id === queryId) 
        : undefined;

      if (activeEvent) {
        pageTitle = `${activeEvent.title} | MDRC Academic Event | NAGALAND UNIVERSITY`;
        const eventDesc = cleanTextForMeta(
          `${activeEvent.category || 'Event'} — ${activeEvent.title}. Date: ${activeEvent.date}${activeEvent.venue ? `, Venue: ${activeEvent.venue}` : ''}. ${activeEvent.description || ''}`
        );
        if (eventDesc) {
          metaDescription = eventDesc;
        }
        canonicalUrl = `${BASE_URL}/academic-calendar?id=${encodeURIComponent(activeEvent.id)}`;
        ogType = 'article';
        ogImageAlt = `${activeEvent.title} - MDRC Nagaland University Event`;
        publishedDate = activeEvent.date;
      }
    }

    // 4. DYNAMIC DEPARTMENTS METADATA
    if (activeView === 'departments') {
      const deptKey = selectedDepartment || queryTab;
      if (deptKey && deptKey !== 'all') {
        const matchedDept = departments.find(
          d => d.name.toLowerCase() === deptKey.toLowerCase() || 
               d.name.toLowerCase().includes(deptKey.toLowerCase()) || 
               d.id.toLowerCase() === deptKey.toLowerCase()
        );
        if (matchedDept) {
          const deptCleanName = matchedDept.name.replace(/^Department of\s*/i, '');
          pageTitle = `Department of ${deptCleanName} | MDRC | NAGALAND UNIVERSITY`;
          const disciplines = (matchedDept.disciplines || []).join(', ');
          const deptDesc = cleanTextForMeta(
            `${matchedDept.overview || ''} Disciplines: ${disciplines}.`
          );
          if (deptDesc) {
            metaDescription = deptDesc;
          }
          canonicalUrl = `${BASE_URL}/departments/${encodeURIComponent(matchedDept.name.toLowerCase())}`;
          ogImageAlt = `Department of ${deptCleanName} - MDRC Nagaland University`;
        }
      }
    }

    // 5. DYNAMIC COORDINATOR METADATA
    if (activeView === 'coordinator' && coordinator) {
      pageTitle = `${coordinator.name} (${coordinator.designation}) | MDRC | NAGALAND UNIVERSITY`;
      if (coordinator.shortIntroduction) {
        metaDescription = cleanTextForMeta(coordinator.shortIntroduction);
      }
      if (coordinator.photoUrl) {
        ogImage = toAbsoluteImageUrl(coordinator.photoUrl);
        ogImageAlt = `${coordinator.name} - ${coordinator.designation}`;
      }
    }

    // Determine image mime type
    const isPng = ogImage.toLowerCase().endsWith('.png');
    const ogImageType = isPng ? 'image/png' : 'image/jpeg';

    // 6. UPDATE DOCUMENT TITLE
    document.title = pageTitle;

    // Helper to safely set, update or create a meta tag
    const setMetaTag = (attributeName: string, attributeValue: string, content: string) => {
      let meta = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attributeName, attributeValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // 7. CORE STANDARD META TAGS
    setMetaTag('name', 'description', metaDescription);
    setMetaTag(
      'name',
      'keywords',
      'mdrc, MDRC, mdrc nu, nu mdrc, mdrc nagaland university, MDRC Nagaland University, NU MDRC, MDRC NU, Multidisciplinary Research Centre, Multidisciplinary Research Centre Nagaland University, Nagaland University MDRC, MDRC Lumami, Nagaland University Lumami, MDRC official portal'
    );

    // Robots: Noindex for admin, index & follow for public pages
    if (currentConfig.isNoIndex) {
      setMetaTag('name', 'robots', 'noindex, nofollow');
    } else {
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    }

    // 8. CANONICAL LINK
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 9. COMPLETE OPEN GRAPH META TAGS (WhatsApp, Facebook, LinkedIn, Discord)
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', metaDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', 'MDRC | NAGALAND UNIVERSITY');
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:image:secure_url', ogImage);
    setMetaTag('property', 'og:image:type', ogImageType);
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:image:alt', ogImageAlt);
    setMetaTag('property', 'og:locale', 'en_IN');

    // 10. COMPLETE TWITTER CARD META TAGS (X / Twitter)
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', pageTitle);
    setMetaTag('name', 'twitter:description', metaDescription);
    setMetaTag('name', 'twitter:image', ogImage);
    setMetaTag('name', 'twitter:image:alt', ogImageAlt);
    setMetaTag('name', 'twitter:site', '@NagalandUniv');

    // 11. STRUCTURED DATA (Schema.org JSON-LD graph)
    let dynamicScript = document.getElementById('dynamic-structured-data');
    if (!dynamicScript) {
      dynamicScript = document.createElement('script');
      dynamicScript.id = 'dynamic-structured-data';
      dynamicScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(dynamicScript);
    }

    // Build breadcrumbs schema
    const breadcrumbs: { name: string; url: string }[] = [
      { name: 'Home', url: `${BASE_URL}/` }
    ];
    if (activeView !== 'home') {
      breadcrumbs.push({
        name: currentConfig.breadcrumbName,
        url: canonicalUrl
      });
    }

    const breadcrumbListSchema = {
      '@type': 'BreadcrumbList',
      'itemListElement': breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': crumb.name,
        'item': crumb.url
      }))
    };

    const schemaGraph: any[] = [breadcrumbListSchema];

    // If individual news/notice article
    if (activeNews && (activeView === 'news' || activeView === 'notices')) {
      schemaGraph.push({
        '@type': 'NewsArticle',
        '@id': canonicalUrl,
        'headline': activeNews.title,
        'description': metaDescription,
        'image': ogImage,
        'datePublished': publishedDate || new Date().toISOString(),
        'dateModified': publishedDate || new Date().toISOString(),
        'mainEntityOfPage': {
          '@type': 'WebPage',
          '@id': canonicalUrl
        },
        'publisher': {
          '@type': 'EducationalOrganization',
          'name': 'Multidisciplinary Research Centre (MDRC), Nagaland University',
          'url': `${BASE_URL}/`,
          'logo': {
            '@type': 'ImageObject',
            'url': `${BASE_URL}/assets/img/mdrc-logo.png`
          }
        }
      });
    }

    dynamicScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': schemaGraph
    });
  }, [
    activeView, 
    selectedNewsItem, 
    newsList, 
    newsItems, 
    events, 
    departments, 
    selectedDepartment, 
    academicTab, 
    coordinator
  ]);

  return null;
};

