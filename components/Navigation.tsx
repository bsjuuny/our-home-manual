'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { name: '홈', href: '/', icon: '🏠' },
    { name: '일정', href: '/schedule', icon: '📅' },
    { name: '설정', href: '/settings', icon: '⚙️' },
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-md bg-white/80 backdrop-blur-xl border-t border-slate-200/50 safe-area-pb z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-300 ${
                isActive ? 'text-blue-600 scale-105' : 'text-slate-400 hover:text-slate-600 hover:scale-105'
              }`}
            >
              <span className={`text-xl ${isActive ? 'drop-shadow-sm' : 'opacity-70'}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
