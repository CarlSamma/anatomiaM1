'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  BookOpen, 
  Brain, 
  BookText, 
  Info,
  GraduationCap
} from 'lucide-react';

const navigationItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Moduli', href: '/moduli', icon: BookOpen },
  { label: 'Quiz', href: '/quiz', icon: Brain },
  { label: 'Glossario', href: '/glossario', icon: BookText },
  { label: 'Info', href: '/info', icon: Info },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-[280px] bg-[#1B4332] flex flex-col z-50">
      {/* Logo Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#2D6A4F] rounded-xl flex items-center justify-center">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">Anatomia Vet</h1>
            <p className="text-white/60 text-sm">Cavallo</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${active 
                      ? 'bg-[#2D6A4F] text-white' 
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="text-white/50 text-xs text-center">
          Basato sulla lezione<br />
          della Prof.ssa Botti
        </div>
      </div>
    </aside>
  );
}