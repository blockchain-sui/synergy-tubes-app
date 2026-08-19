import React, { useState } from 'react';
import { ArrowRight, Search, ZoomIn } from 'lucide-react';

const TAGS = [
  "Новогодние тубусы", "Подарочные тубусы", "Брендированные тубусы", "Пищевые тубусы",
  "Тубусы для кофе", "Тубусы для чая", "Тубусы для сладостей", "Тубусы для БАД",
  "Тубусы для бытовой химии", "Тубусы для пересылки", "Тубусы для настольных игр",
  "Тубусы для бутылок", "Тубусы для обуви", "Тубусы для свечей", "Тубусы с жестяной крышкой",
  "Большие тубусы", "Бумажный наполнитель", "Круглые тубусы"
];

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  return (
    <div className="bg-white">
      {/* Breadcrumb / Tags Section */}
      <section className="border-t border-b border-slate-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Главная</a>
            <span>/</span>
            <a href="#" className="hover:text-slate-900 transition-colors">Каталог</a>
            <span>/</span>
            <span className="text-orange-500">Тубусы на заказ</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag, i) => (
              <a 
                key={i} 
                href="#"
                className="px-4 py-2 bg-orange-500 text-white rounded-full text-xs font-medium hover:bg-orange-600 transition-colors shadow-sm"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Secrets Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-4 mb-4">
          <div className="w-12 h-[1px] bg-orange-500" />
          <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">01 / Уникальность</span>
          <div className="w-12 h-[1px] bg-orange-500" />
        </div>
        
        <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
          <span className="text-orange-500">6 секретов</span> наших тубусов
        </h2>
        
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-20">
          Корпус, крышка, печать, отделка — каждая деталь работает на то,
          чтобы ваш продукт выглядел как люкс.
        </p>

        <div className="relative max-w-6xl mx-auto min-h-[700px] w-full flex items-center justify-center">
           {/* Center Tube Image Placeholder */}
           <div className="relative w-48 h-96 bg-slate-900 rounded-full flex flex-col items-center justify-center p-6 shadow-2xl z-10 border-2 border-slate-800">
             <div className="w-full h-12 border-b border-orange-500/30 mb-auto" />
             <div className="text-3xl font-serif text-white/50 italic rotate-[-90deg]">Fine Caps</div>
             <div className="w-full h-12 border-t border-slate-700/50 mt-auto" />
           </div>

           {/* Features Pointers */}
           <div className="absolute inset-0 z-20">
             {[
               { id: 5, tag: "05 — ПЕЧАТЬ", title: "Тиснение фольгой", desc: "Горячее тиснение золотом или серебром. Логотип впечатан в картон на 10 лет.", pos: "top-[10%] left-0 lg:-left-4 text-left" },
               { id: 6, tag: "06 — ОТДЕЛКА", title: "Soft-touch + УФ-лак", desc: "Бархатистая поверхность и глянцевые капли на логотипе. Тактильно ощутимо.", pos: "bottom-[15%] left-0 lg:-left-12 text-left" },
               { id: 1, tag: "01 — КРЫШКА", title: "Итальянская жесть", desc: "Горячее тиснение, 4 цвета: золото, серебро, черный, белый. Эффект дорогого парфюма.", pos: "-top-12 left-1/2 -translate-x-1/2 text-center" },
               { id: 2, tag: "02 — ОКАНТОВКА", title: "Кольцевой загиб", desc: "Крышка фиксируется на корпусе. Не люфтит, открывается с приятным щелчком.", pos: "top-[15%] right-0 lg:-right-4 text-left" },
               { id: 3, tag: "03 — КОРПУС", title: "Бамбуковый картон", desc: "Эко-картон 1.2 мм. На ощупь — как натуральная кожа. Выдерживает до 5 кг.", pos: "top-[45%] right-0 lg:-right-12 text-left" },
               { id: 4, tag: "04 — ДНО", title: "Прессованный картон", desc: "2 мм втулка внутри. Тубус не сминается, стоит как влитой. Никаких вмятин.", pos: "bottom-[10%] right-0 lg:-right-4 text-left" }
             ].map((feature) => {
               const isSelected = selectedFeature === feature.id;
               return (
                 <div 
                   key={feature.id}
                   onClick={() => setSelectedFeature(isSelected ? null : feature.id)}
                   className={`absolute ${feature.pos} max-w-xs p-6 rounded-2xl shadow-xl border cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 group ${
                     isSelected 
                       ? 'bg-slate-900 border-slate-800 shadow-slate-900/20' 
                       : 'bg-white border-slate-100 shadow-slate-200/50 hover:shadow-slate-300/50 active:bg-slate-900'
                   }`}
                 >
                    <div className={`font-bold text-xs uppercase tracking-wider mb-2 transition-colors ${
                      isSelected ? 'text-orange-400' : 'text-orange-500 group-active:text-orange-400'
                    }`}>{feature.tag}</div>
                    <h4 className={`font-bold mb-2 transition-colors ${
                      isSelected ? 'text-white' : 'text-slate-900 group-active:text-white'
                    }`}>{feature.title}</h4>
                    <p className={`text-sm leading-relaxed transition-colors ${
                      isSelected ? 'text-slate-300' : 'text-slate-500 group-active:text-slate-300'
                    }`}>{feature.desc}</p>
                 </div>
               );
             })}
           </div>
        </div>

        <div className="mt-20">
          <p className="text-slate-600 mb-6">Хотите посмотреть, как это выглядит в реальности? <strong className="text-slate-900">Закажите бесплатный образец.</strong></p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 inline-flex items-center gap-2 shadow-lg shadow-orange-500/20 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/40 active:bg-slate-900 active:scale-95 active:shadow-none">
            Заказать образец
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Value Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">02 / ЦЕННОСТЬ</span>
              <div className="w-12 h-[1px] bg-orange-500" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Средний чек <span className="text-orange-500">+30%</span>
            </h2>
            
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Покупатель не проверяет цену, когда держит в руках красивую упаковку.<br/>
              Он покупает впечатление — и готов за него доплатить.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-[2rem] p-12 flex flex-col items-center justify-center relative shadow-sm border border-slate-100 overflow-hidden">
               <div className="absolute w-64 h-64 bg-orange-50 rounded-full top-0 left-0 -translate-x-1/2 -translate-y-1/2 opacity-50" />
               <div className="text-[140px] font-extrabold text-slate-900 leading-none flex items-center relative z-10">
                 +30<span className="text-orange-500 text-[100px] leading-none">%</span>
               </div>
               <p className="text-slate-500 font-medium text-lg mt-4 relative z-10">к среднему чеку</p>
               
               {/* Decorative circles */}
               <div className="absolute top-12 left-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-orange-500 font-bold text-xl border border-slate-100">$</div>
               <div className="absolute bottom-12 left-1/4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-orange-500 border border-slate-100">
                 <div className="w-4 h-4 border-2 border-current rounded-full" />
               </div>
               <div className="absolute right-12 top-1/2 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-orange-500 border border-slate-100">
                 <ZoomIn className="w-6 h-6" />
               </div>
            </div>

            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-3xl rounded-full" />
              <div className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-8 relative z-10">
                КЕЙС: ПАРФЮМЕРНЫЙ БРЕНД
              </div>
              
              <div className="bg-white/5 rounded-2xl p-2 backdrop-blur-sm border border-white/10 mb-8 relative z-10">
                <div className="w-full h-48 rounded-xl overflow-hidden bg-slate-800">
                   <img 
                     src="/3.jpg" 
                     alt="Кейс парфюмерный бренд" 
                     className="w-full h-full object-cover"
                   />
                </div>
              </div>

              <div className="text-center relative z-10">
                <div className="flex items-center justify-center gap-4 text-3xl font-bold mb-2">
                  <span className="text-slate-400 line-through text-xl">180 ₽</span>
                  <ArrowRight className="w-5 h-5 text-slate-500" />
                  <span>234 ₽</span>
                </div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">Средний чек</div>
                
                <div className="text-4xl font-extrabold text-orange-500 mb-2">+270 000 ₽</div>
                <div className="text-slate-400 text-sm">к выручке с партии 5 000 шт</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="text-3xl font-extrabold text-orange-500 mb-2">+30%</div>
              <div className="font-bold text-slate-900 mb-2">К среднему чеку</div>
              <p className="text-sm text-slate-500">Покупатель готов платить больше за продукт в красивой одежде — работает на всех категориях.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="text-3xl font-extrabold text-slate-900 mb-2">x3</div>
              <div className="font-bold text-slate-900 mb-2">К узнаваемости</div>
              <p className="text-sm text-slate-500">Подарочный тубус запоминается в 3 раза лучше, чем стандартная коробка.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="text-3xl font-extrabold text-emerald-500 mb-2">100%</div>
              <div className="font-bold text-slate-900 mb-2">К лояльности</div>
              <p className="text-sm text-slate-500">Премиальная упаковка возвращает клиента снова. Повторные заказы приносят каждый квартал.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
