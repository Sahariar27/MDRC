import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  Info
} from 'lucide-react';

export interface SearchResultItem {
  id: string;
  serial: number;
  title: string;
  category: string;
  description: string;
  view: ActiveView;
  tab?: string;
  newsItem?: NewsItem;
  departmentName?: string;
  keywords: string;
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
    coordinator,
    siteConfig
  } = useData();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  // Focus input and lock scroll on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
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

  // Global keyboard shortcut (Escape to close, Cmd+K / Ctrl+K to toggle)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Static portal navigation items
  const staticPortalItems = useMemo<Omit<SearchResultItem, 'serial'>[]>(() => [
    {
      id: 'page-admission-guidelines',
      title: 'Admission Guidelines & Eligibility Criteria',
      category: 'Admissions',
      description: 'Official admission rules, eligibility norms, candidate selection procedure, and reservations.',
      view: 'admission-guidelines',
      keywords: 'admission guidelines eligibility criteria requirements qualifying marks quota reservation registration apply admission process dates'
    },
    {
      id: 'page-seat-matrix',
      title: 'Seat Matrix & Intake Capacity',
      category: 'Admissions',
      description: 'Department-wise intake limits, seat distribution, reservation quotas across Botany, Chemistry, Math, Physics, Zoology, English.',
      view: 'seat-matrix',
      keywords: 'seats seat matrix intake capacity distribution reservation quota admission numbers botany chemistry mathematics physics zoology english'
    },
    {
      id: 'page-fee-structure',
      title: 'Fee Structure & Schedule of Fees',
      category: 'Admissions / Finance',
      description: 'Breakup of academic tuition fees, laboratory fees, examination fees, hostel charges, and payment schedules.',
      view: 'fee-structure',
      keywords: 'fees fee structure tuition hostel payment charges exam laboratory schedule installment cost'
    },
    {
      id: 'page-payment-portal',
      title: 'Online Fee Payment Gateway',
      category: 'Finance / Portal',
      description: 'Secure university fee payment portal via SBI Collect, Net Banking, UPI, debit/credit cards with instant e-receipts.',
      view: 'payment-portal',
      keywords: 'payment fee online pay gateway sbi collect net banking upi transaction receipt fees dues challan'
    },
    {
      id: 'page-how-to-apply',
      title: 'How to Apply for Admissions',
      category: 'Admissions',
      description: 'Step-by-step application walkthrough, document checklist, photo/signature guidelines, and portal submission guide.',
      view: 'how-to-apply',
      keywords: 'how to apply admission application step by step instructions documents form registration portal guidelines submit'
    },
    {
      id: 'page-undergraduate',
      title: 'Undergraduate Programmes (NEP 2020 FYUGP)',
      category: 'Academics',
      description: 'Four-year undergraduate programme framework featuring Major, Minor, Multidisciplinary, AEC, SEC, and VAC courses.',
      view: 'undergraduate',
      keywords: 'undergraduate programme fyugp nep 2020 bsc bachelor of science courses curriculum major minor credit framework'
    },
    {
      id: 'page-bsc-honours',
      title: 'B.Sc. (Honours) Academic Programme',
      category: 'Academics',
      description: '3-year / 4-year degree pathway with advanced core concentrations in scientific disciplines.',
      view: 'academics',
      tab: 'bsc-honours',
      keywords: 'bsc honours b.sc bachelor science honours degree curriculum courses semester syllabus'
    },
    {
      id: 'page-bsc-research',
      title: 'B.Sc. (Honours with Research) Programme',
      category: 'Academics',
      description: 'Fourth-year research track with specialized faculty mentorship, project dissertation, and lab thesis.',
      view: 'academics',
      tab: 'bsc-research',
      keywords: 'bsc honours with research dissertation thesis research project 4th year investigation laboratory'
    },
    {
      id: 'page-exit-options',
      title: 'Academic Structure & Multiple Exit Options',
      category: 'Academics',
      description: 'Multiple exit & entry pathways: Certificate (Year 1), Diploma (Year 2), Degree (Year 3), Honours/Research (Year 4).',
      view: 'academics',
      tab: 'exit-options',
      keywords: 'exit options multiple exit entry nep 2020 certificate diploma degree honours credit bank abc credits'
    },
    {
      id: 'page-syllabus',
      title: 'Curriculum & Syllabi Portal',
      category: 'Academics',
      description: 'Download official course syllabi, semester credit allocations, course codes, and unit outlines.',
      view: 'syllabus',
      keywords: 'syllabus syllabi curriculum subjects courses course code units semesters nep 2020 modules download'
    },
    {
      id: 'page-news',
      title: 'Official News & Notices',
      category: 'Notices',
      description: 'Latest institutional updates, examination circulars, announcements, and press releases.',
      view: 'news',
      keywords: 'news notices circulars announcements press release official updates notifications alerts'
    },
    {
      id: 'page-academic-calendar',
      title: 'Academic Calendar & Schedules',
      category: 'Notices / Academics',
      description: 'Semester timelines, admission dates, class commencement, internal assessment weeks, and holiday lists.',
      view: 'academic-calendar',
      keywords: 'academic calendar schedule dates semester holidays examination commencement timeline vacation'
    },
    {
      id: 'page-prospectus',
      title: 'Prospectus & Information Brochure',
      category: 'Downloads',
      description: 'Official MDRC Nagaland University admission prospectus, campus regulations, and programme guides.',
      view: 'prospectus',
      keywords: 'prospectus brochure handbook bulletin guide download pdf admission details course list'
    },
    {
      id: 'page-downloads',
      title: 'Application Forms & Proformas',
      category: 'Downloads',
      description: 'Standard downloadable application forms, library registration, hostel allotment, and ID card proformas.',
      view: 'downloads',
      keywords: 'downloads forms proforma library form hostel form id card requisition format application'
    },
    {
      id: 'page-coordinator',
      title: 'Coordinator’s Desk & Executive Profile',
      category: 'Administration',
      description: coordinator ? `${coordinator.name} — ${coordinator.designation}, leadership vision and center administration.` : 'Executive leadership, center coordinator, and administration contact.',
      view: 'coordinator',
      keywords: `coordinator director incharge leadership administration office ${coordinator?.name || ''} ${coordinator?.email || ''}`
    },
    {
      id: 'page-faculty',
      title: 'Faculty & Academic Staff Directory',
      category: 'Faculty & Staff',
      description: 'Directory of professors, assistant professors, teaching staff with academic qualifications and research areas.',
      view: 'faculty',
      keywords: 'faculty teachers professors staff directory mentors academic instructors departments'
    },
    {
      id: 'page-departments',
      title: 'Academic Departments & Disciplines',
      category: 'Departments',
      description: 'Multidisciplinary academic disciplines including Botany, Chemistry, Mathematics, Physics, Zoology, and English.',
      view: 'departments',
      tab: 'Chemistry',
      keywords: 'departments disciplines subjects branches botany chemistry mathematics physics zoology english'
    },
    {
      id: 'page-grievances',
      title: 'Feedback & Grievance Redressal Portal',
      category: 'Support',
      description: 'Submit student or institutional grievances online with automated tracking and resolution updates.',
      view: 'grievances',
      keywords: 'grievance complaint feedback redressal student problem issue ticket reference status help'
    },
    {
      id: 'page-contact',
      title: 'Contact MDRC Information Desk',
      category: 'Contact',
      description: `Official campus communication desk: ${siteConfig?.officialEmail || 'mdrc@nagalanduniversity.ac.in'} / ${siteConfig?.officialPhone || ''}`,
      view: 'contact',
      keywords: 'contact phone telephone email address enquiry helpdesk support location reach us'
    },
    {
      id: 'page-location',
      title: 'Campus Location & Physical Address',
      category: 'Contact',
      description: `${siteConfig?.campusLocation || 'Nagaland University Campus'} — geographical location, campus maps, and access route.`,
      view: 'location',
      keywords: 'location address campus map directions route reached kohima lumami nagaland university'
    },
    {
      id: 'page-important-contacts',
      title: 'Important Contacts & Phone Directory',
      category: 'Contact',
      description: 'University emergency helplines, administrative officers, admissions desk, and technical support numbers.',
      view: 'important-contacts',
      keywords: 'important contacts phone directory telephone mobile numbers helpline emergency administration'
    },
    {
      id: 'page-library',
      title: 'Central Science & Multidisciplinary Library',
      category: 'Facilities',
      description: 'Reference textbooks, online e-resources, journals, national digital library access, and reading rooms.',
      view: 'library',
      keywords: 'library books journals e-resources reading catalog digital library periodicals reference'
    },
    {
      id: 'page-research',
      title: 'Research Initiatives & Ongoing Projects',
      category: 'Research',
      description: 'Active interdisciplinary research grants, institutional funding, experimental science projects.',
      view: 'research',
      keywords: 'research projects grants funding investigators laboratory publications innovations science'
    },
    {
      id: 'page-facilities',
      title: 'Laboratory Facilities & Infrastructure',
      category: 'Facilities',
      description: 'State-of-the-art scientific laboratories, instrumentation facilities, modern classrooms, and research equipment.',
      view: 'facilities',
      keywords: 'facilities laboratories equipment instrumentation smart classrooms computers infrastructure'
    },
    {
      id: 'page-about',
      title: 'About MDRC — Multidisciplinary Research Centre',
      category: 'About',
      description: 'Establishment history, mandate, vision, mission, and interdisciplinary objectives at Nagaland University.',
      view: 'about',
      keywords: 'about mdrc history mandate vision mission genesis establishment university'
    }
  ], [coordinator, siteConfig]);

  // Build comprehensive searchable dataset
  const allSearchableItems = useMemo<SearchResultItem[]>(() => {
    const items: Omit<SearchResultItem, 'serial'>[] = [...staticPortalItems];

    // Add individual departments
    departments.forEach((dept) => {
      items.push({
        id: `dept-${dept.id || dept.name}`,
        title: `Department of ${dept.name}`,
        category: 'Department',
        description: dept.overview || `Academic discipline of ${dept.name} offering undergraduate study and research facilities.`,
        view: 'departments',
        tab: dept.name,
        departmentName: dept.name,
        keywords: `department ${dept.name} ${dept.code || ''} ${dept.disciplines?.join(' ') || ''} ${dept.overview || ''}`
      });
    });

    // Add faculty members
    facultyList.forEach((fac) => {
      items.push({
        id: `fac-${fac.id}`,
        title: `${fac.name} (${fac.designation})`,
        category: 'Faculty',
        description: `Department of ${fac.department}${fac.specialisation ? ` • Specialisation: ${fac.specialisation}` : ''}${fac.email ? ` • ${fac.email}` : ''}`,
        view: 'faculty',
        keywords: `faculty teacher professor ${fac.name} ${fac.designation} ${fac.department} ${fac.specialisation || ''} ${fac.email || ''}`
      });
    });

    // Add dynamic news & notices
    newsItems.forEach((news) => {
      items.push({
        id: `news-${news.id}`,
        title: news.title,
        category: news.category ? `Notice: ${news.category}` : 'Official Notice',
        description: `${news.date ? `Date: ${news.date} — ` : ''}${news.shortDescription || news.title}`,
        view: 'news',
        newsItem: news,
        keywords: `news notice circular announcement update ${news.title} ${news.category || ''} ${news.shortDescription || ''} ${news.date || ''}`
      });
    });

    // Add syllabus documents
    syllabusDocs.forEach((syl) => {
      items.push({
        id: `syl-${syl.id}`,
        title: `${syl.title} (${syl.code || syl.programme})`,
        category: 'Syllabus',
        description: `Programme: ${syl.programme}${syl.semester ? ` • Semester: ${syl.semester}` : ''}${syl.credits ? ` • ${syl.credits} Credits` : ''}`,
        view: 'syllabus',
        keywords: `syllabus course curriculum ${syl.title} ${syl.code} ${syl.programme} ${syl.semester || ''}`
      });
    });

    // Add downloadable documents
    downloads.forEach((doc) => {
      items.push({
        id: `doc-${doc.id}`,
        title: doc.title,
        category: doc.category ? `Download: ${doc.category}` : 'Downloads',
        description: `Official Document: ${doc.fileName}${doc.fileSize ? ` (${doc.fileSize})` : ''}`,
        view: 'downloads',
        keywords: `download document file pdf ${doc.title} ${doc.category || ''} ${doc.fileName || ''}`
      });
    });

    // Add admission notifications
    admissions.forEach((adm) => {
      items.push({
        id: `adm-${adm.id}`,
        title: adm.title,
        category: 'Admission Alert',
        description: `Eligibility: ${adm.eligibility || 'Refer to guidelines'}${adm.deadline ? ` • Deadline: ${adm.deadline}` : ''}`,
        view: 'admission-guidelines',
        keywords: `admission apply eligibility deadline intake quota ${adm.title} ${adm.eligibility || ''}`
      });
    });

    // Assign sequential serial numbers
    return items.map((item, idx) => ({
      ...item,
      serial: idx + 1
    }));
  }, [staticPortalItems, departments, facultyList, newsItems, syllabusDocs, downloads, admissions]);

  // Filtered results based on search query
  const searchResults = useMemo<SearchResultItem[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return [];
    }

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
  }, [query, allSearchableItems]);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Scroll selected item into view
  useEffect(() => {
    if (resultsContainerRef.current) {
      const selectedEl = resultsContainerRef.current.querySelector<HTMLElement>(`[data-index="${selectedIndex}"]`);
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex]);

  // Handle keyboard navigation inside results
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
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
      e.preventDefault();
      if (searchResults.length > 0 && searchResults[selectedIndex]) {
        handleSelectItem(searchResults[selectedIndex]);
      }
    }
  };

  const handleSelectItem = (item: SearchResultItem) => {
    onClose();

    if (item.departmentName) {
      setSelectedDepartment(item.departmentName);
    }
    if (item.newsItem) {
      setSelectedNewsItem(item.newsItem);
    }

    navigateTo(item.view, item.tab);

    // Smooth scroll to top of destination
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const popularSuggestions = [
    { label: 'Admission', query: 'admission' },
    { label: 'Syllabus', query: 'syllabus' },
    { label: 'Fee Structure', query: 'fee' },
    { label: 'Chemistry', query: 'chemistry' },
    { label: 'Physics', query: 'physics' },
    { label: 'Faculty Directory', query: 'faculty' },
    { label: 'Notices & Circulars', query: 'notice' },
    { label: 'Academic Calendar', query: 'calendar' },
    { label: 'Payment Gateway', query: 'payment' },
    { label: 'Contact Helpdesk', query: 'contact' }
  ];

  if (!isOpen) return null;

  return (
    <div
      id="search-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 sm:pt-16 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="search-modal-container"
        className="w-full max-w-2xl bg-slate-900 border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-slate-100 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Input Bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-white/[0.08] bg-slate-900/90 gap-3">
          <Search className="w-5 h-5 text-blue-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search admission, syllabus, departments, faculty, fees..."
            className="flex-1 bg-transparent text-white placeholder-slate-400 text-sm sm:text-base font-normal focus:outline-none"
            aria-label="Search MDRC portal"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 rounded-lg text-xs font-medium text-slate-400 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>ESC</span>
          </button>
        </div>

        {/* Dynamic Status / Count Bar */}
        {query.trim() && (
          <div className="px-4 py-2 bg-slate-950/50 border-b border-white/[0.05] flex items-center justify-between text-xs text-slate-400">
            <span>
              {searchResults.length > 0 ? (
                <span>
                  Showing <strong className="text-blue-400 font-semibold">{searchResults.length}</strong> matching result{searchResults.length === 1 ? '' : 's'} for &ldquo;<span className="text-white font-medium">{query}</span>&rdquo;
                </span>
              ) : (
                <span className="text-amber-400 font-medium flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" />
                  No matching results found
                </span>
              )}
            </span>
            {searchResults.length > 0 && (
              <span className="hidden sm:inline text-slate-500">
                Use <kbd className="px-1 py-0.5 bg-white/[0.06] rounded border border-white/[0.08] text-[10px]">↑</kbd> <kbd className="px-1 py-0.5 bg-white/[0.06] rounded border border-white/[0.08] text-[10px]">↓</kbd> to navigate, <kbd className="px-1 py-0.5 bg-white/[0.06] rounded border border-white/[0.08] text-[10px]">↵</kbd> to open
              </span>
            )}
          </div>
        )}

        {/* Results Container */}
        <div 
          ref={resultsContainerRef} 
          className="flex-1 overflow-y-auto divide-y divide-white/[0.04] max-h-[60vh] p-2 sm:p-3 space-y-1"
        >
          {/* STATE 1: Query has matches - Serial list */}
          {query.trim() && searchResults.length > 0 && (
            <div className="space-y-1.5" role="listbox">
              {searchResults.map((item, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <div
                    key={item.id}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectItem(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`group relative p-3 sm:p-3.5 rounded-xl transition-all cursor-pointer flex items-start gap-3.5 border ${
                      isSelected
                        ? 'bg-blue-600/15 border-blue-500/40 text-white shadow-md'
                        : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.06] hover:border-white/[0.1] text-slate-200'
                    }`}
                  >
                    {/* Serial Number Badge */}
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold font-mono transition-colors ${
                        isSelected
                          ? 'bg-blue-500 text-white shadow-sm'
                          : 'bg-white/[0.08] text-slate-300 group-hover:bg-white/[0.14] group-hover:text-white'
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

                    {/* Action Arrow */}
                    <div className="flex-shrink-0 self-center pl-1 text-slate-500 group-hover:text-blue-400 transition-colors">
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* STATE 2: Query entered but NO DATA FOUND */}
          {query.trim() && searchResults.length === 0 && (
            <div className="py-10 px-4 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Search className="w-6 h-6" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h3 className="text-base font-semibold text-white">
                  No data found
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We couldn&rsquo;t find any records matching &ldquo;<span className="text-white font-medium">{query}</span>&rdquo;. Try searching something related to university programmes, admissions, or faculty.
                </p>
              </div>

              {/* Related search suggestions */}
              <div className="pt-2">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                  Try searching something related:
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg mx-auto">
                  {popularSuggestions.map((sug) => (
                    <button
                      key={sug.label}
                      onClick={() => setQuery(sug.query)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.06] hover:bg-blue-600/20 hover:text-blue-300 hover:border-blue-500/30 border border-white/[0.08] text-slate-300 transition-all cursor-pointer"
                    >
                      {sug.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STATE 3: Query is empty - Helpful starting state */}
          {!query.trim() && (
            <div className="py-6 px-4 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>Popular Search Topics</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {popularSuggestions.map((sug) => (
                    <button
                      key={sug.label}
                      onClick={() => setQuery(sug.query)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] hover:bg-blue-600/20 hover:text-blue-300 hover:border-blue-500/30 border border-white/[0.08] text-slate-300 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Search className="w-3 h-3 text-slate-400" />
                      <span>{sug.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Compass className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Quick Portal Shortcuts</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() => handleSelectItem({
                      id: 'sc-admission',
                      serial: 1,
                      title: 'Admission Guidelines',
                      category: 'Admissions',
                      description: 'Rules & eligibility',
                      view: 'admission-guidelines',
                      keywords: ''
                    })}
                    className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] text-left flex items-center justify-between group transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                        <FileText className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                        Admission Guidelines
                      </span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                  </button>

                  <button
                    onClick={() => handleSelectItem({
                      id: 'sc-syllabus',
                      serial: 2,
                      title: 'Curriculum & Syllabi',
                      category: 'Academics',
                      description: 'Course syllabi',
                      view: 'syllabus',
                      keywords: ''
                    })}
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

                  <button
                    onClick={() => handleSelectItem({
                      id: 'sc-departments',
                      serial: 3,
                      title: 'Departments & Disciplines',
                      category: 'Departments',
                      description: 'All disciplines',
                      view: 'departments',
                      keywords: ''
                    })}
                    className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] text-left flex items-center justify-between group transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                        Academic Departments
                      </span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                  </button>

                  <button
                    onClick={() => handleSelectItem({
                      id: 'sc-payment',
                      serial: 4,
                      title: 'Fee Payment Portal',
                      category: 'Finance',
                      description: 'Online payment',
                      view: 'payment-portal',
                      keywords: ''
                    })}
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
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Status */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span>MDRC Official Search Engine</span>
            <span>•</span>
            <span>Nagaland University</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <CornerDownLeft className="w-3 h-3 text-slate-400" />
              <span>Select</span>
            </span>
            <span className="flex items-center gap-1">
              <span>Esc</span>
              <span>Close</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
