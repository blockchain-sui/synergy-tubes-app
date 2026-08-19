import React from 'react';
import { Send, LayoutDashboard, CheckCircle2, Factory, Truck, ArrowRight } from 'lucide-react';

export default function ProcessAndCase() {
  return (
    <div className="bg-slate-50">
      {/* Process Section */}
      <section className="py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">04 / ПРОЦЕСС</span>
              <div className="w-12 h-[1px] bg-orange-500" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              От заявки до тиража — <span className="text-orange-500">14 дней</span>
            </h2>
            
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Прозрачный процесс без сюрпризов. Вы знаете, что происходит на каждом этапе — от первой заявки до доставки партии на ваш склад.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-[4.5rem] left-[10%] right-[10%] h-[2px] bg-slate-200 border-t border-dashed border-slate-300" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {[
                { icon: Send, num: 1, title: "Заявка", time: "30 минут", desc: "Пришлите ТЗ или опишите задачу в свободной форме" },
                { icon: LayoutDashboard, num: 2, title: "Расчёт и макет", time: "1 день", desc: "Посчитаем стоимость и сделаем 3D-визуализацию" },
                { icon: CheckCircle2, num: 3, title: "Согласование", time: "1-2 дня", desc: "Утвердите макет или попросите доработки — без ограничений" },
                { icon: Factory, num: 4, title: "Производство", time: "5-7 дней", desc: "Печать, сборка, контроль качества на каждом этапе" },
                { icon: Truck, num: 5, title: "Доставка", time: "1-3 дня", desc: "Привезем партию на ваш склад в любой город РФ" }
              ].map((step, i) => (
                <div key={i} className="relative flex flex-col items-center text-center group cursor-default">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-lg font-bold text-slate-400 mb-4 relative z-10 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500">
                    {step.num}
                  </div>
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-100 mb-6 relative z-10 transition-transform duration-300 group-hover:scale-105">
                    <step.icon className="w-8 h-8 text-slate-700 transition-colors duration-300 group-hover:text-orange-500" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{step.title}</h4>
                  <div className="text-orange-500 text-sm font-semibold mb-3">{step.time}</div>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 inline-flex items-center gap-2 shadow-lg shadow-orange-500/20 mb-4 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/40 active:bg-slate-900 active:scale-95 active:shadow-none">
              Оставить заявку
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="text-xs text-slate-400 flex items-center justify-center gap-2">
              <span className="font-semibold text-slate-600">Ответим за 30 минут</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              Без обязательств
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              Расчёт бесплатно
            </div>
          </div>

          <div className="mt-20 bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white grid md:grid-cols-3 gap-8 md:divide-x divide-slate-700 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-3xl rounded-full" />
            
            <div className="text-center relative z-10">
              <div className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-2 flex items-baseline justify-center gap-1">
                14 <span className="text-2xl text-white">дней</span>
              </div>
              <div className="text-slate-400 text-sm max-w-xs mx-auto">
                средний срок от заявки до получения партии
              </div>
            </div>
            
            <div className="text-center relative z-10">
              <div className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-2 flex items-baseline justify-center gap-1">
                <span className="text-2xl text-white">от</span> 1 000 <span className="text-2xl text-white">шт</span>
              </div>
              <div className="text-slate-400 text-sm max-w-xs mx-auto">
                минимальный тираж для запуска производства
              </div>
            </div>
            
            <div className="text-center relative z-10">
              <div className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-2 flex items-baseline justify-center gap-1">
                0 <span className="text-2xl text-white">₽</span>
              </div>
              <div className="text-slate-400 text-sm max-w-xs mx-auto">
                за 3D макет и доработки дизайна до согласования
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">05 / КЕЙС</span>
              <div className="w-12 h-[1px] bg-orange-500" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Maison d'Ambre — <span className="text-orange-500">+30% к чеку</span> за 3 месяца
            </h2>
            
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Парфюмерный бренд перешёл с стандартных коробок на тубусы Soft-touch. 
              Через 3 месяца — рост по всем ключевым метрикам.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="flex items-baseline mb-8">
                <div className="text-[120px] font-extrabold text-slate-900 leading-none tracking-tighter">
                  +30
                </div>
                <div className="text-[80px] font-extrabold text-orange-500 leading-none">%</div>
              </div>
              <div className="text-xl font-bold text-slate-900 mb-2">к среднему чеку</div>
              <p className="text-slate-500 mb-10">за 3 месяца после запуска</p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-white active:bg-slate-900 active:scale-95 group">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">СРЕДНИЙ ЧЕК</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-slate-400 line-through text-sm">180 ₽</span>
                    <span className="text-2xl font-bold text-slate-900 transition-colors group-active:text-white">234 ₽</span>
                  </div>
                  <div className="text-orange-500 text-sm font-semibold bg-orange-50 px-2 py-1 rounded inline-block transition-colors group-active:bg-orange-500/20 group-active:text-orange-400">+30%</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-white active:bg-slate-900 active:scale-95 group">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">СРЕДНИЙ ТИРАЖ</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-slate-400 line-through text-sm">2 000</span>
                    <span className="text-2xl font-bold text-slate-900 transition-colors group-active:text-white">5 000</span>
                  </div>
                  <div className="text-orange-500 text-sm font-semibold bg-orange-50 px-2 py-1 rounded inline-block transition-colors group-active:bg-orange-500/20 group-active:text-orange-400">+150%</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-white active:bg-slate-900 active:scale-95 group">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">ПОВТОРНЫЕ</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-slate-400 line-through text-sm">12%</span>
                    <span className="text-2xl font-bold text-emerald-500 transition-colors group-active:text-emerald-400">38%</span>
                  </div>
                  <div className="text-emerald-600 text-sm font-semibold bg-emerald-50 px-2 py-1 rounded inline-block transition-colors group-active:bg-emerald-500/20 group-active:text-emerald-400">+x3.1</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-white active:bg-slate-900 active:scale-95 group">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">NPS</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-slate-400 line-through text-sm">42</span>
                    <span className="text-2xl font-bold text-slate-900 transition-colors group-active:text-white">71</span>
                  </div>
                  <div className="text-emerald-600 text-sm font-semibold bg-emerald-50 px-2 py-1 rounded inline-block transition-colors group-active:bg-emerald-500/20 group-active:text-emerald-400">+29 пп</div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Image representation */}
              <div className="aspect-[4/3] bg-slate-100 rounded-[2rem] overflow-hidden relative border border-slate-200">
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-md text-slate-900 z-10">КЕЙС 2024</div>
                
                <img 
                  src="/maison.jpg" 
                  alt="Maison d'Ambre кейс" 
                  className="w-full h-full object-cover" 
                />
              </div>

              <div className="mt-8 bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 relative -top-12 mx-4 z-20 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-slate-300/50 active:bg-slate-900 active:scale-95 group">
                <div className="text-orange-500 text-xs font-bold uppercase tracking-wider mb-2 group-active:text-orange-400 transition-colors">ПАРФЮМ • ПРЕМИУМ</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2 transition-colors group-active:text-white">Maison d'Ambre</h3>
                <p className="text-sm text-slate-400 mb-6 transition-colors group-active:text-slate-300">Итальянская жесть • Soft-touch • Cold hot stamp</p>
                <div className="pl-4 border-l-2 border-orange-500 italic text-slate-600 transition-colors group-active:text-slate-300">
                  «Клиенты стали фотографировать упаковку и выкладывать в Instagram. Продажи выросли сами.»
                </div>
                <div className="mt-4 text-sm font-bold text-slate-900 transition-colors group-active:text-white">Алексей Петров</div>
                <div className="text-xs text-slate-400 transition-colors group-active:text-slate-500">Основатель бренда</div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-slate-100">
            <div className="flex gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-white active:bg-slate-900 active:scale-95 group">
              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 font-bold flex items-center justify-center shrink-0 transition-colors group-active:bg-orange-500/20 group-active:text-orange-400">1</div>
              <p className="text-sm text-slate-600 transition-colors group-active:text-slate-300">Подобрали Soft-touch плёнку с глубоким чёрным тоном</p>
            </div>
            <div className="flex gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-white active:bg-slate-900 active:scale-95 group">
              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 font-bold flex items-center justify-center shrink-0 transition-colors group-active:bg-orange-500/20 group-active:text-orange-400">2</div>
              <p className="text-sm text-slate-600 transition-colors group-active:text-slate-300">Добавили золотой hot stamp на логотип и название</p>
            </div>
            <div className="flex gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-white active:bg-slate-900 active:scale-95 group">
              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 font-bold flex items-center justify-center shrink-0 transition-colors group-active:bg-orange-500/20 group-active:text-orange-400">3</div>
              <p className="text-sm text-slate-600 transition-colors group-active:text-slate-300">Сделали тираж 3 000 шт с доставкой точно к запуску</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
