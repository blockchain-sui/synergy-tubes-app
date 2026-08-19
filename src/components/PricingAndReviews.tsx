import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

const REVIEWS = [
  {
    platform: "2ГИС",
    stars: 5,
    text: "Заказали 5000 тубусов для запуска новой линейки. Сделали за 12 дней вместо оговоренных 14. Партнёры спрашивают, кто нам делал упаковку.",
    highlight: { title: "РЕЗУЛЬТАТ", value: "+30% к чеку за 3 месяца", color: "text-orange-500" },
    author: "Анна Соколова",
    role: "Maison d'Ambre",
    date: "14 окт 2024"
  },
  {
    platform: "ЯНДЕКС.КАРТЫ",
    stars: 5,
    text: "Срочно понадобилась коробки к выставке. За 9 дней от заявки до Москвы. Менеджер Анна на связи 24/7, ответила за 5 минут в выходные.",
    highlight: { title: "СКОРОСТЬ", value: "9 дней от заявки до Москвы", color: "text-slate-600" },
    author: "Дмитрий Климов",
    role: "AURA Cosmetics",
    date: "2 сен 2024"
  },
  {
    platform: "ОТЗОВИК",
    stars: 5,
    text: "Третий раз за год заказываем коробки для косметики. Цена не скачет, качество стабильное, своё производство — всё быстро. Приятно работать.",
    highlight: { title: "ЛОЯЛЬНОСТЬ", value: "3-й заказ за год", color: "text-emerald-500" },
    author: "Елена Мальчик",
    role: "Botanica Lab",
    date: "10 авг 2024"
  }
];

export default function PricingAndReviews() {
  return (
    <div className="bg-slate-50">
      {/* Reviews Section */}
      <section className="py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">06 / ОТЗЫВЫ</span>
              <div className="w-12 h-[1px] bg-orange-500" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Клиент молчит — <span className="text-orange-500">мы нервничаем</span>
            </h2>
            
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-6">
              Если что-то не так — не пишут, а сразу ставят единицу на 2ГИС. 
              Поэтому у нас <strong className="text-slate-900">1270 отзывов</strong> и <strong className="text-slate-900">4.9 ★</strong> — и это настоящее.
            </p>
            
            <div className="inline-flex items-center gap-6 bg-white px-6 py-3 rounded-full shadow-sm border border-slate-200">
              <div className="flex text-orange-400">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div className="text-sm font-bold text-slate-900">4.9</div>
              <div className="text-sm text-slate-500"><strong className="text-slate-900">1270</strong> отзывов на 2ГИС и Яндексе</div>
              <div className="text-sm text-slate-500"><strong className="text-slate-900">96%</strong> рекомендуют</div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex text-orange-400">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-widest">{review.platform}</div>
                </div>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                  {review.text}
                </p>
                
                <div className="bg-slate-50 p-4 rounded-xl mb-6 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{review.highlight.title}</div>
                  <div className={`text-sm font-bold ${review.highlight.color}`}>{review.highlight.value}</div>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{review.author}</div>
                      <div className="text-xs text-slate-400">{review.role}</div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300">{review.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">07 / ЦЕНЫ</span>
              <div className="w-12 h-[1px] bg-orange-500" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Сколько стоит <span className="text-orange-500">тубус</span>
            </h2>
            
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              Цены от <strong className="text-slate-900">1 000 штук</strong>. 
              Дизайн, печать и доставка «под ключ». 
              Точную смету посчитаем за 30 минут.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Standard */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-xl hover:border-slate-300 transition-all">
              <div className="h-64 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-4 right-4 bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-widest z-10">SOFT-TOUCH</div>
                <div className="absolute top-4 left-4 bg-white text-slate-900 text-sm font-extrabold px-4 py-2 rounded-xl shadow-md z-10 flex items-baseline gap-1">
                  от <span className="text-xl">320</span> ₽/шт
                </div>
                {/* Real Image Tube */}
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <img src="/tubus1.jpg" alt="Standard tube" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Standard</h3>
                <p className="text-sm text-slate-500 mb-6">Премиальная печать, тиснение логотипа</p>
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">80-200 мм</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">60-150 мм</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">Тиснение</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">UV-лак</span>
                </div>
                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-medium transition-colors">
                  Рассчитать →
                </button>
              </div>
            </div>

            {/* Premium */}
            <div className="bg-slate-900 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden flex flex-col transform lg:-translate-y-4 relative group">
              <div className="absolute top-0 inset-x-0 h-1 bg-orange-500" />
              <div className="h-64 bg-slate-800 relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-4 right-4 bg-orange-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-widest z-10">БЕСТСЕЛЛЕР</div>
                <div className="absolute top-4 left-4 bg-white text-slate-900 text-sm font-extrabold px-4 py-2 rounded-xl shadow-md z-10 flex items-baseline gap-1">
                  от <span className="text-xl">480</span> ₽/шт
                </div>
                {/* Real Image Tube */}
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <img src="/tubus2jpg.jpg" alt="Premium tube" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
                <p className="text-sm text-slate-400 mb-6">Максимальная презентабельность для премиум-брендов</p>
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  <span className="px-3 py-1 bg-white/10 border border-white/10 rounded-full text-xs text-slate-300">80-200 мм</span>
                  <span className="text-slate-600">•</span>
                  <span className="px-3 py-1 bg-white/10 border border-white/10 rounded-full text-xs text-slate-300">80-200 мм</span>
                  <span className="text-slate-600">•</span>
                  <span className="px-3 py-1 bg-white/10 border border-white/10 rounded-full text-xs text-slate-300">Hot stamp</span>
                  <span className="text-slate-600">•</span>
                  <span className="px-3 py-1 bg-white/10 border border-white/10 rounded-full text-xs text-slate-300">UV-лак</span>
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-400 border border-orange-500/20 rounded-full text-xs">Дизайн-картон</span>
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-medium transition-colors shadow-lg shadow-orange-500/20">
                  Рассчитать →
                </button>
              </div>
            </div>

            {/* Eco */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-xl hover:border-slate-300 transition-all">
              <div className="h-64 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-4 right-4 bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-widest z-10">КРАФТ</div>
                <div className="absolute top-4 left-4 bg-white text-slate-900 text-sm font-extrabold px-4 py-2 rounded-xl shadow-md z-10 flex items-baseline gap-1">
                  от <span className="text-xl">220</span> ₽/шт
                </div>
                {/* Real Image Tube */}
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <img src="/tubus3.jpg" alt="Eco tube" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Eco</h3>
                <p className="text-sm text-slate-500 mb-6">Крафт-картон, одноцветная печать</p>
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">80-150 мм</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">50-250 мм</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">1 цвет</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">200 г/м²</span>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">Без колера</span>
                </div>
                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-medium transition-colors">
                  Рассчитать →
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-medium transition-all inline-flex items-center gap-2 shadow-lg shadow-orange-500/20 mb-4">
              Получить точный расчёт
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="text-xs text-slate-400 flex items-center justify-center gap-2">
              <strong className="text-slate-900">Ответим за 30 минут</strong>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              Бесплатно
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              Без обязательств
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
