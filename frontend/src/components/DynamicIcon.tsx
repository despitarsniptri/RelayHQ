import React from 'react';
import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string; // Nama icon dalam bentuk string, contoh: "LayoutDashboard"
  className?: string;
}

export function DynamicIcon({ name, className }: DynamicIconProps) {
  // Ambil komponen icon dari daftar seluruh Icons berdasarkan teks nama stringnya
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Jika nama icon salah ketik atau tidak ditemukan, tampilkan icon default agar tidak crash
    return <Icons.HelpCircle className={className} />;
  }

  return <IconComponent className={className} />;
}