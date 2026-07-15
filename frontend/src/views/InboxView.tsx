// src/components/InboxView.tsx
import React from "react";
import { Mail } from "lucide-react"; // Kita gunakan icon surat dari Lucide

export default function InboxView() {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <Mail className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Kotak Masuk (Inbox)</h2>
      </div>
      <p className="text-slate-600 dark:text-slate-400">
        Selamat datang di menu barumu! Kamu bisa menambahkan data email atau pesan PR di sini.
      </p>
    </div>
  );
}