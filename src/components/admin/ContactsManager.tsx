import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ContactEntry, EmailEntry } from '../../types';
import { initialSiteConfig } from '../../data/initialData';
import {
  Phone,
  Mail,
  MapPin,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Copy,
  RotateCcw,
  Sparkles,
  User,
  ShieldCheck,
  Building2,
  Info
} from 'lucide-react';

interface ContactsManagerProps {
  showNotification: (msg: string) => void;
}

export const ContactsManager: React.FC<ContactsManagerProps> = ({ showNotification }) => {
  const { siteConfig, updateSiteConfig } = useData();

  // Active contact lists fallback to initial defaults
  const contacts: ContactEntry[] = siteConfig.contactsList || initialSiteConfig.contactsList || [
    { id: 'c-rep', role: 'Student Representative', phone: '+91 7047020490', subtitle: 'Student Leadership', category: 'student' },
    { id: 'c-inch', role: 'Centre Incharge / Co-ordinator', phone: '+91 9170707089', subtitle: 'Centre Leadership', category: 'coordinator' }
  ];

  const emails: EmailEntry[] = siteConfig.emailsList || initialSiteConfig.emailsList || [
    { id: 'e-off', label: 'Official Mail', email: 'mdrc@nagalanduniversity.ac.in', subtitle: 'Institutional' },
    { id: 'e-oth', label: 'Other Mail', email: 'contact@mdrc.in', subtitle: 'General Inquiries' }
  ];

  const campusAddress = siteConfig.campusAddress || initialSiteConfig.campusAddress || "MDRC Building , Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India";
  const campusLocation = siteConfig.campusLocation || initialSiteConfig.campusLocation || "Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India";

  // Address editing state
  const [addressInput, setAddressInput] = useState(campusAddress);
  const [locationInput, setLocationInput] = useState(campusLocation);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  // New Contact state
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [newContactRole, setNewContactRole] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactSubtitle, setNewContactSubtitle] = useState('');

  // Editing Contact state
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [editContactRole, setEditContactRole] = useState('');
  const [editContactPhone, setEditContactPhone] = useState('');
  const [editContactSubtitle, setEditContactSubtitle] = useState('');

  // New Email state
  const [isAddingEmail, setIsAddingEmail] = useState(false);
  const [newEmailLabel, setNewEmailLabel] = useState('');
  const [newEmailAddress, setNewEmailAddress] = useState('');
  const [newEmailSubtitle, setNewEmailSubtitle] = useState('');

  // Editing Email state
  const [editingEmailId, setEditingEmailId] = useState<string | null>(null);
  const [editEmailLabel, setEditEmailLabel] = useState('');
  const [editEmailAddress, setEditEmailAddress] = useState('');
  const [editEmailSubtitle, setEditEmailSubtitle] = useState('');

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // --- CONTACTS HANDLERS ---
  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactRole.trim() || !newContactPhone.trim()) {
      showNotification('Please provide both role/title and phone number.');
      return;
    }

    const newEntry: ContactEntry = {
      id: `c-${Date.now()}`,
      role: newContactRole.trim(),
      phone: newContactPhone.trim(),
      subtitle: newContactSubtitle.trim() || undefined,
      category: 'general'
    };

    const updated = [...contacts, newEntry];
    try {
      await updateSiteConfig({
        contactsList: updated,
        officialPhone: updated[0]?.phone || siteConfig.officialPhone
      });
      setIsAddingContact(false);
      setNewContactRole('');
      setNewContactPhone('');
      setNewContactSubtitle('');
      showNotification(`Added contact: "${newEntry.role}"`);
    } catch (err) {
      console.error(err);
      showNotification('Failed to add contact in database.');
    }
  };

  const handleStartEditContact = (item: ContactEntry) => {
    setEditingContactId(item.id);
    setEditContactRole(item.role);
    setEditContactPhone(item.phone);
    setEditContactSubtitle(item.subtitle || '');
  };

  const handleSaveEditContact = async (id: string) => {
    if (!editContactRole.trim() || !editContactPhone.trim()) {
      showNotification('Role and phone cannot be empty.');
      return;
    }

    const updated = contacts.map(c => {
      if (c.id === id) {
        return {
          ...c,
          role: editContactRole.trim(),
          phone: editContactPhone.trim(),
          subtitle: editContactSubtitle.trim() || undefined
        };
      }
      return c;
    });

    try {
      await updateSiteConfig({
        contactsList: updated,
        officialPhone: updated[0]?.phone || siteConfig.officialPhone
      });
      setEditingContactId(null);
      showNotification('Contact updated successfully.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to update contact in database.');
    }
  };

  const handleDeleteContact = async (id: string, role: string) => {
    if (!window.confirm(`Are you sure you want to delete contact "${role}"?`)) {
      return;
    }

    const updated = contacts.filter(c => c.id !== id);
    try {
      await updateSiteConfig({
        contactsList: updated,
        officialPhone: updated[0]?.phone || siteConfig.officialPhone
      });
      showNotification(`Deleted contact "${role}".`);
    } catch (err) {
      console.error(err);
      showNotification('Failed to delete contact.');
    }
  };

  // --- EMAILS HANDLERS ---
  const handleAddEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmailLabel.trim() || !newEmailAddress.trim()) {
      showNotification('Please provide both label and email address.');
      return;
    }

    const newEntry: EmailEntry = {
      id: `e-${Date.now()}`,
      label: newEmailLabel.trim(),
      email: newEmailAddress.trim(),
      subtitle: newEmailSubtitle.trim() || undefined
    };

    const updated = [...emails, newEntry];
    try {
      await updateSiteConfig({
        emailsList: updated,
        officialEmail: updated[0]?.email || siteConfig.officialEmail
      });
      setIsAddingEmail(false);
      setNewEmailLabel('');
      setNewEmailAddress('');
      setNewEmailSubtitle('');
      showNotification(`Added email ID: "${newEntry.label}"`);
    } catch (err) {
      console.error(err);
      showNotification('Failed to add email in database.');
    }
  };

  const handleStartEditEmail = (item: EmailEntry) => {
    setEditingEmailId(item.id);
    setEditEmailLabel(item.label);
    setEditEmailAddress(item.email);
    setEditEmailSubtitle(item.subtitle || '');
  };

  const handleSaveEditEmail = async (id: string) => {
    if (!editEmailLabel.trim() || !editEmailAddress.trim()) {
      showNotification('Label and email address cannot be empty.');
      return;
    }

    const updated = emails.map(e => {
      if (e.id === id) {
        return {
          ...e,
          label: editEmailLabel.trim(),
          email: editEmailAddress.trim(),
          subtitle: editEmailSubtitle.trim() || undefined
        };
      }
      return e;
    });

    try {
      await updateSiteConfig({
        emailsList: updated,
        officialEmail: updated[0]?.email || siteConfig.officialEmail
      });
      setEditingEmailId(null);
      showNotification('Email ID updated successfully.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to update email in database.');
    }
  };

  const handleDeleteEmail = async (id: string, label: string) => {
    if (!window.confirm(`Are you sure you want to delete email "${label}"?`)) {
      return;
    }

    const updated = emails.filter(e => e.id !== id);
    try {
      await updateSiteConfig({
        emailsList: updated,
        officialEmail: updated[0]?.email || siteConfig.officialEmail
      });
      showNotification(`Deleted email "${label}".`);
    } catch (err) {
      console.error(err);
      showNotification('Failed to delete email.');
    }
  };

  // --- ADDRESS HANDLER ---
  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressInput.trim()) {
      showNotification('Address cannot be empty.');
      return;
    }

    try {
      await updateSiteConfig({
        campusAddress: addressInput.trim(),
        campusLocation: locationInput.trim() || addressInput.trim()
      });
      setIsEditingAddress(false);
      showNotification('Campus physical address updated across website.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to update campus address.');
    }
  };

  // --- RESET DEFAULTS ---
  const handleResetDefaults = async () => {
    if (!window.confirm('Reset all contacts, email IDs, and address to official default Lumami settings?')) {
      return;
    }

    try {
      await updateSiteConfig({
        contactsList: initialSiteConfig.contactsList,
        emailsList: initialSiteConfig.emailsList,
        campusAddress: initialSiteConfig.campusAddress,
        campusLocation: initialSiteConfig.campusLocation,
        officialEmail: initialSiteConfig.officialEmail,
        officialPhone: initialSiteConfig.officialPhone
      });
      setAddressInput(initialSiteConfig.campusAddress || '');
      setLocationInput(initialSiteConfig.campusLocation || '');
      showNotification('Restored default contacts and address.');
    } catch (err) {
      console.error(err);
      showNotification('Failed to reset defaults.');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Overview & Quick Action Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/30 border border-white/[0.08] shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-400">
            <Phone className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-widest">
              Live Contact Management
            </span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Manage Contacts, Email IDs & Campus Address
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            Add, update, or remove contact numbers, institutional emails, and physical campus addresses. Changes reflect immediately across <strong>Contact MDRC</strong>, <strong>Important Contacts</strong>, <strong>Location</strong>, and the footer.
          </p>
        </div>

        <button
          onClick={handleResetDefaults}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer flex-shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
          <span>Restore Official Defaults</span>
        </button>
      </div>

      {/* SECTION 1: CONTACT NUMBERS */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-teal-400 uppercase tracking-widest block">
                Section 1 • Main Website
              </span>
              <h3 className="text-lg font-bold text-white">
                Contact Numbers & Representatives ({contacts.length})
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsAddingContact(!isAddingContact)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-xs font-bold text-white shadow-lg shadow-teal-600/30 transition-all cursor-pointer self-start sm:self-auto"
          >
            {isAddingContact ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{isAddingContact ? 'Cancel' : 'Add Contact Number'}</span>
          </button>
        </div>

        {/* Add Contact Form */}
        {isAddingContact && (
          <form onSubmit={handleAddContact} className="p-5 rounded-xl bg-teal-950/30 border border-teal-500/30 space-y-4 animate-in fade-in">
            <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <Plus className="w-4 h-4" />
              <span>Create New Contact Entry</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Designation / Role Title <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Student Representative / Office Desk"
                  value={newContactRole}
                  onChange={e => setNewContactRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Phone / Mobile Number <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +91 7047020490"
                  value={newContactPhone}
                  onChange={e => setNewContactPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Badge / Subtitle (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Student Leadership / Helpdesk"
                  value={newContactSubtitle}
                  onChange={e => setNewContactSubtitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingContact(false)}
                className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-semibold text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-xs font-bold text-white shadow-lg shadow-teal-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Contact</span>
              </button>
            </div>
          </form>
        )}

        {/* Contact List Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contacts.map((contact, index) => {
            const isEditing = editingContactId === contact.id;

            if (isEditing) {
              return (
                <div key={contact.id} className="p-5 rounded-2xl bg-teal-950/40 border border-teal-500/40 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between text-xs font-bold text-teal-400">
                    <span>Editing Contact #{index + 1}</span>
                    <button onClick={() => setEditingContactId(null)} className="text-slate-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Role Title</label>
                    <input
                      type="text"
                      value={editContactRole}
                      onChange={e => setEditContactRole(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={editContactPhone}
                      onChange={e => setEditContactPhone(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Subtitle / Badge</label>
                    <input
                      type="text"
                      value={editContactSubtitle}
                      onChange={e => setEditContactSubtitle(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingContactId(null)}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs text-slate-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveEditContact(contact.id)}
                      className="px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-bold text-white flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={contact.id}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-teal-500/30 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 flex-shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      {contact.subtitle && (
                        <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider block">
                          {contact.subtitle}
                        </span>
                      )}
                      <h4 className="text-sm font-bold text-white">
                        {contact.role}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-90 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleStartEditContact(contact)}
                      className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-blue-400 transition-colors"
                      title="Edit Contact"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteContact(contact.id, contact.role)}
                      className="p-1.5 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Delete Contact"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black/30 border border-white/[0.04] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Phone className="w-3.5 h-3.5 text-teal-400" />
                    <span>{contact.phone}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(contact.phone, `c-${contact.id}`)}
                    className="p-1 rounded hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors"
                    title="Copy number"
                  >
                    {copiedKey === `c-${contact.id}` ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: EMAIL ADDRESSES */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
                Section 2 • Main Website
              </span>
              <h3 className="text-lg font-bold text-white">
                Email Addresses ({emails.length})
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsAddingEmail(!isAddingEmail)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 transition-all cursor-pointer self-start sm:self-auto"
          >
            {isAddingEmail ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{isAddingEmail ? 'Cancel' : 'Add Email Address'}</span>
          </button>
        </div>

        {/* Add Email Form */}
        {isAddingEmail && (
          <form onSubmit={handleAddEmail} className="p-5 rounded-xl bg-blue-950/30 border border-blue-500/30 space-y-4 animate-in fade-in">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Plus className="w-4 h-4" />
              <span>Create New Email Entry</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Email Label / Purpose <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Official Mail / Admissions Cell"
                  value={newEmailLabel}
                  onChange={e => setNewEmailLabel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. mdrc@nagalanduniversity.ac.in"
                  value={newEmailAddress}
                  onChange={e => setNewEmailAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Badge / Subtitle (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Institutional / Inquiries"
                  value={newEmailSubtitle}
                  onChange={e => setNewEmailSubtitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingEmail(false)}
                className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-semibold text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Email ID</span>
              </button>
            </div>
          </form>
        )}

        {/* Email List Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emails.map((emailItem, index) => {
            const isEditing = editingEmailId === emailItem.id;

            if (isEditing) {
              return (
                <div key={emailItem.id} className="p-5 rounded-2xl bg-blue-950/40 border border-blue-500/40 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-400">
                    <span>Editing Email ID #{index + 1}</span>
                    <button onClick={() => setEditingEmailId(null)} className="text-slate-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Email Label</label>
                    <input
                      type="text"
                      value={editEmailLabel}
                      onChange={e => setEditEmailLabel(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={editEmailAddress}
                      onChange={e => setEditEmailAddress(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Subtitle / Badge</label>
                    <input
                      type="text"
                      value={editEmailSubtitle}
                      onChange={e => setEditEmailSubtitle(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingEmailId(null)}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs text-slate-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveEditEmail(emailItem.id)}
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={emailItem.id}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-blue-500/30 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      {emailItem.subtitle && (
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">
                          {emailItem.subtitle}
                        </span>
                      )}
                      <h4 className="text-sm font-bold text-white">
                        {emailItem.label}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-90 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleStartEditEmail(emailItem)}
                      className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-blue-400 transition-colors"
                      title="Edit Email"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteEmail(emailItem.id, emailItem.label)}
                      className="p-1.5 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Delete Email"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black/30 border border-white/[0.04] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white truncate mr-2">
                    <Mail className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    <span className="truncate">{emailItem.email}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(emailItem.email, `e-${emailItem.id}`)}
                    className="p-1 rounded hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors flex-shrink-0"
                    title="Copy email"
                  >
                    {copiedKey === `e-${emailItem.id}` ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: CAMPUS ADDRESS */}
      <form onSubmit={handleSaveAddress} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest block">
                Section 3 • Main Website
              </span>
              <h3 className="text-lg font-bold text-white">
                Address of the Campus & Location
              </h3>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Full Physical Campus Address (Rendered in Contact MDRC & Location View)
            </label>
            <textarea
              rows={3}
              required
              value={addressInput}
              onChange={e => setAddressInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 leading-relaxed font-medium"
              placeholder="e.g. MDRC Building , Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Short Campus Headquarters Location (Rendered in Footer)
            </label>
            <input
              type="text"
              value={locationInput}
              onChange={e => setLocationInput(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              placeholder="e.g. Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-600/30 flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save Campus Address</span>
          </button>
        </div>
      </form>

      {/* SECTION 4: LIVE FRONTEND PREVIEW */}
      <div className="p-6 rounded-2xl bg-black/40 border border-white/[0.08] shadow-2xl space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Live Preview on Public Website
          </span>
        </div>

        <p className="text-xs text-slate-400">
          Here is how your contacts, emails, and address appear directly on the main website:
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#060910] border border-white/10 space-y-6">
          {/* Contacts Section Preview */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> Contact Numbers
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {contacts.map((c) => (
                <div key={c.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-2">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">
                    {c.subtitle || 'Official'}
                  </span>
                  <p className="text-xs font-bold text-white">{c.role}</p>
                  <p className="text-xs font-mono text-slate-300">{c.phone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Emails Section Preview */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Email Addresses
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {emails.map((e) => (
                <div key={e.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-2">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">
                    {e.subtitle || 'Institutional'}
                  </span>
                  <p className="text-xs font-bold text-white">{e.label}</p>
                  <p className="text-xs font-mono text-slate-300 truncate">{e.email}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Address Section Preview */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Address of the Campus
            </span>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                Campus Headquarters
              </span>
              <p className="text-xs font-medium text-white leading-relaxed">{campusAddress}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
