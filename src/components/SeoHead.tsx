import React, { useEffect } from 'react';
import { useData } from '../context/DataContext';
import { ActiveView } from '../types';

interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  h1: string;
  breadcrumbName: string;
  isNoIndex?: boolean;
}

const BASE_URL = 'https://mdrc.in';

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
    title: 'Faculty Directory | MDRC | NAGALAND UNIVERSITY',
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
    title: 'Research & Development | MDRC | NAGALAND UNIVERSITY',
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
    title: 'Campus Location & How to Reach | MDRC | NAGALAND UNIVERSITY',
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
    title: 'Infrastructure & Central Instrumentation Facility | MDRC | NAGALAND UNIVERSITY',
    description: 'Explore state-of-the-art laboratory infrastructure, Central Instrumentation Facility (CIF), computing clusters, and library at MDRC Nagaland University.',
    path: '/facilities',
    h1: 'MDRC Infrastructure & Facilities',
    breadcrumbName: 'Facilities'
  },
  academics: {
    title: 'Academic Programmes & FYUGP | MDRC | NAGALAND UNIVERSITY',
    description: 'Explore the Four-Year Undergraduate Programme (FYUGP), multidisciplinary credit framework, and academic curriculum at MDRC Nagaland University.',
    path: '/academics',
    h1: 'Academic Programmes & Academic Framework',
    breadcrumbName: 'Academics'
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
    title: 'Fee Structure | MDRC | NAGALAND UNIVERSITY',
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
    title: 'MDRC Central Library & E-Resources | MDRC | NAGALAND UNIVERSITY',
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
    title: 'Students Portal & Representatives | MDRC | NAGALAND UNIVERSITY',
    description: 'Student representatives, council leadership, and student directory at Multidisciplinary Research Centre (MDRC), Nagaland University.',
    path: '/students',
    h1: 'Students Portal & Directory',
    breadcrumbName: 'Students'
  },
  'student-representative': {
    title: 'Student Representatives | MDRC | NAGALAND UNIVERSITY',
    description: 'Official student leadership, batch coordinators, and academic cohort representatives at Multidisciplinary Research Centre (MDRC), Nagaland University.',
    path: '/student-representative',
    h1: 'Student Representatives & Council Leadership',
    breadcrumbName: 'Student Representatives'
  },
  'student-info': {
    title: 'Student Info Directory | MDRC | NAGALAND UNIVERSITY',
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

export const SeoHead: React.FC = () => {
  const { activeView, selectedNewsItem } = useData();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    // Determine current metadata
    let currentConfig: PageSeoMeta = PAGE_SEO_CONFIG[activeView] || PAGE_SEO_CONFIG.home;
    let canonicalUrl = `${BASE_URL}${currentConfig.path === '/' ? '/' : currentConfig.path}`;
    let pageTitle = currentConfig.title;
    let metaDescription = currentConfig.description;
    let ogType = 'website';

    // If viewing an individual news or notice item
    if (selectedNewsItem && (activeView === 'news' || activeView === 'notices')) {
      const cleanSnippet = selectedNewsItem.snippet || selectedNewsItem.description || '';
      pageTitle = `${selectedNewsItem.title} | MDRC | NAGALAND UNIVERSITY`;
      metaDescription = cleanSnippet.length > 155
        ? `${cleanSnippet.substring(0, 152).trim()}...`
        : (cleanSnippet || metaDescription);
      canonicalUrl = `${BASE_URL}/news?id=${encodeURIComponent(selectedNewsItem.id)}`;
      ogType = 'article';
    }

    // 1. Update Title
    document.title = pageTitle;

    // Helper to safely set or create a meta tag
    const setMetaTag = (attributeName: string, attributeValue: string, content: string) => {
      let meta = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attributeName, attributeValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // 2. Meta description & keywords
    setMetaTag('name', 'description', metaDescription);
    setMetaTag(
      'name',
      'keywords',
      'mdrc, MDRC, mdrc nu, nu mdrc, mdrc nagaland university, MDRC Nagaland University, NU MDRC, MDRC NU, Multidisciplinary Research Centre, Multidisciplinary Research Centre Nagaland University, Nagaland University MDRC, MDRC Lumami, Nagaland University Lumami, MDRC official portal'
    );

    // 3. Meta robots: Noindex for admin, index & follow for public pages
    if (currentConfig.isNoIndex) {
      setMetaTag('name', 'robots', 'noindex, nofollow');
    } else {
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    }

    // 4. Canonical URL link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 5. Open Graph Meta Tags
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', metaDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', 'MDRC | NAGALAND UNIVERSITY');
    setMetaTag('property', 'og:image', `${BASE_URL}/assets/img/mdrc-logo.png`);

    // 6. Twitter Card Meta Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', pageTitle);
    setMetaTag('name', 'twitter:description', metaDescription);
    setMetaTag('name', 'twitter:image', `${BASE_URL}/assets/img/mdrc-logo.png`);

    // 7. Structured Data (Schema.org) injection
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

    // Build schemas graph
    const schemaGraph: any[] = [breadcrumbListSchema];

    // If individual news item, add NewsArticle schema
    if (selectedNewsItem && (activeView === 'news' || activeView === 'notices')) {
      schemaGraph.push({
        '@type': 'NewsArticle',
        '@id': canonicalUrl,
        'headline': selectedNewsItem.title,
        'description': metaDescription,
        'datePublished': selectedNewsItem.date || new Date().toISOString(),
        'dateModified': selectedNewsItem.date || new Date().toISOString(),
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
  }, [activeView, selectedNewsItem]);

  return null;
};
