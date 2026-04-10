
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Map, Upload, LayoutDashboard, FileText, Info, ShieldCheck } from 'lucide-react';

const navItems = [
  { name: 'Beranda', href: '/', icon: ShieldCheck },
  { name: 'Upload Data', href: '/upload', icon: Upload },
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Laporan', href: '/reports', icon: FileText },
  { name: 'Tentang', href: '/about', icon: Info },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="bg-primary p-1.5 rounded-lg text-white group-hover:bg-accent transition-colors">
            <ShieldCheck size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-xl tracking-tight leading-none text-primary">RADAR</span>
            <span className="text-[10px] uppercase font-semibold text-muted-foreground tracking-widest">Rapid AI Damage Assessment</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all duration-200",
                  isActive 
                    ? "bg-primary text-white shadow-sm" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className={cn("mr-2 size-4", isActive ? "text-white" : "text-primary")} />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile menu could be added here if needed */}
        <div className="md:hidden">
           <Link href="/upload" className="bg-primary text-white p-2 rounded-md">
              <Upload size={20} />
           </Link>
        </div>
      </div>
    </nav>
  );
}
