import { Search, Phone, Menu } from 'lucide-react';
import { SiVk } from '@icons-pack/react-simple-icons';
import React from 'react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="flex items-center">
              <div className="w-6 h-6 rounded-full bg-blue-600 mix-blend-multiply opacity-80" />
              <div className="w-6 h-6 rounded-full bg-orange-500 mix-blend-multiply opacity-80 -ml-3" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Synergy</span>
          </div>

          <nav className="hidden lg:flex space-x-8">
            <a href="#" className="text-sm font-medium text-blue-600">Главная</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">О компании</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Каталог</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Доставка и оплата</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Контакты</a>
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400">
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-[#2F85B2] hover:bg-[#256D93] text-white rounded-full transition-colors group">
                <SiVk className="w-4 h-4" />
              </a>
              <button className="hover:text-orange-500 transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:+74959505781" className="text-slate-900 font-bold hover:text-orange-500 transition-colors">
                +7 (495) 950-57-81
              </a>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm shadow-orange-500/20">
                Обратная связь
              </button>
            </div>
          </div>

          <button className="lg:hidden p-2 text-slate-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
