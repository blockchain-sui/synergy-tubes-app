import React, { useState } from 'react';
import { Plus, Minus, ArrowRight, Star } from 'lucide-react';

const FAQS = [
  {
    q: "Какой минимальный тираж у тубусов?",
    a: "Минимальный тираж — 1 000 штук. Это связано с настройкой оборудования и стоимостью оснастки. Оптимально — от 3 000 штук: цена за штуку заметно ниже, и есть запас на выставочные образцы."
  },
  {
    q: "Сколько идёт заказ от заявки до тиража?",
    a: "В среднем 14 дней. Это включает 3D-макет, согласование и само производство."
  },
  {
    q: "А если у меня нет макета — поможете с дизайном?",
    a: "Да, наши дизайнеры могут разработать макет с нуля или адаптировать ваш."
  },
  {
    q: "Какие размеры тубусов доступны?",
    a: "Диаметр от 50 до 120 мм, высота от 80 до 350 мм. Возможны индивидуальные размеры."
  },
  {
    q: "Возите ли в регионы — Казань, Владивосток, Калининград?",
    a: "Да, отправляем транспортными компаниями по всей России и СНГ."
  },
  {
    q: "Что если в партии окажется брак?",
    a: "Наш процент брака 0,03%. Если вы найдете бракованный тубус, мы заменим его за свой счет в кратчайшие сроки."
  }
];

