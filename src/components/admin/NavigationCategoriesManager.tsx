import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { NavCategory, NavSubItem, ActiveView } from '../../types';
import {
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  ChevronRight,
  Layers,
  Building2,
  GraduationCap,
  Users,
  FileText,
  FolderDown,
  Phone,
  UserCheck,
  BookOpen,
  Award,
  Sparkles,
  Search,
  ExternalLink,
  ShieldAlert,
  Sliders,
  FolderPlus,
  ArrowRight
} from 'lucide-react';

interface NavigationCategoriesManagerProps {
  showNotification: (msg: string) => void;
  onNavigateToStudents?: () => void;
}

const AVAILABLE_ICONS = [
  { name: 'Building2', label: 'Building (About)', icon: Building2 },
  { name: 'GraduationCap', label: 'Graduation Cap (Academics)', icon: GraduationCap },
  { name: 'Users', label: 'Users (Faculty)', icon: Users },
  { name: 'Layers', label: 'Layers (Departments)', icon: Layers },
  { name: 'FileText', label: 'File Text (Admissions)', icon: FileText },
  { name: 'FolderDown', label: 'Folder Down (Downloads)', icon: FolderDown },
  { name: 'Phone', label: 'Phone (Contact)', icon: Phone },
  { name: 'UserCheck', label: 'User Check (Students)', icon: UserCheck },
  { name: 'BookOpen', label: 'Book Open (Curriculum)', icon: BookOpen },
  { name: 'Award', label: 'Award (Achievements)', icon: Award },
  { name: 'Sparkles', label: 'Sparkles (Special/Centres)', icon: Sparkles }
];

const PRESET_VIEWS: { value: ActiveView; label: string }[] = [
  { value: 'home', label: 'Home Page' },
  { value: 'about', label: 'About MDRC' },
  { value: 'vision', label: 'Vision & Mission' },
  { value: 'coordinator', label: 'Coordinator Desk' },
  { value: 'faculty', label: 'Faculty Directory' },
  { value: 'academics', label: 'Academics (Main Overview)' },
  { value: 'academic-structure', label: 'Academic Structure & NEP Exit Options' },
  { value: 'bsc-honours', label: 'B.Sc. (Honours) — 3 Years' },
  { value: 'bsc-research', label: 'B.Sc. (Honours with Research) — 4 Years & Ph.D.' },
  { value: 'undergraduate', label: 'Undergraduate Programmes' },
  { value: 'syllabus', label: 'Curriculum & Syllabi' },
  { value: 'departments', label: 'Departments & Disciplines' },
  { value: 'admissions', label: 'Admissions' },
  { value: 'admission-guidelines', label: 'Admission Guidelines' },
  { value: 'seat-matrix', label: 'Seat Matrix' },
  { value: 'fee-structure', label: 'Fee Structure' },
  { value: 'payment-portal', label: 'Online Fee Payment' },
  { value: 'how-to-apply', label: 'How to Apply' },
  { value: 'news', label: 'News & Official Notices' },
  { value: 'academic-calendar', label: 'Academic Calendar' },
  { value: 'prospectus', label: 'Prospectus' },
  { value: 'downloads', label: 'Downloads & Forms' },
  { value: 'contact', label: 'Contact MDRC' },
  { value: 'location', label: 'Location & Map' },
  { value: 'important-contacts', label: 'Important Contacts' },
  { value: 'grievances', label: 'Grievance Desk' },
  { value: 'student-representative', label: 'Student Representatives (Only)' },
  { value: 'student-info', label: 'Student Info Directory (Only)' },
  { value: 'students', label: 'Students Portal' }
];

