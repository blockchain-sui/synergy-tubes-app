import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-20 pb-28">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              ПРОИЗВОДИМ С 2017 ГОДА
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Тубусы, которые <br/>
              <span className="text-orange-500">увеличивают продажи</span> <br/>
              на 30%
            </h1>
            
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Премиальная упаковка для косметики, парфюмерии и подарков. 
              <strong className="text-slate-900 font-semibold"> От 1000 штук </strong> 
              — за 14 дней от заявки до тиража на вашем складе.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mb-14">
              <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2 shadow-xl shadow-slate-900/20 group">
                Получить расчёт
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="bg-white hover:bg-slate-50 text-slate-900 px-6 py-4 rounded-full font-medium transition-all flex items-center gap-3 border border-slate-200 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                Смотреть кейс
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/60">
              <div>
                <div className="text-2xl font-bold text-slate-900 flex items-baseline gap-1">
                  от 3 <span className="text-orange-500">дней</span>
                </div>
                <div className="text-xs font-semibold text-slate-500 tracking-wider uppercase mt-1">
                  Срок тиража
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 flex items-baseline gap-1">
                  от 320 ₽
                </div>
                <div className="text-xs font-semibold text-slate-500 tracking-wider uppercase mt-1">
                  За штуку
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 flex items-baseline gap-1">
                  0,03%
                </div>
                <div className="text-xs font-semibold text-slate-500 tracking-wider uppercase mt-1">
                  Брак за 7 лет
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Visual element representing a tube */}
            <div className="relative w-full max-w-sm aspect-[3/4]">
              {/* Background circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full shadow-2xl opacity-60 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-slate-100 rounded-full shadow-inner pointer-events-none" />
              
              {/* The Tube Mockup */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-40 h-[450px] bg-slate-900 rounded-full shadow-2xl overflow-hidden flex flex-col justify-between p-4 border border-slate-700/50"
                >
                  <div className="w-full h-24 bg-slate-800 rounded-t-full border-b-2 border-orange-500/30" />
                  
                  <div className="flex-1 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                    <span className="text-3xl font-serif italic text-white/90 tracking-widest -rotate-90 origin-center whitespace-nowrap opacity-80 mix-blend-overlay">REMIL</span>
                  </div>
                  
                  <div className="w-full h-8 bg-slate-800 rounded-b-full border-t border-slate-700/50" />
                </motion.div>
              </div>
              
              {/* Floating Labels */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-20 -right-8 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 text-xs font-semibold text-slate-700 z-20 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                Soft-touch
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 -right-4 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 text-xs font-semibold text-slate-700 z-20 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                UV-лак
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute bottom-32 -left-12 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 text-xs font-semibold text-slate-700 z-20 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                Hot stamp
              </motion.div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
