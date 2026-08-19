import React, { useState } from 'react';

const CATEGORIES = ["Все", "Парфюм", "Косметика", "Чай", "Вино"];

const ITEMS = [
  {
    id: 1,
    title: "Maison d'Ambre",
    desc: "Золото, soft-touch, тираж 5 000 шт. Премиальная серия для бутиков.",
    category: "Парфюм",
    badge: "ХИТ",
    image: "/maison.jpg",
  },
  {
    id: 2,
    title: "Herbes de Provence",
    desc: "Крафт, лён, тираж 5 000",
    category: "Чай",
    badge: null,
    image: "/herbes.png",
  },
  {
    id: 3,
    title: "Bloom Botanique",
    desc: "Пастель, УФ-лак, тираж 1 200",
    category: "Косметика",
    badge: "НОВИНКА",
    image: "/bloom.jpg",
  },
  {
    id: 4,
    title: "Château Noir",
    desc: "Черный, серебро, тираж 800",
    category: "Вино",
    badge: null,
    image: "/Chateau.jpg",
  },
  {
    id: 5,
    title: "Ceremony Box",
    desc: "Бамбук, медь, тираж 2 000. Полный набор для чайной церемонии.",
    category: "Подарочный набор",
    badge: null,
    image: "/Ceremony.jpg",
  },
  {
    id: 6,
    title: "Pure Skin Lab",
    desc: "Белый глянец, hot stamp, 1 500",
    category: "Косметика",
    badge: null,
    image: "/Pure Skin.jpg",
  }
];

export default function Catalog() {
  const [activeCat, setActiveCat] = useState("Все");

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">03 / КАТАЛОГ</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 max-w-2xl">
              <span className="text-orange-500">Магниты</span> продаж вашего товара
            </h2>
            
            <p className="text-lg text-slate-600 max-w-xl">
              Тубусы, которые притягивают взгляд на полке, руку покупателя 
              на витрине и повторный заказ через месяц. 200+ проектов, в которых 
              упаковка работает как продавец.
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-3">
            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">КАТЕГОРИИ</span>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCat === cat 
                      ? "bg-slate-900 text-white" 
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map((item, i) => (
            <div 
              key={item.id} 
              className={`group relative overflow-hidden rounded-3xl aspect-square flex flex-col justify-end p-8 cursor-pointer ${
                i === 0 ? "md:col-span-2 lg:col-span-2 aspect-[2/1]" : ""
              }`}
            >
              {/* Background Image Representation */}
              <div className="absolute inset-0 bg-slate-100 transition-transform duration-700 group-hover:scale-105">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              
              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />

              {item.badge && (
                <div className="absolute top-6 left-6 z-20 px-3 py-1 bg-white text-orange-500 text-xs font-bold rounded-full shadow-lg">
                  {item.badge}
                </div>
              )}

              <div className="relative z-20">
                <div className="text-white/70 text-xs font-bold tracking-widest uppercase mb-2">
                  {item.category}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/80 text-sm max-w-sm">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="inline-flex items-center text-slate-500 hover:text-slate-900 font-medium transition-colors border-b border-slate-300 hover:border-slate-900 pb-1">
            Ещё <strong className="mx-1 text-slate-900">200+ работ</strong> в портфолио
          </a>
        </div>

      </div>
    </section>
  );
}