export const NavigationCategoriesManager: React.FC<NavigationCategoriesManagerProps> = ({
  showNotification,
  onNavigateToStudents
}) => {
  const {
    navCategories = [],
    addNavCategory,
    updateNavCategory,
    deleteNavCategory,
    toggleHideNavCategory,
    reorderNavCategories,
    addNavSubItem,
    updateNavSubItem,
    deleteNavSubItem,
    toggleHideNavSubItem,
    reorderNavSubItems
  } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    students: true // Expanded by default so user immediately sees STUDENTS subcategories
  });

  // Category Modal State
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<NavCategory | null>(null);
  const [categoryTitle, setCategoryTitle] = useState('');
  const [categoryIconName, setCategoryIconName] = useState('Layers');
  const [categoryIsHidden, setCategoryIsHidden] = useState(false);

  // SubItem Modal State
  const [isSubItemModalOpen, setIsSubItemModalOpen] = useState(false);
  const [targetCategoryId, setTargetCategoryId] = useState<string | null>(null);
  const [editingSubItem, setEditingSubItem] = useState<NavSubItem | null>(null);
  const [subItemLabel, setSubItemLabel] = useState('');
  const [subItemDestinationType, setSubItemDestinationType] = useState<'view' | 'external'>('view');
  const [subItemView, setSubItemView] = useState<ActiveView>('students');
  const [subItemTab, setSubItemTab] = useState('');
  const [subItemExternalUrl, setSubItemExternalUrl] = useState('');
  const [subItemIsHidden, setSubItemIsHidden] = useState(false);

  // Delete confirmations
  const [categoryToDelete, setCategoryToDelete] = useState<NavCategory | null>(null);
  const [subItemToDelete, setSubItemToDelete] = useState<{ categoryId: string; subItem: NavSubItem } | null>(null);

  const toggleExpand = (catId: string) => {
    setExpandedCategories(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  // Open Modal to Add Category
  const handleOpenAddCategory = () => {
    setEditingCategory(null);
    setCategoryTitle('');
    setCategoryIconName('Layers');
    setCategoryIsHidden(false);
    setIsCategoryModalOpen(true);
  };

  // Open Modal to Edit Category
  const handleOpenEditCategory = (cat: NavCategory) => {
    setEditingCategory(cat);
    setCategoryTitle(cat.title);
    setCategoryIconName(cat.iconName || 'Layers');
    setCategoryIsHidden(Boolean(cat.isHidden));
    setIsCategoryModalOpen(true);
  };

  // Save Category Form
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryTitle.trim()) return;

    try {
      if (editingCategory) {
        await updateNavCategory(editingCategory.id, {
          title: categoryTitle.trim().toUpperCase(),
          iconName: categoryIconName,
          isHidden: categoryIsHidden
        });
        showNotification(`Updated main category "${categoryTitle.trim().toUpperCase()}".`);
      } else {
        await addNavCategory({
          title: categoryTitle.trim().toUpperCase(),
          iconName: categoryIconName,
          isHidden: categoryIsHidden,
          items: []
        });
        showNotification(`Added new main category "${categoryTitle.trim().toUpperCase()}".`);
      }
      setIsCategoryModalOpen(false);
    } catch (err) {
      console.error(err);
      showNotification('Failed to save category. Please try again.');
    }
  };

  // Confirm Delete Category
  const handleConfirmDeleteCategory = async () => {
    if (!categoryToDelete) return;
    try {
      await deleteNavCategory(categoryToDelete.id);
      showNotification(`Deleted category "${categoryToDelete.title}".`);
      setCategoryToDelete(null);
    } catch (err) {
      console.error(err);
      showNotification('Failed to delete category.');
    }
  };

  // Move Category Up / Down
  const handleMoveCategory = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= navCategories.length) return;

    const newOrder = [...navCategories];
    const [moved] = newOrder.splice(index, 1);
    newOrder.splice(targetIndex, 0, moved);

    try {
      await reorderNavCategories(newOrder);
      showNotification('Navigation categories reordered.');
    } catch (err) {
      console.error(err);
    }
  };

  // Sub-items
  const handleOpenAddSubItem = (catId: string) => {
    setTargetCategoryId(catId);
    setEditingSubItem(null);
    setSubItemLabel('');
    setSubItemDestinationType('view');
    setSubItemView(catId === 'students' ? 'students' : 'about');
    setSubItemTab('');
    setSubItemExternalUrl('');
    setSubItemIsHidden(false);
    setIsSubItemModalOpen(true);
  };

  const handleOpenEditSubItem = (catId: string, sub: NavSubItem) => {
    setTargetCategoryId(catId);
    setEditingSubItem(sub);
    setSubItemLabel(sub.label);
    if (sub.externalUrl) {
      setSubItemDestinationType('external');
      setSubItemExternalUrl(sub.externalUrl);
      setSubItemView('home');
      setSubItemTab('');
    } else {
      setSubItemDestinationType('view');
      setSubItemView((sub.view as ActiveView) || 'home');
      setSubItemTab(sub.tab || '');
      setSubItemExternalUrl('');
    }
    setSubItemIsHidden(Boolean(sub.isHidden));
    setIsSubItemModalOpen(true);
  };

  const handleSaveSubItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetCategoryId || !subItemLabel.trim()) return;

    try {
      const subData: Omit<NavSubItem, 'id'> = {
        label: subItemLabel.trim(),
        isHidden: subItemIsHidden,
        view: subItemDestinationType === 'view' ? subItemView : undefined,
        tab: subItemDestinationType === 'view' && subItemTab.trim() ? subItemTab.trim() : undefined,
        externalUrl: subItemDestinationType === 'external' ? subItemExternalUrl.trim() : undefined
      };

      if (editingSubItem) {
        await updateNavSubItem(targetCategoryId, editingSubItem.id, subData);
        showNotification(`Updated subcategory "${subItemLabel.trim()}".`);
      } else {
        await addNavSubItem(targetCategoryId, subData);
        showNotification(`Added subcategory "${subItemLabel.trim()}".`);
        // Expand the category to show new item
        setExpandedCategories(prev => ({ ...prev, [targetCategoryId]: true }));
      }
      setIsSubItemModalOpen(false);
    } catch (err) {
      console.error(err);
      showNotification('Failed to save subcategory.');
    }
  };

  const handleConfirmDeleteSubItem = async () => {
    if (!subItemToDelete) return;
    try {
      await deleteNavSubItem(subItemToDelete.categoryId, subItemToDelete.subItem.id);
      showNotification(`Deleted subcategory "${subItemToDelete.subItem.label}".`);
      setSubItemToDelete(null);
    } catch (err) {
      console.error(err);
      showNotification('Failed to delete subcategory.');
    }
  };

  const handleMoveSubItem = async (catId: string, itemIdx: number, direction: 'up' | 'down') => {
    const cat = navCategories.find(c => c.id === catId);
    if (!cat || !cat.items) return;

    const targetIdx = direction === 'up' ? itemIdx - 1 : itemIdx + 1;
    if (targetIdx < 0 || targetIdx >= cat.items.length) return;

    const newItems = [...cat.items];
    const [moved] = newItems.splice(itemIdx, 1);
    newItems.splice(targetIdx, 0, moved);

    try {
      await reorderNavSubItems(catId, newItems);
      showNotification('Subcategories reordered.');
    } catch (err) {
      console.error(err);
    }
  };

  // Helper for rendering icons
  const renderIcon = (name?: string, className: string = 'w-4 h-4') => {
    const found = AVAILABLE_ICONS.find(i => i.name === name);
    if (found) {
      const IconComp = found.icon;
      return <IconComp className={className} />;
    }
    return <Layers className={className} />;
  };

  // Filtered categories
  const filteredCategories = navCategories.filter(cat => {
    const matchesCat = cat.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSub = (cat.items || []).some(sub => sub.label.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat || matchesSub;
  });

  const totalPublicVisible = navCategories.filter(c => !c.isHidden).length;
  const totalHidden = navCategories.filter(c => c.isHidden).length;

  const studentsCategory = navCategories.find(c => c.id === 'students' || c.title.toLowerCase() === 'students');
  const isStudentsHidden = studentsCategory ? Boolean(studentsCategory.isHidden) : true;

  return (
    <div className="space-y-6">
      {/* Top Banner highlighting the requested STUDENTS category */}
      <div className={`p-4 rounded-2xl border backdrop-blur-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
        isStudentsHidden
          ? 'bg-indigo-950/40 border-indigo-500/30'
          : 'bg-emerald-950/20 border-emerald-500/30'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2.5 rounded-xl border flex-shrink-0 mt-0.5 sm:mt-0 ${
            isStudentsHidden
              ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          }`}>
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-white">
                Main Category "STUDENTS" Configured
              </h3>
              {isStudentsHidden ? (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold flex items-center gap-1">
                  <EyeOff className="w-3 h-3" />
                  <span>Hidden from Public Website</span>
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  <span>Visible on Public Website</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Contains subcategories <strong className="text-white">Student Representative</strong> and <strong className="text-white">Student Info</strong>. {isStudentsHidden ? 'Currently hidden from public website navigation. Click Unhide to display on the public navigation menu.' : 'Currently active and visible on the public website navigation menu.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto flex-shrink-0">
          {studentsCategory && (
            <button
              type="button"
              onClick={async () => {
                await toggleHideNavCategory(studentsCategory.id);
                showNotification(
                  isStudentsHidden
                    ? 'Main category "STUDENTS" is now VISIBLE on public website.'
                    : 'Main category "STUDENTS" is now HIDDEN from public website.'
                );
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                isStudentsHidden
                  ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-500/40'
                  : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border-emerald-500/40'
              }`}
              title={isStudentsHidden ? 'Make STUDENTS visible on public website' : 'Hide STUDENTS from public website'}
            >
              {isStudentsHidden ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-amber-300" />
                  <span>Unhide Category</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Hide Category</span>
                </>
              )}
            </button>
          )}

          {onNavigateToStudents && (
            <button
              onClick={onNavigateToStudents}
              className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-1.5 cursor-pointer flex-shrink-0"
            >
              <span>Manage Students Data</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Control bar: Search, stats & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search categories or subcategories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400">
            <span className="px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold">
              {totalPublicVisible} Public
            </span>
            <span className="px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 font-semibold">
              {totalHidden} Hidden
            </span>
          </div>
        </div>

        <button
          onClick={handleOpenAddCategory}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Main Category</span>
        </button>
      </div>

      {/* Main Category Cards List */}
      <div className="space-y-4">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <Layers className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-300">No categories found</p>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search query or add a new category.</p>
          </div>
        ) : (
          filteredCategories.map((cat, catIdx) => {
            const isExpanded = expandedCategories[cat.id] ?? false;
            const subItemsCount = cat.items?.length || 0;
            const visibleSubCount = (cat.items || []).filter(i => !i.isHidden).length;

            return (
              <div
                key={cat.id}
                className={`rounded-2xl border transition-all ${
                  cat.isHidden
                    ? 'bg-amber-950/10 border-amber-500/30 shadow-sm'
                    : 'bg-white/[0.02] border-white/[0.08] hover:border-white/[0.15]'
                }`}
              >
                {/* Category Header Row */}
                <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Reorder Buttons */}
                    <div className="flex flex-col gap-0.5">
                      <button
                        onClick={() => handleMoveCategory(catIdx, 'up')}
                        disabled={catIdx === 0}
                        title="Move Up"
                        className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white disabled:opacity-20 disabled:hover:bg-transparent cursor-pointer"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleMoveCategory(catIdx, 'down')}
                        disabled={catIdx === navCategories.length - 1}
                        title="Move Down"
                        className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white disabled:opacity-20 disabled:hover:bg-transparent cursor-pointer"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Icon Badge */}
                    <div className={`p-2.5 rounded-xl border flex-shrink-0 ${
                      cat.isHidden
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {renderIcon(cat.iconName, 'w-4 h-4')}
                    </div>

                    {/* Title & Info */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm font-bold text-white tracking-wide uppercase truncate">
                          {cat.title}
                        </h4>

                        {cat.isHidden ? (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold flex items-center gap-1">
                            <EyeOff className="w-3 h-3" />
                            <span>Hidden from Website</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>Visible on Website</span>
                          </span>
                        )}

                        {cat.id === 'students' && (
                          <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold">
                            Special Section
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-400 mt-0.5">
                        {subItemsCount} subcategories ({visibleSubCount} public) • ID: <code className="text-slate-500 text-[11px]">{cat.id}</code>
                      </p>
                    </div>
                  </div>

                  {/* Actions for Category */}
                  <div className="flex items-center gap-1.5 flex-wrap self-end md:self-auto">
                    {/* Toggle Hide / Show Button */}
                    <button
                      onClick={async () => {
                        await toggleHideNavCategory(cat.id);
                        showNotification(
                          cat.isHidden
                            ? `Category "${cat.title}" is now VISIBLE on public website.`
                            : `Category "${cat.title}" is now HIDDEN from public website.`
                        );
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all cursor-pointer ${
                        cat.isHidden
                          ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-500/40'
                          : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border-white/[0.08]'
                      }`}
                      title={cat.isHidden ? 'Make visible on public website' : 'Hide from public website'}
                    >
                      {cat.isHidden ? <Eye className="w-3.5 h-3.5 text-amber-400" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                      <span>{cat.isHidden ? 'Unhide' : 'Hide'}</span>
                    </button>

                    {/* Edit Category */}
                    <button
                      onClick={() => handleOpenEditCategory(cat)}
                      className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer"
                      title="Edit Category Name & Icon"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-slate-400" />
                      <span className="hidden sm:inline">Edit</span>
                    </button>

                    {/* Add Subcategory */}
                    <button
                      onClick={() => handleOpenAddSubItem(cat.id)}
                      className="px-2.5 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 hover:text-white border border-blue-500/30 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                      title="Add Subcategory"
                    >
                      <Plus className="w-3.5 h-3.5 text-blue-400" />
                      <span>Add Sub</span>
                    </button>

                    {/* Delete Category */}
                    <button
                      onClick={() => setCategoryToDelete(cat)}
                      className="p-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-rose-500/20 transition-colors cursor-pointer"
                      title="Delete Category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    {/* Expand/Collapse */}
                    <button
                      onClick={() => toggleExpand(cat.id)}
                      className="p-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/[0.08] transition-colors cursor-pointer ml-1"
                      title={isExpanded ? 'Collapse subcategories' : 'Expand subcategories'}
                    >
                      <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Subcategories Container */}
                {isExpanded && (
                  <div className="border-t border-white/[0.06] bg-black/20 p-4 sm:p-5 space-y-2 rounded-b-2xl">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.04]">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Subcategories of {cat.title}
                      </span>
                      <button
                        onClick={() => handleOpenAddSubItem(cat.id)}
                        className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Subcategory</span>
                      </button>
                    </div>

                    {(!cat.items || cat.items.length === 0) ? (
                      <p className="text-xs text-slate-500 py-3 text-center italic">
                        No subcategories added yet. Click "Add Subcategory" above to add items.
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        {cat.items.map((subItem, subIdx) => (
                          <div
                            key={subItem.id || subIdx}
                            className={`p-2.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-all ${
                              subItem.isHidden
                                ? 'bg-amber-950/20 border-amber-500/20 text-slate-400'
                                : 'bg-white/[0.02] border-white/[0.04] text-slate-200 hover:bg-white/[0.04]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {/* Subitem Reorder */}
                              <div className="flex items-center gap-0.5">
                                <button
                                  onClick={() => handleMoveSubItem(cat.id, subIdx, 'up')}
                                  disabled={subIdx === 0}
                                  className="p-1 rounded hover:bg-white/10 text-slate-500 hover:text-white disabled:opacity-20 cursor-pointer"
                                  title="Move Up"
                                >
                                  <ChevronUp className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={() => handleMoveSubItem(cat.id, subIdx, 'down')}
                                  disabled={subIdx === (cat.items?.length || 1) - 1}
                                  className="p-1 rounded hover:bg-white/10 text-slate-500 hover:text-white disabled:opacity-20 cursor-pointer"
                                  title="Move Down"
                                >
                                  <ChevronDown className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />

                              <span className="text-xs font-semibold text-white truncate">
                                {subItem.label}
                              </span>

                              {subItem.isHidden && (
                                <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                                  Hidden
                                </span>
                              )}

                              {subItem.externalUrl ? (
                                <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[10px] font-medium flex items-center gap-1">
                                  <span>External Link</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px] font-medium">
                                  View: {subItem.view} {subItem.tab ? `(${subItem.tab})` : ''}
                                </span>
                              )}
                            </div>

                            {/* Subitem Actions */}
                            <div className="flex items-center gap-1 self-end sm:self-auto">
                              {/* Toggle hide subitem */}
                              <button
                                onClick={async () => {
                                  await toggleHideNavSubItem(cat.id, subItem.id);
                                  showNotification(
                                    subItem.isHidden
                                      ? `Subcategory "${subItem.label}" is now visible.`
                                      : `Subcategory "${subItem.label}" is now hidden.`
                                  );
                                }}
                                className={`p-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                                  subItem.isHidden
                                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                                    : 'bg-white/[0.04] border-white/[0.06] text-slate-400 hover:text-white'
                                }`}
                                title={subItem.isHidden ? 'Unhide subcategory' : 'Hide subcategory'}
                              >
                                {subItem.isHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                              </button>

                              {/* Edit subitem */}
                              <button
                                onClick={() => handleOpenEditSubItem(cat.id, subItem)}
                                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/[0.06] text-xs transition-colors cursor-pointer"
                                title="Edit subcategory"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>

                              {/* Delete subitem */}
                              <button
                                onClick={() => setSubItemToDelete({ categoryId: cat.id, subItem })}
                                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs transition-colors cursor-pointer"
                                title="Delete subcategory"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* --- MODAL: Add / Edit Category --- */}
      {isCategoryModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-hidden animate-in fade-in"
          onClick={() => setIsCategoryModalOpen(false)}
        >
          <div 
            className="w-full max-w-xl max-h-[90vh] bg-slate-900 border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/95 backdrop-blur-sm flex-shrink-0">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-400" />
                <span>{editingCategory ? 'Modify Main Category' : 'Add New Main Category'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsCategoryModalOpen(false)}
                className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Cancel and close"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveCategory} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 scrollbar-thin">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Category Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. STUDENTS, ACADEMICS, RESEARCH"
                    value={categoryTitle}
                    onChange={(e) => setCategoryTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 uppercase tracking-wider"
                  />
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    Titles will be formatted in uppercase in the main navigation menu.
                  </span>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Menu Icon
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1 rounded-xl bg-black/30 border border-white/10">
                    {AVAILABLE_ICONS.map((iconItem) => {
                      const IconComp = iconItem.icon;
                      const isSelected = categoryIconName === iconItem.name;
                      return (
                        <button
                          key={iconItem.name}
                          type="button"
                          onClick={() => setCategoryIconName(iconItem.name)}
                          className={`p-2 rounded-lg text-left text-xs flex items-center gap-2 border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-blue-600/30 border-blue-500 text-white'
                              : 'bg-white/[0.02] border-white/5 text-slate-400 hover:bg-white/[0.06] hover:text-slate-200'
                          }`}
                        >
                          <IconComp className="w-4 h-4 flex-shrink-0 text-blue-400" />
                          <span className="truncate">{iconItem.label.split(' ')[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      Keep Hidden from Main Website
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      If checked, this category and its subcategories will not appear in the public navigation.
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer ml-3">
                    <input
                      type="checkbox"
                      checked={categoryIsHidden}
                      onChange={(e) => setCategoryIsHidden(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                  </label>
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-slate-950/90 backdrop-blur-sm flex-shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4 text-slate-400" />
                  <span>Cancel &amp; Go Back</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingCategory ? 'Save Changes' : 'Confirm & Create Category'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: Add / Edit Subcategory --- */}
      {isSubItemModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-hidden animate-in fade-in"
          onClick={() => setIsSubItemModalOpen(false)}
        >
          <div 
            className="w-full max-w-xl max-h-[90vh] bg-slate-900 border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/95 backdrop-blur-sm flex-shrink-0">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FolderPlus className="w-4 h-4 text-blue-400" />
                <span>{editingSubItem ? 'Modify Subcategory' : 'Add New Subcategory'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsSubItemModalOpen(false)}
                className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Cancel and close"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveSubItem} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 scrollbar-thin">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Subcategory Label *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Student Representative, Student Info, Fee Matrix"
                    value={subItemLabel}
                    onChange={(e) => setSubItemLabel(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Destination Action
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setSubItemDestinationType('view')}
                      className={`p-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        subItemDestinationType === 'view'
                          ? 'bg-blue-600/30 border-blue-500 text-white'
                          : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      Internal Page / View
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubItemDestinationType('external')}
                      className={`p-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        subItemDestinationType === 'external'
                          ? 'bg-blue-600/30 border-blue-500 text-white'
                          : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      External Web URL
                    </button>
                  </div>

                  {subItemDestinationType === 'view' ? (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">
                          Select Target View:
                        </label>
                        <select
                          value={subItemView}
                          onChange={(e) => setSubItemView(e.target.value as ActiveView)}
                          className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                        >
                          {PRESET_VIEWS.map(v => (
                            <option key={v.value} value={v.value}>
                              {v.label} ({v.value})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-xs text-slate-400 block mb-1">
                          Optional View Tab / Anchor:
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. representative, info, Botany, Chemistry, bsc-honours"
                          value={subItemTab}
                          onChange={(e) => setSubItemTab(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">
                        Full External URL:
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://nagalanduniversity.ac.in/..."
                        value={subItemExternalUrl}
                        onChange={(e) => setSubItemExternalUrl(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  )}
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      Hide this Subcategory
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Subcategory will remain editable in admin but hidden from public menu.
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer ml-3">
                    <input
                      type="checkbox"
                      checked={subItemIsHidden}
                      onChange={(e) => setSubItemIsHidden(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                  </label>
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-slate-950/90 backdrop-blur-sm flex-shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubItemModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4 text-slate-400" />
                  <span>Cancel &amp; Go Back</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingSubItem ? 'Save Changes' : 'Confirm & Add Subcategory'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- CONFIRMATION MODAL: Delete Category --- */}
      {categoryToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-rose-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <ShieldAlert className="w-6 h-6 flex-shrink-0" />
              <h3 className="text-base font-bold text-white">Delete Main Category?</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently remove category <strong className="text-white">"{categoryToDelete.title}"</strong> and all its {categoryToDelete.items?.length || 0} subcategories? This will immediately remove it from the navigation.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setCategoryToDelete(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteCategory}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 cursor-pointer"
              >
                Yes, Delete Category
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- CONFIRMATION MODAL: Delete Subitem --- */}
      {subItemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-rose-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <ShieldAlert className="w-6 h-6 flex-shrink-0" />
              <h3 className="text-base font-bold text-white">Delete Subcategory?</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to remove subcategory <strong className="text-white">"{subItemToDelete.subItem.label}"</strong>?
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setSubItemToDelete(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteSubItem}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 cursor-pointer"
              >
                Yes, Delete Subcategory
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