export default function FAQAndFooter() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* FAQ Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">08 / FAQ</span>
              <div className="w-12 h-[1px] bg-orange-500" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
              Что спрашивают, решая <br/> <span className="text-orange-500">заказать тубус</span> у нас
            </h2>
            
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              Собрали 6 самых частых вопросов, которые нам задают на старте. Если вашего нет в списке — напишите, ответим за 30 минут.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2 flex flex-col gap-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                  <button 
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-100 transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-orange-500 w-6">0{i + 1}</span>
                      <span className="font-bold text-slate-900">{faq.q}</span>
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === i ? 'bg-orange-500 text-white' : 'bg-white text-orange-500 border border-orange-200'}`}>
                      {openFaq === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-6 pt-2 pl-[3.25rem] text-slate-600 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-8 border border-orange-200 shadow-xl shadow-orange-500/5 sticky top-24">
              <div className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-6">— КОРОТКО О ТУБУСАХ</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Цифры, которые <span className="text-orange-500">отвечают за 5 секунд</span></h3>
              <p className="text-slate-500 text-sm mb-8">Когда лень читать шесть вопросов слева — вот то же самое, но в форме выжимки. Берите и используйте.</p>
              
              <div className="flex flex-col gap-6">
                <div className="flex gap-4">
                  <div className="bg-orange-50 rounded-xl p-4 flex-shrink-0 w-24 text-center">
                    <div className="text-2xl font-extrabold text-orange-500">1 000</div>
                    <div className="text-xs text-orange-600">штук</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">— МИНИМАЛЬНЫЙ ТИРАЖ</div>
                    <p className="text-sm text-slate-600">Это точка, ниже которой не имеет смысла: оснастка стоит дороже самого тиража.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-orange-50 rounded-xl p-4 flex-shrink-0 w-24 text-center">
                    <div className="text-2xl font-extrabold text-orange-500">14</div>
                    <div className="text-xs text-orange-600">дней</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">— ОТ ЗАЯВКИ ДО ТИРАЖА</div>
                    <p className="text-sm text-slate-600">Срок, в который укладываемся в 9 из 10 заказов. Если надо быстрее — за 9 дней с наценкой 30%.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-orange-50 rounded-xl p-4 flex-shrink-0 w-24 text-center">
                    <div className="text-2xl font-extrabold text-orange-500">320</div>
                    <div className="text-xs text-orange-600">₽/шт</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">— СТАРТОВАЯ ЦЕНА</div>
                    <p className="text-sm text-slate-600">Тубус Standard при тираже 3000 штук. Premium — от 480 ₽, Eco — от 220 ₽.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                <span className="text-slate-900">ИСТОЧНИК:</span> Данные отдела продаж и производства, январь 2025.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-slate-900 rounded-[2rem] overflow-hidden relative shadow-2xl">
          {/* Abstract background representation of factory */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay filter grayscale" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
          </div>
          
          <div className="relative z-10 p-12 lg:p-20 max-w-3xl">
            <div className="text-orange-500 font-bold uppercase tracking-wider mb-4">МЫ ЛЮБИМ ВЫЗОВЫ</div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-8 leading-tight">
              ИНДИВИДУАЛЬНЫЕ РЕШЕНИЯ ВАШИХ ЗАДАЧ
            </h2>
            <button className="bg-transparent hover:bg-white/10 text-white border border-white px-8 py-4 rounded-full font-medium transition-all inline-flex items-center gap-2">
              КОНСУЛЬТАЦИЯ
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-white border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16 pb-16 border-b border-slate-100">
            <div>
              <div className="text-orange-500 font-bold text-xs uppercase tracking-wider mb-2">ОБРАТНАЯ СВЯЗЬ</div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Остались вопросы?</h2>
              <p className="text-slate-600 max-w-md">Оставьте свой номер телефона и получите консультацию нашего специалиста!</p>
            </div>
            
            <div className="bg-slate-900 p-8 rounded-3xl">
              <form className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">+7</span>
                    <input 
                      type="tel" 
                      placeholder="(000) 000-00-00" 
                      className="w-full pl-10 pr-4 py-4 rounded-xl text-slate-900 outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <button type="button" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-medium transition-colors whitespace-nowrap">
                    Отправить
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="consent" className="w-5 h-5 rounded text-orange-500 focus:ring-orange-500 bg-slate-800 border-slate-700" defaultChecked />
                  <label htmlFor="consent" className="text-xs text-slate-400">
                    Я ознакомлен(-а) с <a href="#" className="text-orange-500 hover:underline">Политикой конфиденциальности</a>
                  </label>
                </div>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                 <span className="text-lg font-bold text-slate-900 uppercase tracking-tight">«СИНЕРЖИ»</span>
              </div>
              <div className="text-sm text-slate-500 mb-4">
                125008, г. Москва, <br/>
                3-я Новомихалковская пр-д, <br/>
                д. 3А
              </div>
              <div className="text-sm font-bold text-slate-900 mb-1">Часы работы</div>
              <div className="text-sm text-slate-500">
                Пн - Пт: 10:00 - 19:00 <br/>
                Сб - Вс: выходной
              </div>
            </div>

            <div>
              <div className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">КОНТАКТЫ</div>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><a href="#" className="hover:text-orange-500">+7 (495) 950-57-81</a></li>
                <li><a href="#" className="hover:text-orange-500">+7 (495) 921-35-63</a></li>
                <li><a href="#" className="hover:text-orange-500">+7 (901) 517-07-03</a></li>
                <li><a href="#" className="hover:text-orange-500">+7 (499) 153-00-51</a></li>
                <li><a href="#" className="hover:text-orange-500">+7 (499) 153-47-70</a></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">ИНФОРМАЦИЯ</div>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><a href="#" className="hover:text-orange-500">Требования к материалам</a></li>
                <li><a href="#" className="hover:text-orange-500">Оборудование</a></li>
                <li><a href="#" className="hover:text-orange-500">Вакансии</a></li>
                <li><a href="#" className="hover:text-orange-500">Документы</a></li>
                <li><a href="#" className="hover:text-orange-500">Новости</a></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">НАВИГАЦИЯ</div>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><a href="#" className="hover:text-orange-500">Главная</a></li>
                <li><a href="#" className="hover:text-orange-500">О компании</a></li>
                <li><a href="#" className="hover:text-orange-500">Каталог</a></li>
                <li><a href="#" className="hover:text-orange-500">Доставка и оплата</a></li>
                <li><a href="#" className="hover:text-orange-500">Контакты</a></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <div className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">НАШИ ТОВАРЫ</div>
              <ul className="space-y-4 text-sm font-medium">
                <li>
                  <a href="#" className="flex items-center gap-3 text-slate-700 hover:text-blue-600 transition-colors">
                    <div className="w-6 h-6 bg-blue-600 rounded text-white flex items-center justify-center text-[10px] font-bold">OZ</div>
                    Мы на OZON
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-3 text-slate-700 hover:text-purple-600 transition-colors">
                    <div className="w-6 h-6 bg-purple-600 rounded text-white flex items-center justify-center text-[10px] font-bold">WB</div>
                    Мы на Wildberries
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-3 text-slate-700 hover:text-yellow-500 transition-colors">
                    <div className="w-6 h-6 bg-yellow-400 rounded text-white flex items-center justify-center text-[10px] font-bold">ЯМ</div>
                    Мы на Яндекс Маркет
                  </a>
                </li>
              </ul>
              
              <div className="mt-6 p-4 border border-slate-100 rounded-xl bg-slate-50 flex items-center gap-3">
                 <div className="font-bold text-lg text-slate-900">4.7</div>
                 <div>
                   <div className="flex text-orange-400 text-[10px]">
                     <Star className="w-3 h-3 fill-current" />
                     <Star className="w-3 h-3 fill-current" />
                     <Star className="w-3 h-3 fill-current" />
                     <Star className="w-3 h-3 fill-current" />
                     <Star className="w-3 h-3 fill-current" />
                   </div>
                   <div className="text-[10px] text-slate-500 mt-1">Рейтинг организации в Яндексе</div>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}
