'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Camera, Home, User, TrendingUp, Award, History, Crown } from 'lucide-react';
import LanguageSelector from './language-selector';
import Image from 'next/image';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/', icon: Home, label: 'Início' },
    { href: '/dashboard', icon: TrendingUp, label: 'Dashboard' },
    { href: '/scan', icon: Camera, label: 'Escanear' },
    { href: '/history', icon: History, label: 'Histórico' },
    { href: '/premium', icon: Crown, label: 'Premium' },
    { href: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:top-0 md:bottom-auto md:border-b md:border-t-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo - visível apenas em desktop */}
          <div className="hidden md:flex items-center py-3">
            <Link href="/" className="flex items-center gap-2">
              <img 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/f12dc506-5ea3-4bc0-a04b-e4890a20f524.jpg" 
                alt="NutriSnap Logo" 
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Links de navegação */}
          <div className="flex justify-around md:justify-start md:gap-8 py-3 flex-1 md:flex-initial">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              const isPremium = link.href === '/premium';
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 transition-colors ${
                    isActive
                      ? isPremium 
                        ? 'text-orange-600'
                        : 'text-emerald-600'
                      : 'text-gray-600 hover:text-emerald-500'
                  }`}
                >
                  <Icon className="w-5 h-5 md:w-4 md:h-4" />
                  <span className="text-xs md:text-sm font-medium">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Seletor de idiomas - visível apenas em desktop */}
          <div className="hidden md:flex items-center py-3">
            <LanguageSelector />
          </div>
        </div>
      </div>
    </nav>
  );
}
