import React, { useState } from "react";
import { type ReactNode, useEffect } from "react";
import { Role } from "../types";
import {Users2, UserStar, Search, Plus, Edit2, Trash2, 
  UserPlus, X, Check, Briefcase, Mail, 
  UserCheck, AlertTriangle, UserCheck2, Lock, Camera,
  Upload, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight,
  ArrowUp, ArrowDown
} from "lucide-react";
import { toast } from "sonner";
import { useDebounce } from "../hooks/useDebounce";

import {
    getRoles, createRole, updateRole, deleteRole
} from "../api/roles";

interface RolesViewProps {
    roles: Role[];
}

export default function RolesView({
}: RolesViewProps) {
    const [roles, setRoles] = useState<Role[]>([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);
    const [status, setStatus] = useState("All");
    const [sortBy, setSortBy] = useState("id");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const loadRoles = async () => {
        try {
            const res = await getRoles({page,
            limit,
            search: debouncedSearch,
            status,
            sortBy,
            sortOrder
            });
            setRoles(Array.isArray(res.data) ? res.data : []);
            setTotal(res.total);
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        loadRoles();
    }, [page, debouncedSearch, sortBy, sortOrder, status]);
    const handleSort = (column: string) => {
        if (sortBy === column) {
            setSortOrder(prev => prev === "asc" ? "desc" : "asc");
        } else {
            setSortBy(column);
            setSortOrder("asc");
        }
        setPage(1);
    };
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
    const [showAddModal, setShowAddModal] = useState(false);
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        description: "",
        status: "Active" as "Active" | "Inactive"
    });
    const handleOpenAdd = () => {
        setFormData({
            id: "",
            name: "",
            description: "",
            status: "Active"
        });
        setShowAddModal(true);
    };
    const handleAddSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.error("Please enter role's name first");
            return;
        }

        const loading = toast.loading("Saving Role...");

        const newRole = {
            name: formData.name,
            description: formData.description,
            status: formData.status
        };

        try {
            const result = await createRole(newRole);
            toast.success("Role saved successfully");
            toast.dismiss(loading);
            setShowAddModal(false);
            loadRoles();
        } catch (err){
            toast.dismiss(loading);
        }
    };
    const [editing, setEditing] = useState<Role | null>(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const handleOpenEdit = (data: Role) => {

        setEditing(data);

        setFormData({
            id: data.id,
            name: data.name,
            description: data.description,
            status: data.status,
        });

        setShowEditModal(true);
    };
    const handleEditSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.error("Please enter role's name first");
            return;
        }

        const loading = toast.loading("Saving Role...");

        const updateRoleData = {
            name: formData.name,
            description: formData.description,
            status: formData.status
        };

        try {
            const result = await updateRole(formData.id, updateRoleData);
            toast.success("Role updated successfully");
            toast.dismiss(loading);
            setShowEditModal(false);
            setEditing(null);
            loadRoles();
        } catch (err){
            toast.dismiss(loading);
            setShowEditModal(false);
            setEditing(null);
        }
    };
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
    const handleDelete = async (id: string) => {
        const loading = toast.loading("Deleting Role...");
        try {
            await deleteRole(id);
            toast.success("Role deleted successfully");
            setShowDeleteConfirm(null);
            loadRoles(); // reload table
        } catch (err) {
        } finally {
            toast.dismiss(loading);
        }

    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                <div className="relative flex-1 md:flex-initial">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" onChange={(e) => {
                                        setPage(1); // balik ke page pertama setiap search
                                        setSearch(e.target.value);
                                    }} placeholder="Search role name, description..." className="pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-850 dark:text-slate-100 outline-none w-full md:w-72 transition-all focus:border-indigo-500"/>
                </div>
                <select onChange={(e) => {
                            setPage(1); // balik ke page pertama setiap search
                            setStatus(e.target.value);
                        }}
                        className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 py-1.5 rounded-lg text-slate-700 dark:text-slate-300 outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
                </div>
                <button onClick={handleOpenAdd} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm flex items-center gap-2 transition-all active:scale-98 w-full xl:w-auto justify-center">
                    <UserPlus className="w-4 h-4" />
                    <span>Add New Role</span>
                </button>
            </div>

            {/* Main Table Grid Card */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800/85 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                        <table className="w-full table-fixed text-left border-collapse text-xs">
                            <thead>
                                <tr className="bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider text-[10px] font-bold select-none">
                                    <th onClick={() => handleSort("id")} className="cursor-pointer w-[10%] px-4 py-3">
                                        <div className="flex items-center gap-1">
                                            ID
                                            {sortBy === "id" && (
                                                sortOrder === "asc"
                                                ? <ArrowUp className="w-3 h-3" />
                                                : <ArrowDown className="w-3 h-3" />
                                            )}
                                        </div>
                                    </th>
                                    <th onClick={() => handleSort("name")} className="cursor-pointer w-[25%] px-4 py-3">
                                        <div className="flex items-center gap-1">
                                            Role Name
                                            {sortBy === "name" && (
                                                sortOrder === "asc"
                                                ? <ArrowUp className="w-3 h-3" />
                                                : <ArrowDown className="w-3 h-3" />
                                            )}
                                        </div>
                                    </th>
                                    <th onClick={() => handleSort("description")} className="cursor-pointer w-[35%] px-4 py-3">
                                        <div className="flex items-center gap-1">
                                            Description
                                            {sortBy === "description" && (
                                                sortOrder === "asc"
                                                ? <ArrowUp className="w-3 h-3" />
                                                : <ArrowDown className="w-3 h-3" />
                                            )}
                                        </div>
                                    </th>
                                    <th onClick={() => handleSort("status")} className="cursor-pointer w-[15%] px-4 py-3 text-center">
                                        <div className="flex items-center gap-1">
                                            Status
                                            {sortBy === "status" && (
                                                sortOrder === "asc"
                                                ? <ArrowUp className="w-3 h-3" />
                                                : <ArrowDown className="w-3 h-3" />
                                            )}
                                        </div>
                                    </th>
                                    <th className="w-[15%] px-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {roles.map((u) => (
                                    <tr key={u.id} className="group odd:bg-white even:bg-slate-50/50 dark:odd:bg-slate-900 dark:even:bg-slate-900/40 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/15 transition-all duration-200">
                                        {/* ID */}
                                        <td className="w-[10%] px-4 py-4">
                                            <span className="inline-flex items-center justify-center min-w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold text-xs">
                                                {u.id}
                                            </span>
                                        </td>
                                        {/* Name */}
                                        <td className="w-[25%] px-4 py-4">
                                            <div className="flex items-center gap-3">
                                                <div>
                                                    <p className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                                                        {u.name}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Description */}
                                        <td className="w-[35%] px-4 py-4">
                                            <p className="text-slate-500 dark:text-slate-400 line-clamp-2">
                                                {u.description}
                                            </p>
                                        </td>
                                        {/* Status */}
                                        <td className="w-[15%] px-4 py-4 text-center">
                                            <button
                                                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all border cursor-pointer active:scale-95 ${
                                                    u.status === "Active"
                                                        ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900 hover:bg-emerald-100"
                                                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
                                                }`}
                                            >
                                                <span
                                                    className={`w-2 h-2 rounded-full ${
                                                        u.status === "Active"
                                                            ? "bg-emerald-500 animate-pulse"
                                                            : "bg-slate-400"
                                                    }`}
                                                />
                                                {u.status}
                                            </button>
                                        </td>

                                        {/* Action */}
                                        <td className="w-[15%] px-4 py-4">
                                            <div className="flex justify-end gap-2 opacity-70 group-hover:opacity-100 transition">
                                                <button onClick={() => handleOpenEdit(u)} title="Edit role" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center justify-center cursor-pointer">
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => setShowDeleteConfirm(u.id)} title="Delete role" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-900/30 hover:text-rose-600 dark:hover:text-rose-400 transition flex items-center justify-center cursor-pointer">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {roles.length > 0 && (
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
                                roles
                            </div>
                            {/* Right */}
                            <div className="flex items-center gap-2">
                                <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition">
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
                                        <button key={p} onClick={() => setPage(Number(p))}
                                            className={`w-10 h-10 rounded-xl text-sm font-semibold transition ${
                                            page === p
                                            ? "bg-indigo-600 text-white shadow"
                                            : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                                            }`}>
                                            {p}
                                        </button>
                                    )
                                )}
                
                                <button onClick={() => setPage(page + 1)} disabled={page === totalPages} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition">
                                    <ChevronsRight size={16}/>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                {roles.length === 0 && (
                    <div className="py-12 text-center text-xs text-slate-405 font-medium select-none bg-slate-50/50 dark:bg-slate-900/10">
                        <UserStar className="w-8 h-8 text-slate-300 mx-auto mb-2.5" />
                        <p className="text-slate-500 dark:text-slate-450">No matching system roles detected.</p>
                    </div>
                )}
            </div>
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
                    <div className="w-full max-w-md bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden animate-fade-in-up">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
                                    <UserPlus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-sm font-bold text-slate-850 dark:text-white">Add User's Role</h3>
                            </div>
                            <button type="button" onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <form className="p-6 space-y-4" onSubmit={handleAddSubmit}>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Role's Name</label>
                                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Operations Lead" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"/>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Role's description</label>
                                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="e.g. To lead operations" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"></textarea>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Active Status</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                                        <input type="radio" name="add_status" checked={formData.status === "Active"} onChange={() => setFormData({ ...formData, status: "Active" })} className="accent-indigo-600"/>
                                        <span>Active</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                                        <input type="radio" name="add_status" checked={formData.status === "Inactive"} onChange={() => setFormData({ ...formData, status: "Inactive" })} className="accent-indigo-600"/>
                                        <span>Inactive</span>
                                    </label>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2.5">
                                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer">
                                    Cancel
                                </button>
                                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm active:scale-98">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {showEditModal && editing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
                    <div className="w-full max-w-md bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden animate-fade-in-up">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
                                    <UserPlus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-sm font-bold text-slate-850 dark:text-white">Add User's Role</h3>
                            </div>
                            <button type="button" onClick={() => {setShowEditModal(false); setEditing(null)} } className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <form className="p-6 space-y-4" onSubmit={handleEditSubmit}>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Role's Name</label>
                                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Operations Lead" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"/>
                                <input type="hidden" required value={formData.id} placeholder="e.g. Operations Lead" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"/>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Role's description</label>
                                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="e.g. To lead operations" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-colors"></textarea>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-slate-450 dark:text-slate-400 font-bold block">Active Status</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                                        <input type="radio" name="add_status" checked={formData.status === "Active"} onChange={() => setFormData({ ...formData, status: "Active" })} className="accent-indigo-600"/>
                                        <span>Active</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
                                        <input type="radio" name="add_status" checked={formData.status === "Inactive"} onChange={() => setFormData({ ...formData, status: "Inactive" })} className="accent-indigo-600"/>
                                        <span>Inactive</span>
                                    </label>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2.5">
                                <button type="button" onClick={() => {setShowEditModal(false); setEditing(null)} } className="px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer">
                                    Cancel
                                </button>
                                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm active:scale-98">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {showDeleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
                    <div className="w-full max-w-sm bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 text-center animate-fade-in-up">
                    <div className="w-12 h-12 bg-rose-50 dark:bg-rose-950/30 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-600 dark:text-rose-405">
                        <AlertTriangle className="w-6 h-6 animate-pulse" />
                    </div>
                    
                    <h3 className="text-sm font-bold text-slate-850 dark:text-white mb-1">Delete Role?</h3>
                    <p className="text-xs text-slate-400 mb-6">
                        Are you sure you want to remove this role from RelayHQ workspace? This action is persistent and cannot be undone.
                    </p>
                    
                    <div className="flex gap-2 justify-center">
                        <button type="button" onClick={() => setShowDeleteConfirm(null)} className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold cursor-pointer transition-colors">
                            No, Keep Role
                        </button>
                        <button type="button"
                            onClick={() => {
                                handleDelete(showDeleteConfirm);
                                setShowDeleteConfirm(null);
                            }}
                            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                        >
                        Yes, Remove Role
                        </button>
                    </div>
                    </div>
                </div>
            )}
        </div>
    );
}
