import React, { useState } from "react";
import { type ReactNode, useEffect } from "react";
import { SystemUser } from "../types";
import {Users2, Search, Plus, Edit2, Trash2, 
  UserPlus, X, Check, Briefcase, Mail, 
  UserCheck, AlertTriangle, UserCheck2, Lock, Camera,
  Upload, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight
} from "lucide-react";
import { toast } from "sonner";
import { useDebounce } from "../hooks/useDebounce";

import {
    getUsers, createUser
} from "../api/users";

interface UsersViewProps {
  users: SystemUser[];
  onAddUser: (user: SystemUser) => void;
  onUpdateUser: (user: SystemUser) => void;
  onDeleteUser: (id: string) => void;
}

export default function UsersView({
  onAddUser,
  onUpdateUser,
  onDeleteUser
}: UsersViewProps) {
  const [users, setUsers] = useState<SystemUser[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [role, setRole] = useState("All");
  const [status, setStatus] = useState("All");

  const totalPages = Math.ceil(total / limit);
  const getPages = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (page > 3) pages.push("...");

      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (page < totalPages - 2) pages.push("...");

      pages.push(totalPages);
    }
    return pages;
  };
  
  // Modals state
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  
  // 
  const loadUsers = async () => {
      try {
          const res = await getUsers({page,
          limit,
          search: debouncedSearch,
          role,
          status});
          setUsers(Array.isArray(res.data) ? res.data : []);
          setTotal(res.total);
      } catch (err) {
          console.log(err);
      }
  };
  useEffect(() => {
      loadUsers();
  }, [page, debouncedSearch, role, status]);

  // Form state
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Operations Lead",
    avatar: "https://unsplash.com/illustrations/simple-black-outline-of-a-person-icon-s4_txsqJZ7M",
    campaignsCount: 0,
    status: "Active" as "Active" | "Inactive"
  });

  // Unique list of roles for filter dropdown
  const uniqueRoles = Array.from(new Set(users.map(u => u.role)));

  // Handle opening add modal
  const handleOpenAdd = () => {
    setFormData({
      name: "",
      email: "",
      role: "Operations Lead",
      avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=John`,
      campaignsCount: 0,
      status: "Active"
    });
    setAvatarFile(null);
    setShowAddModal(true);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
        toast.error("Please enter user's name first");
        return;
    }

    if (!formData.email.trim()) {
        toast.error("Please enter user's email first");
        return;
    }

    if (!avatarFile) {
        toast.error("Please upload user's profile picture first");
        return;
    }

    const loading = toast.loading("Saving user...");

    const newUser = {
      name: formData.name,
      email: formData.email,
      role: formData.role,
      avatar: formData.avatar,
      campaignsCount: Number(formData.campaignsCount) || 0,
      status: formData.status
    };

    try {
      const result = await createUser(newUser, avatarFile);
      toast.success("User saved successfully");
      toast.dismiss(loading);
      loadUsers();
      onAddUser(result.data); // update UI dari backend
      setShowAddModal(false);
    } catch (err){
      toast.dismiss(loading);
    }
  };

  // Handle opening edit modal
  const handleOpenEdit = (user: SystemUser) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      campaignsCount: user.campaignsCount,
      status: user.status
    });
    setShowEditModal(true);
  };

  // Handle form submit for Edit
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !formData.name.trim() || !formData.email.trim()) return;

    const updatedUser: SystemUser = {
      ...editingUser,
      name: formData.name,
      email: formData.email,
      role: formData.role,
      avatar: formData.avatar,
      campaignsCount: Number(formData.campaignsCount) || 0,
      status: formData.status
    };

    onUpdateUser(updatedUser);
    setShowEditModal(false);
    setEditingUser(null);
  };

  // Quick toggle status handler
  const handleToggleStatus = (user: SystemUser) => {
    onUpdateUser({
      ...user,
      status: user.status === "Active" ? "Inactive" : "Active"
    });
  };

  const handleFileChange = (
      e: React.ChangeEvent<HTMLInputElement>
  ) => {

      const file = e.target.files?.[0];

      if (!file) return;

      setAvatarFile(file);

      setFormData(prev => ({
          ...prev,
          avatar: URL.createObjectURL(file)
      }));

  };

  return (
    <div className="space-y-6">
      
      {/* Search and Filters Strip */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          <div className="relative flex-1 md:flex-initial">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search user name, email, or role..." value={search}
              onChange={(e) => {
                  setPage(1); // balik ke page pertama setiap search
                  setSearch(e.target.value);
              }}
              className="pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-850 dark:text-slate-100 outline-none w-full md:w-72 transition-all focus:border-indigo-500"
            />
          </div>

          <select value={role} onChange={(e) => {setPage(1);setRole(e.target.value)}} className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 py-1.5 rounded-lg text-slate-700 dark:text-slate-300 outline-none focus:border-indigo-500 cursor-pointer">
            <option value="All">All Roles</option>
            {uniqueRoles.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>

          <select value={status} onChange={(e) => {setPage(1);setStatus(e.target.value)}} className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 py-1.5 rounded-lg text-slate-700 dark:text-slate-300 outline-none focus:border-indigo-500 cursor-pointer">
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <button onClick={handleOpenAdd} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm flex items-center gap-2 transition-all active:scale-98 w-full xl:w-auto justify-center">
          <UserPlus className="w-4 h-4" />
          <span>Add New User</span>
        </button>
      </div>

      {/* Main Table Grid Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800/85 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-850 text-slate-400 font-mono uppercase tracking-wider text-[10px] font-bold select-none">
                <th className="p-4 w-[30%]">User Profile</th>
                <th className="p-4 w-[25%]">Assigned Role</th>
                <th className="p-4 w-[15%] text-center">Active Campaigns</th>
                <th className="p-4 w-[15%] text-center">Status Toggle</th>
                <th className="p-4 w-[15%] text-right pr-6">Manage Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((u) => (
                <tr 
                  key={u.id} 
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-750/15 transition-colors group"
                >
                  {/* User Profile column */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={u.avatar} 
                        alt={u.name} 
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700/60" 
                      />
                      <div className="min-w-0">
                        <span className="font-semibold text-slate-850 dark:text-slate-100 block truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {u.name}
                        </span>
                        <div className="flex items-center gap-1.5 text-slate-405 dark:text-slate-400">
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span className="truncate font-mono text-[10px]">{u.email}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  {/* Assigned Role column */}
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {u.role}
                      </span>
                    </div>
                  </td>
                  
                  {/* Active Campaigns count column */}
                  <td className="p-4 text-center">
                    <span className="inline-flex items-center justify-center bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-mono font-bold text-xs px-2.5 py-0.5 rounded-full">
                      {u.campaignsCount}
                    </span>
                  </td>
                  
                  {/* Status Toggle column */}
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleToggleStatus(u)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition-all border cursor-pointer select-none active:scale-95 ${
                        u.status === "Active"
                          ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-450 border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100"
                          : "bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-805"
                      }`}
                      title="Click to toggle status"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${u.status === "Active" ? "bg-emerald-505 animate-pulse" : "bg-slate-400"}`}></span>
                      <span>{u.status}</span>
                    </button>
                  </td>
                  
                  {/* Operations actions column */}
                  <td className="p-4 text-right pr-6">
                    <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleOpenEdit(u)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-colors cursor-pointer"
                        title="Edit workspace user credentials"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(u.id)}
                        className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-500 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                        title="Delete workspace user"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 px-6 py-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/30">
            {/* Left */}
            <div className="text-sm text-slate-500 dark:text-slate-400">
              Showing{" "}
              <span className="font-semibold text-slate-700 dark:text-white">
                {total === 0 ? 0 : (page - 1) * limit + 1}
              </span>
              {" - "}
              <span className="font-semibold text-slate-700 dark:text-white">
                {Math.min(page * limit, total)}
              </span>
              {" "}of{" "}
              <span className="font-semibold text-indigo-600">
                {total}
              </span>{" "}
              users
            </div>
            {/* Right */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronsLeft size={16}/>
              </button>

              {getPages().map((p, index) =>
                p === "..." ? (
                  <span
                    key={index}
                    className="px-2 text-slate-400 select-none"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(Number(p))}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition ${
                      page === p
                        ? "bg-indigo-600 text-white shadow"
                        : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronsRight size={16}/>
              </button>

            </div>

          </div>
        </div>
        {users.length === 0 && (
          <div className="py-12 text-center text-xs text-slate-405 font-medium select-none bg-slate-50/50 dark:bg-slate-900/10">
            <Users2 className="w-8 h-8 text-slate-300 mx-auto mb-2.5" />
            <p className="text-slate-500 dark:text-slate-450">No matching system users detected.</p>
          </div>
        )}
      </div>

      {/* ----------------- CREATE USER MODAL DRAWER ----------------- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
                  <UserPlus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-sm font-bold text-slate-850 dark:text-white">Add Workspace Associate</h3>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              {/* Profile Picture Upload Section */}
              <div className="flex flex-col items-center gap-3 bg-slate-50/50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-400 font-bold">Profile Picture</label>
                <div className="relative group w-20 h-20 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                  <img
                    src={formData.avatar}
                    alt="Current Avatar"
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <label className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-5 h-5 text-white mb-0.5" />
                    <span className="text-[8px] text-white font-semibold font-sans">Change</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <label className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-650 dark:hover:text-indigo-400 cursor-pointer transition-all shadow-xs flex items-center gap-1">
                    <Upload className="w-3 h-3 text-slate-400" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Associate Fullname</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Courtney Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Workspace Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. courtney.vance@relayhq.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Assigned Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                  >
                    <option value="Operations Lead">Operations Lead</option>
                    <option value="V.P. Media Strategy">V.P. Media Strategy</option>
                    <option value="PR Outreach Specialist">PR Outreach Specialist</option>
                    <option value="Content Director">Content Director</option>
                    <option value="Environmental Writer">Environmental Writer</option>
                    <option value="Account Director">Account Director</option>
                    <option value="Client Partner">Client Partner</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Initial Campaigns</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={formData.campaignsCount}
                    onChange={(e) => setFormData({ ...formData, campaignsCount: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Active Status</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="add_status"
                      checked={formData.status === "Active"}
                      onChange={() => setFormData({ ...formData, status: "Active" })}
                      className="accent-indigo-600"
                    />
                    <span>Active Team</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="add_status"
                      checked={formData.status === "Inactive"}
                      onChange={() => setFormData({ ...formData, status: "Inactive" })}
                      className="accent-indigo-600"
                    />
                    <span>Inactive Team</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm active:scale-98"
                >
                  Confirm Associate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ----------------- EDIT USER MODAL DRAWER ----------------- */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
                  <Edit2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-sm font-bold text-slate-850 dark:text-white">Update Associate Credentials</h3>
              </div>
              <button 
                onClick={() => {
                  setShowEditModal(false);
                  setEditingUser(null);
                }}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {/* Profile Picture Upload Section */}
              <div className="flex flex-col items-center gap-3 bg-slate-50/50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-400 font-bold">Profile Picture</label>
                <div className="relative group w-20 h-20 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                  <img
                    src={formData.avatar}
                    alt="Current Avatar"
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <label className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-5 h-5 text-white mb-0.5" />
                    <span className="text-[8px] text-white font-semibold font-sans">Change</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <label className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-semibold text-slate-705 dark:text-slate-300 hover:text-indigo-650 dark:hover:text-indigo-400 cursor-pointer transition-all shadow-xs flex items-center gap-1">
                    <Upload className="w-3 h-3 text-slate-400" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      avatar: `https://images.unsplash.com/photo-${[
                        "1534528741775-53994a69daeb",
                        "1494790108377-be9c29b29330",
                        "1507003211169-0a1dd7228f2d",
                        "1438761681033-6461ffad8d80",
                        "1500648767791-00dcc994a43e",
                        "1570295999919-56ceb5ecca61"
                      ][Math.floor(Math.random() * 6)]}?w=150`
                    }))}
                    className="px-2.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-medium text-slate-500 rounded-lg transition-colors cursor-pointer"
                  >
                    Randomize
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Associate Fullname</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Courtney Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Workspace Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. courtney.vance@relayhq.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Assigned Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                  >
                    <option value="Operations Lead">Operations Lead</option>
                    <option value="V.P. Media Strategy">V.P. Media Strategy</option>
                    <option value="PR Outreach Specialist">PR Outreach Specialist</option>
                    <option value="Content Director">Content Director</option>
                    <option value="Environmental Writer">Environmental Writer</option>
                    <option value="Account Director">Account Director</option>
                    <option value="Client Partner">Client Partner</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Active Campaigns</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={formData.campaignsCount}
                    onChange={(e) => setFormData({ ...formData, campaignsCount: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Status State</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="edit_status"
                      checked={formData.status === "Active"}
                      onChange={() => setFormData({ ...formData, status: "Active" })}
                      className="accent-indigo-600"
                    />
                    <span>Active Team</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="edit_status"
                      checked={formData.status === "Inactive"}
                      onChange={() => setFormData({ ...formData, status: "Inactive" })}
                      className="accent-indigo-600"
                    />
                    <span>Inactive Team</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingUser(null);
                  }}
                  className="px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm active:scale-98"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ----------------- DELETE USER CONFIRMATION MODAL ----------------- */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 text-center animate-fade-in-up">
            <div className="w-12 h-12 bg-rose-50 dark:bg-rose-950/30 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-600 dark:text-rose-405">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            
            <h3 className="text-sm font-bold text-slate-850 dark:text-white mb-1">Delete Team Associate?</h3>
            <p className="text-xs text-slate-400 mb-6">
              Are you sure you want to remove this user from RelayHQ workspace? This action is persistent and cannot be undone.
            </p>
            
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
              >
                No, Keep User
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteUser(showDeleteConfirm);
                  setShowDeleteConfirm(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
              >
                Yes, Remove User
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
