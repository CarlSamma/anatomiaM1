'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm mb-6">
      <Link 
        href="/" 
        className="text-[#52796F] hover:text-[#2D6A4F] transition-colors"
      >
        <Home className="w-4 h-4" />
      </Link>
      
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-[#52796F]/50" />
          {item.href ? (
            <Link 
              href={item.href}
              className="text-[#52796F] hover:text-[#2D6A4F] transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-[#2C3E2E] font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}